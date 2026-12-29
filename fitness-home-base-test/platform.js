/* Everything the app needs from the outside world: saving, and reading meal photos.
   app.js only talks to window.claude.use('db' | 'user' | 'sample'). Signing in is in account.js. */
{
// Tried in order. The light models come first: on the free plan the big one is often overloaded and allows few requests a day.
const MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.8-flash'];
const WAIT = 20000; // give up on a model after this many milliseconds and try the next
const KEY = 'hbt-ai-key'; // the AI key stays in this browser and is never in the code or in backups

/* ---------- saving on this device (IndexedDB) ----------
   Without an account everything stays in one database on the phone. Each account gets its
   own, with a second list ('edits') of what changed when and what still has to go to the cloud. */
const GUEST = 'home-base-test', A = window.Account;
const openDb = name => new Promise((ok, no) => {
  const r = indexedDB.open(name, 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('docs'); if (name !== GUEST) r.result.createObjectStore('edits'); };
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
const run = (d, stores, mode, work) => new Promise((ok, no) => {
  const t = d.transaction(stores, mode), out = work(...stores.map(s => t.objectStore(s)));
  t.oncomplete = () => ok(Array.isArray(out) ? out.map(r => r.result) : out && out.result);
  t.onerror = t.onabort = () => no(t.error);
});
const all = (d, s) => run(d, [s], 'readonly', o => [o.getAllKeys(), o.getAll()]).then(([k, v]) => k.map((x, i) => [x, v[i]]));
let base, me = null;                                  // the open database, and the account it belongs to
const docs = new Map(), edits = new Map(), listeners = new Set();
const loaded = (async () => {
  await A?.gate; me = A?.who() || null; Saving.started = true;
  base = await openDb(me ? GUEST + ':' + me.id : GUEST);
  for (const [k, v] of await all(base, 'docs')) docs.set(k, v);
  if (me) { for (const [k, v] of await all(base, 'edits')) edits.set(k, v); if (A.adopting()) await adopt();
    // first time on this phone: fetch the log before opening, so nobody is asked to set up again
    if (edits.has('*')) syncSoon(0); else await Promise.race([sync(), new Promise(ok => setTimeout(ok, 9000))]); }
  navigator.storage?.persist?.().catch(() => {});
})();
const snap = () => ({ docs: [...docs].map(([id, d]) => ({ id, data: () => d })) });
const tell = () => listeners.forEach(f => f(snap()));
/* rows: [id, contents or null, edit]. Contents and edit are saved together, so neither can go missing alone */
async function write(rows) {
  await run(base, me ? ['docs', 'edits'] : ['docs'], 'readwrite', (d, e) => { for (const [id, v, x] of rows) { v ? d.put(v, id) : d.delete(id); if (e) e.put(x, id); } });
  for (const [id, v, x] of rows) { v ? docs.set(id, structuredClone(v)) : docs.delete(id); if (me) edits.set(id, x); }
}
const change = rows => write(rows.map(([id, v]) => [id, v, { t: Math.max(Date.now(), (edits.get(id)?.t || 0) + 1), send: true }])).then(() => { tell(); syncSoon(); });
const db = {
  doc(path) { const id = path.split('/').pop(); return { set: d => change([[id, d]]), delete: () => change([[id, null]]) }; },
  collection: () => ({
    onSnapshot(ok, no) { loaded.then(() => { listeners.add(ok); ok(snap()); }, no); return () => listeners.delete(ok); }
  })
};

/* ---------- copying to and from the account ----------
   The phone is always written first. Then: fetch what changed elsewhere, send what changed here.
   If two devices changed the same entry, the later change wins. */
const PAGE = 500, sb = A?.client;
let timer, busy = false, again = false, state = '', lastOk = 0;
const waiting = () => [...edits].filter(([k, e]) => k !== '*' && e.send);
function syncSoon(ms = 1200) { if (!me) return; clearTimeout(timer); timer = setTimeout(sync, ms); }
async function sync() {
  if (!me) return; if (busy) { again = true; return; }
  busy = true; note('Saving to your account');
  try {
    if (!navigator.onLine) throw 0;
    const { data } = await sb.auth.getSession(); if (data.session?.user.id !== me.id) throw 0;
    await pull(); const stuck = await push(); lastOk = Date.now();
    if (A.adopting() && !waiting().length) { const g = await openDb(GUEST); await run(g, ['docs'], 'readwrite', d => d.clear()); g.close(); A.adopted(); }
    state = stuck ? `${stuck} ${stuck === 1 ? "entry couldn't" : "entries couldn't"} be saved to your account. They are still on this phone.` : '';
  } catch { state = A.isExpired() ? 'Sign in again to keep saving to your account.' : "Not connected right now. Your log is safe on this phone and will be sent when you're back online."; }
  busy = false; note(); if (again) { again = false; syncSoon(); }
}
async function pull() {
  let from = edits.get('*')?.from || null, top = from, changed = false;
  if (from) from = new Date(new Date(from) - 10000).toISOString(); // look back a little, so nothing saved at the same moment is missed
  for (let n = 0; ; n += PAGE) {
    let q = sb.from('items').select('id,data,deleted,edited,synced_at').eq('user_id', me.id).order('synced_at').order('id').range(n, n + PAGE - 1);
    if (from) q = q.gte('synced_at', from);
    const { data, error } = await q; if (error) throw error;
    const rows = data.filter(r => { const e = edits.get(r.id); return !e || (e.send ? r.edited >= e.t : r.edited !== e.t); });
    if (rows.length) { await write(rows.map(r => [r.id, r.deleted ? null : r.data, { t: r.edited, send: false }])); changed = true; }
    if (data.length) top = data.at(-1).synced_at;
    if (data.length < PAGE) break;
  }
  top ||= '2020-01-01T00:00:00Z';
  { edits.set('*', { from: top }); await run(base, ['edits'], 'readwrite', e => e.put({ from: top }, '*')); }
  if (changed) tell();
}
async function push() {
  const send = async list => {
    const { error } = await sb.from('items').upsert(list.map(([id, e]) => ({ user_id: me.id, id, data: docs.get(id) || null, deleted: !docs.has(id), edited: e.t })), { onConflict: 'user_id,id' });
    if (!error) { const ok = list.filter(([id, e]) => edits.get(id).t === e.t); await run(base, ['edits'], 'readwrite', s => { for (const [id, e] of ok) s.put({ t: e.t, send: false }, id); }); ok.forEach(([id, e]) => edits.set(id, { t: e.t, send: false })); return 0; }
    if (!/^(22|23)/.test(error.code || '')) throw error;      // no connection or not signed in: try it all again later
    if (list.length === 1) return 1;                          // the server won't take this one entry
    let bad = 0; for (const x of list) bad += await send([x]); return bad;
  };
  let bad = 0; const l = waiting(); for (let i = 0; i < l.length; i += 100) bad += await send(l.slice(i, i + 100)); return bad;
}
/* bring over what was logged before there was an account. The account's own copy of an entry wins */
async function adopt() {
  const g = await openDb(GUEST), rows = (await all(g, 'docs')).filter(([id]) => !edits.has(id)); g.close();
  if (rows.length) await write(rows.map(([id, d]) => [id, d, { t: 1, send: true }]));
}
const Saving = window.Saving = {
  started: false, note: () => note(),
  async guestCount() { const g = await openDb(GUEST), n = await run(g, ['docs'], 'readonly', d => d.count()); g.close(); return n; },
  async wipe() { clearTimeout(timer); const id = me?.id; me = null; base?.close(); if (id) await new Promise(ok => { const r = indexedDB.deleteDatabase(GUEST + ':' + id); r.onsuccess = r.onerror = r.onblocked = ok; }); }
};
addEventListener('online', () => syncSoon(0));
document.addEventListener('visibilitychange', () => { if (base) syncSoon(0); });
setInterval(() => { if (base && !document.hidden) syncSoon(0); }, 60000);

/* ---------- meal photos (Google Gemini, with the person's own key) ---------- */
const getKey = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };
const b64 = blob => new Promise((ok, no) => {
  const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(blob);
});
const fail = (say, code = '') => Object.assign(new Error(say), { say, code });
const sample = {
  limits: async () => ({ images: {} }),
  async json(prompt, { images = [] } = {}) {
    const key = getKey();
    if (!key) { settings(); throw fail('Add your free AI key first, then try again.'); }
    const parts = [{ text: prompt }];
    for (const i of images) parts.push({ inlineData: { mimeType: i.type || 'image/jpeg', data: await b64(i) } });
    const seen = [];
    for (const m of MODELS) {
      const stop = new AbortController(), t = setTimeout(() => stop.abort(), WAIT);
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
          method: 'POST', signal: stop.signal,
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
          body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseMimeType: 'application/json' } })
        });
        const j = await r.json().catch(() => null);
        if (r.ok) {
          const text = (j?.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
          try { return JSON.parse(text.replace(/^```(?:json)?|```$/gm, '').trim()); } catch { seen.push([m, 'unreadable']); }
        } else {
          const why = String(j?.error?.message || '');
          seen.push([m, r.status, why]);
          if (r.status === 401 || r.status === 403 || /api key/i.test(why)) break; // a key problem is the same for every model
        }
      } catch { seen.push([m, stop.signal.aborted ? 'timeout' : 'offline']); }
      finally { clearTimeout(t); }
    }
    console.warn('Meal reading failed', seen);
    const all = k => seen.every(x => x[1] === k), last = seen.at(-1);
    if (last[1] === 401 || last[1] === 403 || /api key/i.test(last[2] || '')) throw fail("Google didn't accept your AI key. Open Settings and use Test key to check it.");
    if (all('offline')) throw fail("Couldn't reach Google. Check your internet connection and try again.");
    if (all(429)) throw fail("You've used up Google's free requests for now. Try again later, or enter the numbers.");
    if (seen.some(x => [429, 500, 503, 'timeout'].includes(x[1]))) throw fail("Google's free service is overloaded right now. Try again in a few minutes, or enter the numbers.");
    throw fail(`Google couldn't read this one (${last[1]}). Try again, or enter the numbers.`);
  }
};

/* ---------- settings window: AI key, backup and restore ---------- */
const $ = i => document.getElementById(i), msg = t => { $('setmsg').textContent = t; };
$('setmore').innerHTML = `${A ? '<div id="setacct"></div>' : ''}<h3 style="margin:24px 0 6px">Meal photos</h3>
<p class="mute">Photos are read by Google's Gemini AI using your own free key. Get one at <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>. On the free plan, Google can use what you send to improve its products, so keep faces and documents out of the shot.</p>
<label style="margin-top:10px">AI key<input id="setkey" type="password" autocomplete="off" spellcheck="false"></label>
<div class="row" style="margin-top:10px"><button class="go" id="setsave">Save key</button><button id="settest">Test key</button><button id="setclear">Remove key</button></div>
<h3 style="margin:24px 0 6px">Backup</h3>
<p class="mute" id="setbk"></p>
<div class="row" style="margin-top:10px"><button id="setout">Download backup</button><button id="setin">Restore a backup</button></div>
<input id="setfile" type="file" accept="application/json,.json" hidden aria-label="Backup file">
<p id="setmsg" role="status" style="margin-top:14px;font-weight:600"></p>`;
/* the account part of Settings */
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function note(now) {
  if (!A || !$('acSay')) return;
  $('acSay').textContent = now || state || (waiting().length ? 'Saving to your account' : lastOk ? `Everything is saved to your account. Last checked at ${new Date(lastOk).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}.` : '');
  $('acAgain').hidden = !A.isExpired();
}
function account(step) {
  $('setbk').textContent = me ? 'Your log is saved to your account and on this device. You can also download a copy.' : 'Everything you log is saved only on this device. Download a backup now and then, and use it to move to a new phone.';
  if (!A) return;
  const n = waiting().length, row = b => `<div class="row" style="margin-top:10px">${b}</div>`;
  $('setacct').innerHTML = '<h3 style="margin:24px 0 6px">Account</h3>' + (!me
    ? `<p class="mute">Sign in to keep your log when you change phones.</p>${row('<button class="go" data-ac="up">Create account</button><button data-ac="in">Sign in</button>')}`
    : step === 'out' ? `<p>${n ? `${n} ${n === 1 ? "change hasn't" : "changes haven't"} reached your account yet. Signing out now loses ${n === 1 ? 'it' : 'them'}.` : 'Your log stays in your account and is removed from this phone.'}</p>${row(`<button class="go" data-ac="outYes">${n ? 'Sign out anyway' : 'Sign out'}</button><button data-ac="">Cancel</button>`)}`
    : step === 'del' ? `<p>This permanently deletes your account and everything you have logged. It can't be undone.</p>${row('<button data-ac="delYes" style="background:var(--red);color:var(--dark)">Delete everything</button><button data-ac="">Cancel</button>')}`
    : `<p>Signed in as <b>${esc(me.email)}</b></p><p class="mute" id="acSay" role="status"></p>${row('<button class="go" id="acAgain" data-ac="in" hidden>Sign in again</button><button data-ac="out">Sign out</button><button class="x" data-ac="del">Delete account</button>')}`);
  note();
}
if (A) $('setacct').addEventListener('click', async e => {
  const b = e.target.closest('[data-ac]'); if (!b) return; const v = b.dataset.ac;
  if (v === 'up' || v === 'in') { $('setdlg').close(); return A.open(v); }
  if (v === 'outYes') { b.disabled = true; return A.signOut(); }
  if (v === 'delYes') { b.disabled = true; b.textContent = 'Deleting'; try { await A.remove(); } catch { account(); state = "Your account wasn't deleted. Check your connection and try again."; note(); } return; }
  if (v === 'out') await sync();
  account(v);
});
const refresh = () => { account(); setTimeout(() => { let e = $('scr'); if (!e) { e = document.createElement('p'); e.id = 'scr'; e.className = 'mute'; e.style.marginTop = '20px'; $('setmore').append(e); } const b = document.createElement('div'); b.style.cssText = 'position:fixed;top:0;visibility:hidden;padding-top:env(safe-area-inset-top,0px);height:0'; document.body.append(b); const s = parseFloat(getComputedStyle(b).paddingTop); b.remove(); const n = Math.round(document.querySelector('nav').getBoundingClientRect().bottom); e.textContent = `Screen check: ${screen.height} high, ${innerHeight} used, ${Math.round(visualViewport.height)} visible, ${s} at top, bar ends at ${n}, ${navigator.standalone ? 'icon' : 'browser'}, ${(/OS ([0-9_]+)/.exec(navigator.userAgent) || [])[1] || 'not iOS'}`; }, 0); $('setkey').value = getKey(); msg(getKey() ? '' : 'No AI key saved yet.'); };
window.onSettings = refresh; // app.js opens the window
function settings() { refresh(); if (!$('setdlg').open) $('setdlg').showModal(); }
$('setsave').onclick = () => { const k = $('setkey').value.trim(); if (!k) return msg('Paste your key first.'); try { localStorage.setItem(KEY, k); msg('Key saved on this device.'); } catch { msg("This browser wouldn't save the key."); } };
$('settest').onclick = async () => {
  const k = $('setkey').value.trim(); if (!k) return msg('Paste your key first.');
  try { localStorage.setItem(KEY, k); } catch {}
  $('settest').disabled = true; msg('Testing with Google. This can take a few seconds.');
  try { const r = await sample.json('Reply with only this JSON: {"ok":true}'); msg(r ? 'Your key works, and it is saved on this device.' : 'Google replied, but not as expected. Try again.'); }
  catch (e) { msg(e.say || 'The test failed. Try again.'); }
  $('settest').disabled = false;
};
$('setclear').onclick = () => { try { localStorage.removeItem(KEY); } catch {} $('setkey').value = ''; msg('Key removed.'); };
$('setout').onclick = async () => {
  await loaded;
  const d = new Date(), day = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'fitness-home-base', version: 1, docs: Object.fromEntries(docs) })], { type: 'application/json' }));
  a.download = `fitness-backup-${day}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  msg(`Backup made with ${docs.size} entries.`);
};
$('setin').onclick = () => $('setfile').click();
$('setfile').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const j = JSON.parse(await f.text()), rows = Object.entries(j.docs || {}).filter(([, d]) => d && typeof d === 'object' && d.kind);
    if (j.app !== 'fitness-home-base' || !rows.length) throw 0;
    await loaded; await change(rows.map(([id, d]) => [id, { ...d, id }]));
    msg(`Restored ${rows.length} entries. Reloading.`); setTimeout(() => location.reload(), 900);
  } catch { msg("That file isn't a backup from this app. Nothing was changed."); }
};

window.claude = { use: async n => ({ db, user: { id: async () => 'me' }, sample })[n] || null };
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
