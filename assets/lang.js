// Arabic and English button for the blog. Every page holds both languages; style.css shows the one named on <html lang>.
// English shows until someone presses the button, and their choice is remembered.
(() => {
  const root = document.documentElement, KEY = 'lang';
  let lang = 'en';
  const read = () => { try { lang = localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'; } catch { /* storage is off: the choice lasts for this page */ } };

  function show() {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dispatchEvent(new Event('langchange'));
    const button = document.getElementById('lang');
    if (!button) return;
    const next = lang === 'ar' ? 'en' : 'ar';
    button.textContent = next === 'ar' ? 'العربية' : 'English';
    button.lang = next;
  }

  read(); show();
  addEventListener('storage', e => { if (e.key === KEY || e.key === null) { read(); show(); } });
  addEventListener('pageshow', e => { if (e.persisted) { read(); show(); } });
  document.addEventListener('DOMContentLoaded', () => {
    show();
    document.getElementById('lang')?.addEventListener('click', () => {
      lang = lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem(KEY, lang); } catch { /* see above */ }
      show();
    });
  });
})();
