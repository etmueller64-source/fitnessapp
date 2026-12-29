-- Home Base: accounts and cloud saving.
-- Paste all of this into Supabase > SQL Editor and press Run. It is safe to run more than once.

-- One row for each workout, meal, weigh-in, goal or setting.
create table if not exists public.items (
  user_id   uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  id        text        not null check (char_length(id) between 1 and 80),
  data      jsonb       check (data is null or (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 200000)),
  deleted   boolean     not null default false,
  edited    bigint      not null check (edited > 0),          -- when the person changed it, in milliseconds
  synced_at timestamptz not null default clock_timestamp(),   -- when it reached the server
  primary key (user_id, id)
);
create index if not exists items_sync on public.items (user_id, synced_at, id);

-- The newest change wins, a wrong clock can't win forever, and deleted entries lose their contents.
create or replace function public.items_before_write() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and new.edited < old.edited then return null; end if;
  new.edited := least(new.edited, (extract(epoch from clock_timestamp()) * 1000)::bigint + 300000);
  new.synced_at := clock_timestamp();
  if new.deleted then new.data := null; end if;
  return new;
end $$;
drop trigger if exists items_before_write on public.items;
create trigger items_before_write before insert or update on public.items
  for each row execute function public.items_before_write();

-- Privacy: only signed-in people, and only their own rows.
alter table public.items enable row level security;
revoke all on table public.items from anon, authenticated;
grant select, insert, update on table public.items to authenticated;
drop policy if exists "read own" on public.items;
drop policy if exists "add own" on public.items;
drop policy if exists "change own" on public.items;
create policy "read own"   on public.items for select to authenticated using ((select auth.uid()) = user_id);
create policy "add own"    on public.items for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "change own" on public.items for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- "Delete my account": removes the signed-in person and, with them, everything they saved.
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
