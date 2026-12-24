(() => {
  'use strict';
  const key = 'biomedapp-interface-language-v1';
  const toggle = document.getElementById('guide-language-toggle');
  const fallback = document.getElementById('guide-language-fallback');
  if (!toggle || !fallback) return;
  const root = document.documentElement;
  const strings = Array.from(document.querySelectorAll('[data-guide-en]'), node => ({
    node, ar: node.textContent, en: node.getAttribute('data-guide-en')
  }));
  const attrs = ['aria-label', 'alt'].flatMap(attr =>
    Array.from(document.querySelectorAll('[data-guide-en-' + attr + ']'), node => ({
      node, attr, ar: node.getAttribute(attr), en: node.getAttribute('data-guide-en-' + attr)
    })));
  // atlas-return.js resolves the destination and labels before this deferred script.
  const back = document.querySelector('a.biomedStandaloneBack');
  if (back) {
    for (const attr of ['aria-label', 'title']) {
      const ar = back.getAttribute(attr);
      attrs.push({ node: back, attr, ar, en: ar === 'العودة إلى القسم السابق' ? 'Back to the previous section' : 'Back to the encyclopedia' });
    }
  }
  let locale = 'ar';
  function setLocale(next) {
    locale = next === 'en' ? 'en' : 'ar';
    root.lang = locale === 'en' ? 'en' : 'ar-IQ';
    root.dir = locale === 'en' ? 'ltr' : 'rtl';
    for (const { node, ar, en } of strings) node.textContent = locale === 'en' ? en : ar;
    for (const item of attrs) item.node.setAttribute(item.attr, item[locale]);
    toggle.textContent = locale === 'en' ? 'عربي' : 'English';
    toggle.lang = locale === 'en' ? 'ar' : 'en';
    toggle.setAttribute('aria-label', locale === 'en' ? 'عرض الدليل بالعربية' : 'Read the guide in English');
  }
  try { locale = localStorage.getItem(key) === 'en' ? 'en' : 'ar'; } catch {}
  setLocale(locale);
  toggle.addEventListener('click', () => {
    setLocale(locale === 'en' ? 'ar' : 'en');
    try { localStorage.setItem(key, locale); } catch {}
  });
  toggle.hidden = false;
  fallback.hidden = true;
})();
