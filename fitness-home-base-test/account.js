/* Accounts: sign up, sign in, sign out, reset a password, delete an account.
   Supabase holds the passwords; this app only passes them on. The key below is the
   public one, made to be in the app. What it can reach is decided by database/setup.sql. */
{
const URL_ = 'https://uwhigqktrnoemluidyhy.supabase.co', KEY_ = 'sb_publishable_NGjJlcQUx0Et2n-6fSDb-A_xx2iup-H';
const HERE = location.origin + location.pathname;
const recovering = /type=recovery/.test(location.hash), arriving = /access_token=/.test(location.hash), linkError = /error_description=([^&]+)/.exec(location.hash);
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} } };
const $ = i => document.getElementById(i);
const sb = window.supabase.createClient(URL_, KEY_, { auth: { storageKey: 'hbt-session' } });
let expired = false, done, stepNow = 'start', email = '';
const gate = new Promise(ok => { done = ok; });

/* who this phone belongs to. Kept apart from the session, so the log still opens with no signal */
const who = () => { try { return JSON.parse(store.get('hbt-who')); } catch { return null; } };
const remember = u => store.set('hbt-who', JSON.stringify({ id: u.id, email: u.email }));

const SAY = {
  invalid_credentials: "That email and password don't match.",
  email_not_confirmed: 'Confirm your email first. Open the link we sent you, then come back and sign in.',
  user_already_exists: 'That email already has an account. Sign in instead.',
  email_exists: 'That email already has an account. Sign in instead.',
  weak_password: 'Pick a stronger password, at least 8 characters.',
  same_password: 'That is already your password. Pick a different one.',
  email_address_invalid: "That email address doesn't look right.",
  email_address_not_authorized: "The app can't send email to that address yet.",
  over_email_send_rate_limit: 'Too many emails were sent just now. Try again in an hour.',
  over_request_rate_limit: 'Too many tries. Wait a few minutes, then try again.',
  signup_disabled: 'New accounts are closed right now.'
};
const explain = e => SAY[e?.code] || (e?.name === 'AuthRetryableFetchError' || !navigator.onLine ? "Can't reach the server. Check your connection and try again." : 'Something went wrong. Try again.');

/* ---------- the sign-in window ---------- */
const box = document.createElement('dialog'); box.id = 'acct'; box.setAttribute('aria-label', 'Your account'); document.body.append(box);
box.addEventListener('cancel', e => e.preventDefault());
const mail = `<label>Email<input id="aEmail" type="email" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>`;
const pass = (fresh, l = 'Password') => `<label>${l}<input id="aPass" type="password" autocomplete="${fresh ? 'new' : 'current'}-password" ${fresh ? 'minlength="8"' : ''} required></label>${fresh ? '<p class="mute">At least 8 characters.</p>' : ''}`;
const link = (to, t) => `<button type="button" class="x" data-to="${to}">${t}</button>`;
const PAGES = {
  start: () => `<h1>Home base test</h1><p>Save your training to an account, so it's there when you change phones.</p><button class="go" data-to="up">Create account</button><button data-to="in">Sign in</button>${link('skip', 'Use without an account')}`,
  up: () => `<h2>Create account</h2><form>${mail}${pass(true)}<button class="go">Create account</button></form>${link('in', 'I already have an account')}${link('start', 'Back')}`,
  in: () => `<h2>Sign in</h2><form>${mail}${pass(false)}<button class="go">Sign in</button></form>${link('forgot', 'Forgot password')}${link('up', 'Create an account instead')}${link('start', 'Back')}`,
  forgot: () => `<h2>Reset password</h2><p>We'll email you a link to pick a new one.</p><form>${mail}<button class="go">Send link</button></form>${link('in', 'Back')}`,
  sent: () => `<h2>Check your email</h2><p id="aSent"></p><button class="go" data-to="in">Go to sign in</button>`,
  fresh: () => `<h2>Pick a new password</h2><form>${pass(true, 'New password')}<button class="go">Save password</button></form>`,
  move: () => `<h2>Add what's on this phone?</h2><p id="aMove"></p><button class="go" data-to="add">Add it to my account</button><button data-to="leave">Leave it out</button>`
};
function show(p, say = '') {
  stepNow = p; const was = $('aEmail')?.value; if (was) email = was;
  box.innerHTML = `<div class="ac">${PAGES[p]()}<p id="aMsg" role="alert"></p></div>`;
  if ($('aEmail')) $('aEmail').value = email;
  $('aMsg').textContent = say;
  if (!box.open) box.showModal();
  box.querySelector('input')?.focus();
}
const sent = t => { show('sent'); $('aSent').textContent = t; };
const finish = () => { box.close(); done(); };

/* after signing in: offer to bring along anything logged on this phone before there was an account */
async function enter(user, isNew) {
  const old = who(); remember(user); store.set('hbt-later', null); expired = false;
  const n = old?.id === user.id ? 0 : await window.Saving.guestCount();
  if (n && isNew) store.set('hbt-adopt', user.id);
  else if (n) return askMove(n);
  settled();
}
/* remembered until answered, so closing the app here can't leave old entries behind unseen */
function askMove(n) { store.set('hbt-ask', '1'); show('move'); $('aMove').textContent = `This phone has ${n} ${n === 1 ? 'entry' : 'entries'} that ${n === 1 ? "isn't" : "aren't"} in an account yet.`; }
const settled = () => window.Saving.started ? location.reload() : finish();

box.addEventListener('click', e => {
  const to = e.target.closest('[data-to]')?.dataset.to; if (!to) return;
  if (to === 'skip') { store.set('hbt-later', '1'); return finish(); }
  if (to === 'add' || to === 'leave') store.set('hbt-ask', null);
  if (to === 'add') { store.set('hbt-adopt', who().id); return settled(); }
  if (to === 'leave') return settled();
  if (to === 'start' && window.Saving.started) return box.close();
  show(to);
});
box.addEventListener('submit', async e => {
  e.preventDefault(); const b = e.target.querySelector('.go'), t = b.textContent, p = $('aPass')?.value; if ($('aEmail')) email = $('aEmail').value.trim();
  b.disabled = true; b.textContent = 'One moment'; $('aMsg').textContent = '';
  try {
    if (stepNow === 'up') {
      const { data, error } = await sb.auth.signUp({ email, password: p, options: { emailRedirectTo: HERE } }); if (error) throw error;
      if (data.session) return await enter(data.user, true);
      if (data.user && !data.user.identities?.length) throw { code: 'user_already_exists' };
      return sent(`We sent a link to ${email}. Open it to confirm your account, then come back here and sign in.`);
    }
    if (stepNow === 'in') { const { data, error } = await sb.auth.signInWithPassword({ email, password: p }); if (error) throw error; return await enter(data.user, false); }
    if (stepNow === 'forgot') { const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: HERE }); if (error) throw error; return sent(`If ${email} has an account, a link is on its way. Open it to pick a new password.`); }
    if (stepNow === 'fresh') { const { data, error } = await sb.auth.updateUser({ password: p }); if (error) throw error; return await enter(data.user, false); }
  } catch (x) { if ($('aMsg')) $('aMsg').textContent = explain(x); }
  finally { if (b.isConnected) { b.disabled = false; b.textContent = t; } }
});

/* ---------- leaving ---------- */
async function forget() {
  await window.Saving.wipe();
  for (const k of ['hbt-who', 'hbt-adopt', 'hbt-draft', 'hbt-setup', 'hbt-later', 'hbt-ask']) store.set(k, null);
  location.hash = ''; location.reload();
}
async function signOut() { await sb.auth.signOut({ scope: 'local' }).catch(() => {}); await forget(); }
async function remove() {
  const { error } = await sb.rpc('delete_my_account'); if (error) throw error;
  await sb.auth.signOut({ scope: 'local' }).catch(() => {}); await forget();
}

sb.auth.onAuthStateChange((ev, s) => {
  if (ev === 'SIGNED_OUT' && who()) { expired = true; window.Saving?.note(); }
  if (s && who()?.id === s.user.id) expired = false;
});

/* ---------- opening the app ---------- */
window.Account = { gate, who, signOut, remove, client: sb, isExpired: () => expired, open: p => show(p), adopting: () => store.get('hbt-adopt') === who()?.id && !!who(), adopted: () => store.set('hbt-adopt', null) };
addEventListener('DOMContentLoaded', async () => {
  if (!arriving && !linkError && who() && store.get('hbt-ask')) { const n = await window.Saving.guestCount(); window.appReady?.(); return askMove(n); }
  if (!arriving && !linkError && (who() || store.get('hbt-later'))) return done();
  window.appReady?.(); // let the loading screen finish behind this window
  const { data } = await sb.auth.getSession().catch(() => ({ data: {} }));
  if (linkError) return show('in', 'That link has expired or was already used. Sign in, or ask for a new one.');
  if (recovering && data.session) return show('fresh');
  if (data.session) return enter(data.session.user, true); // arrived from the link in the confirmation email
  show('start');
});
}
