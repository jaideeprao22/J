// Visit counter (Cloudflare Web Analytics). Every page loads this file before </body>.
// jaideeprao.com/?count=off stops counting one browser. jaideeprao.com/?count=on starts it again.
(() => {
  const TOKEN = '215510b4f3c44b65bd6ff326b02c1e89'; // Public: it only says which site is being counted.
  const KEY = 'visit-count-off';
  const choice = new URLSearchParams(location.search).get('count');

  if (choice === 'off' || choice === 'on') {
    let saved = true;
    try {
      if (choice === 'off') localStorage.setItem(KEY, '1');
      else localStorage.removeItem(KEY);
    } catch {
      saved = false;
    }
    // Take the choice out of the address, so reloading or sharing the page does not repeat it.
    const url = new URL(location.href);
    url.searchParams.delete('count');
    history.replaceState(history.state, '', url);
    tell(!saved ? 'This browser cannot save the setting. Your visits are still counted.'
      : choice === 'off' ? 'Your visits in this browser are no longer counted.'
      : 'Your visits in this browser are counted again.');
    return;
  }

  if (location.hostname !== 'jaideeprao.com') return;
  try {
    if (localStorage.getItem(KEY)) return;
  } catch {}

  const beacon = document.createElement('script');
  beacon.type = 'module';
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  // spa: false gives one count per page opened. Moving between its sections adds none.
  beacon.dataset.cfBeacon = JSON.stringify({ token: TOKEN, spa: false });
  document.body.append(beacon);

  function tell(text) {
    const note = document.createElement('p');
    note.setAttribute('role', 'status');
    note.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;'
      + 'box-sizing:border-box;width:max-content;max-width:min(90vw,440px);margin:0;padding:14px 20px;border-radius:12px;'
      + 'background:#281a20;color:#fff;font:500 16px/1.45 PulseText,system-ui,sans-serif;text-align:center;'
      + 'box-shadow:0 10px 32px rgba(40,26,32,.35)';
    document.body.append(note);
    requestAnimationFrame(() => { note.textContent = text; });
    setTimeout(() => note.remove(), 8000);
  }
})();
