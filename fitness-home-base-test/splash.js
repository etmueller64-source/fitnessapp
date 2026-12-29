/* The loading screen: a barbell that loads up with the progress bar, and one line to get you going.
   Add, change or remove lines here. They take turns, so you won't see the same one twice in a row. */
const QUOTES = [
  'You showed up. That was the hard part.',
  'Small plates still add up.',
  'Nobody regrets the workout they finished.',
  'Do it tired. Do it anyway.',
  'Your only competition is your last set.',
  'Strong is built on ordinary days.',
  'One more rep than you thought you had.',
  'Missed a day? The bar is still there.',
  'Start light. Start slow. Just start.',
  'Progress is quiet until it isn\'t.',
  'The work counts even when nobody sees it.',
  'Heavy gets lighter if you keep coming back.',
  'Bad sessions still go in the bank.',
  'Rest is part of the program too.',
  'Be patient with results, not with excuses.',
  'You don\'t need motivation. You need the first set.',
  'Write it down. Beat it later.',
  'Every strong person was a beginner who stayed.',
  'Consistency beats a perfect plan.',
  'Today\'s warm-up was once your max.',
  'Earn the shower.',
  'Leave the gym a little better than you walked in.',
  'It won\'t always feel good. Go anyway.',
  'Trust the reps.'
];
{
  const box = document.getElementById('splash'), fill = document.getElementById('spfill'), bar = document.getElementById('spbar');
  const MIN = 2200, LIMIT = 15000, AWAY = 30 * 60000; // shortest time on screen, safety limit, time away before it shows again
  let ready = false, t0 = 0, left = 0, on = false, stay = false;
  const next = () => {
    let i = Math.floor(Math.random() * QUOTES.length);
    try { const l = localStorage.getItem('hbt-quote'); if (l !== null) i = (+l + 1) % QUOTES.length; localStorage.setItem('hbt-quote', i); } catch {}
    return QUOTES[i] || QUOTES[0];
  };
  const hide = () => { if (!on) return; on = false; window.splashOn = false; window.splashGone?.(); box.classList.add('out'); setTimeout(() => { if (!on) box.hidden = true; }, 350); };
  const step = () => {
    if (!on) return;
    const ms = performance.now() - t0, p = Math.min(ms / MIN, ready ? 1 : .9); // holds at 90% until your log is open
    fill.style.width = p * 100 + '%'; bar.setAttribute('aria-valuenow', Math.round(p * 100));
    box.querySelectorAll('[data-at]').forEach(g => g.classList.toggle('in', p >= +g.dataset.at));
    if (p >= 1 || ms > LIMIT) return stay || setTimeout(hide, 250);
    requestAnimationFrame(step);
  };
  const show = hold => { stay = hold === true; document.getElementById('spq').textContent = next(); box.hidden = false; box.classList.remove('out'); on = window.splashOn = true; t0 = performance.now(); step(); };
  window.holdSplash = () => show(true); // stays until tapped, for looking at the design
  window.appReady = () => { ready = true; };
  box.onclick = () => { if (ready) hide(); }; // tap to skip
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) left = Date.now();
    else if (left && Date.now() - left > AWAY && !document.querySelector('dialog[open]')) show();
  });
  show();
}
