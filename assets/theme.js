// Dark and light button for the blog and both project sites. They share one address, so one choice covers all three.
// Until someone presses the button, each page follows the device's own setting.
(() => {
  const root = document.documentElement, KEY = 'theme';
  const device = matchMedia('(prefers-color-scheme: dark)');
  let choice = null;
  const read = () => { try { choice = localStorage.getItem(KEY); } catch { /* storage is off: the choice lasts for this page */ } };
  const isDark = () => choice ? choice === 'dark' : device.matches;
  const sun = '<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
  const moon = '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" fill="currentColor"/>';

  function show() {
    if (choice === 'dark' || choice === 'light') root.dataset.theme = choice; else delete root.dataset.theme;
    const button = document.getElementById('theme');
    if (!button) return;
    const next = isDark() ? 'Light' : 'Dark', arabic = root.lang === 'ar';
    const word = arabic ? (isDark() ? 'فاتح' : 'داكن') : next;
    button.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${isDark() ? sun : moon}</svg>${word}`;
    button.setAttribute('aria-label', arabic ? `الوضع ال${word}` : `Switch to ${next.toLowerCase()} mode`);
  }

  read(); show();
  device.addEventListener('change', show);
  addEventListener('langchange', show); // sent by the blog's lang.js
  addEventListener('storage', e => { if (e.key === KEY || e.key === null) { read(); show(); } });
  addEventListener('pageshow', e => { if (e.persisted) { read(); show(); } });
  document.addEventListener('DOMContentLoaded', () => {
    show();
    document.getElementById('theme')?.addEventListener('click', () => {
      choice = isDark() ? 'light' : 'dark';
      try { localStorage.setItem(KEY, choice); } catch { /* see above */ }
      show();
    });
  });
})();
