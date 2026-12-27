/* Everything the app needs from the outside world: saving, and reading meal photos.
   app.js only talks to window.claude.use('db' | 'user' | 'sample'), so to move to
   accounts and a cloud database later, replace this file and leave app.js alone. */
{
const MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite']; // the second is tried if the first is busy
const KEY = 'hb-ai-key'; // the AI key stays in this browser and is never in the code or in backups

/* ---------- saving on this device (IndexedDB) ---------- */
const open = new Promise((ok, no) => {
  const r = indexedDB.open('fitness-home-base', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('docs');
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
const tx = async (mode, work) => {
  const db = await open;
  return new Promise((ok, no) => {
    const t = db.transaction('docs', mode), out = work(t.objectStore('docs'));
    t.oncomplete = () => ok(out && out.result);
    t.onerror = t.onabort = () => no(t.error);
  });
};
const docs = new Map(), listeners = new Set();
const loaded = (async () => {
  const [keys, vals] = await Promise.all([tx('readonly', s => s.getAllKeys()), tx('readonly', s => s.getAll())]);
  keys.forEach((k, i) => docs.set(k, vals[i]));
  navigator.storage?.persist?.().catch(() => {});
})();
const snap = () => ({ docs: [...docs].map(([id, d]) => ({ id, data: () => d })) });
const tell = () => listeners.forEach(f => f(snap()));
const db = {
  doc(path) {
    const id = path.split('/').pop();
    return {
      async set(d) { await tx('readwrite', s => s.put(d, id)); docs.set(id, structuredClone(d)); tell(); },
      async delete() { await tx('readwrite', s => s.delete(id)); docs.delete(id); tell(); }
    };
  },
  collection: () => ({
    onSnapshot(ok, no) { loaded.then(() => { listeners.add(ok); ok(snap()); }, no); return () => listeners.delete(ok); }
  })
};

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
    let status = 0;
    for (const m of MODELS) {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseMimeType: 'application/json' } })
      }).catch(() => { throw fail('No connection to the photo reader. Check your internet, or enter the numbers.'); });
      status = r.status;
      if (r.ok) {
        const t = (await r.json()).candidates?.[0]?.content?.parts?.filter(p => !p.thought).map(p => p.text || '').join('') || '[]';
        return JSON.parse(t.replace(/^```(?:json)?|```$/gm, '').trim());
      }
      if (![404, 429, 500, 503].includes(status)) break;
    }
    if (status === 429) throw fail("You've hit the free limit for now. Try later, or enter the numbers.");
    if ([400, 401, 403].includes(status)) throw fail("Google didn't accept the request. Check your AI key in Settings.");
    throw fail("The photo reader isn't responding. Try again, or enter the numbers.");
  }
};

/* ---------- settings: AI key, backup and restore ---------- */
const box = document.createElement('dialog');
box.id = 'setdlg';
box.setAttribute('aria-label', 'Settings');
box.innerHTML = `<div class="row sp"><h2 style="margin:0">Settings</h2><button id="setx">Close</button></div>
<h3 style="margin:18px 0 6px">Meal photos</h3>
<p class="mute">Photos are read by Google's Gemini AI using your own free key. Get one at <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>. On the free plan, Google can use what you send to improve its products, so keep faces and documents out of the shot.</p>
<label style="margin-top:10px">AI key<input id="setkey" type="password" autocomplete="off" spellcheck="false"></label>
<div class="row" style="margin-top:10px"><button class="go" id="setsave">Save key</button><button id="setclear">Remove key</button></div>
<h3 style="margin:24px 0 6px">Backup</h3>
<p class="mute">Everything you log is saved only on this device. Download a backup now and then, and use it to move to a new phone.</p>
<div class="row" style="margin-top:10px"><button id="setout">Download backup</button><button id="setin">Restore a backup</button></div>
<input id="setfile" type="file" accept="application/json,.json" hidden aria-label="Backup file">
<p id="setmsg" role="status" style="margin-top:14px;font-weight:600"></p>`;
document.body.append(box);
const $ = i => document.getElementById(i), msg = t => { $('setmsg').textContent = t; };
function settings() { $('setkey').value = getKey(); msg(getKey() ? '' : 'No key saved yet.'); if (!box.open) box.showModal(); }
const gear = document.createElement('button');
gear.id = 'setopen'; gear.textContent = 'Settings'; gear.style.cssText = 'background:#333;color:#fff'; gear.onclick = settings;
$('unit').after(gear);
$('setx').onclick = () => box.close();
$('setsave').onclick = () => { const k = $('setkey').value.trim(); if (!k) return msg('Paste your key first.'); try { localStorage.setItem(KEY, k); msg('Key saved on this device.'); } catch { msg("This browser wouldn't save the key."); } };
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
    await tx('readwrite', s => { rows.forEach(([id, d]) => s.put({ ...d, id }, id)); });
    msg(`Restored ${rows.length} entries. Reloading.`); setTimeout(() => location.reload(), 900);
  } catch { msg("That file isn't a backup from this app. Nothing was changed."); }
};

window.claude = { use: async n => ({ db, user: { id: async () => 'me' }, sample })[n] || null };
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
