/* הגדלת הטקסט באתר ללקויי ראייה. הבחירה נשמרת בדפדפן.
   יחד עם הטקסט מוכפלים גם רוחבי המסך שבכללי העיצוב, ולכן העמוד מסתדר מחדש בדיוק כמו בהגדלה של הדפדפן */
(function () {
  const STEPS = [1, 1.25, 1.5, 1.75, 2], KEY = 'ezrahut-size', root = document.documentElement;
  const box = document.querySelector('.size'), [less, more] = box.querySelectorAll('button'), say = box.querySelector('[role=status]');
  let i = 0;
  try { i = Math.max(0, STEPS.indexOf(+localStorage.getItem(KEY))); } catch (e) { /* בלי שמירה */ }

  const media = [];
  for (const sheet of document.styleSheets) {
    if (!sheet.href || !sheet.href.startsWith(location.href.split(/[?#]/)[0].replace(/[^/]*$/, ''))) continue;
    try { for (const rule of sheet.cssRules) if (rule.media && /px/.test(rule.media.mediaText)) media.push([rule, rule.media.mediaText]); } catch (e) { /* קובץ מקומי: רק הטקסט גדל */ }
  }
  function apply(speak) {
    const z = STEPS[i];
    root.style.fontSize = z === 1 ? '' : z * 100 + '%';
    root.style.setProperty('--z', z);
    root.classList.toggle('big', z >= 1.5);
    media.forEach(([rule, text]) => { rule.media.mediaText = text.replace(/([\d.]+)px/g, (m, n) => n * z + 'px'); });
    less.setAttribute('aria-disabled', i === 0);
    more.setAttribute('aria-disabled', i === STEPS.length - 1);
    if (speak) say.textContent = `גודל הטקסט: ${z * 100} אחוז`;
  }
  function step(d) {
    const to = i + d;
    if (to < 0 || to >= STEPS.length) return;
    /* הנושא שקוראים עכשיו נשאר במקומו על המסך */
    const mark = document.elementFromPoint(innerWidth / 2, innerHeight / 2), y = mark && mark.getBoundingClientRect().top;
    i = to;
    try { localStorage.setItem(KEY, STEPS[i]); } catch (e) { /* בלי שמירה */ }
    apply(true);
    if (mark && scrollY > 200) scrollBy({ top: mark.getBoundingClientRect().top - y, behavior: 'instant' });
  }
  less.onclick = () => step(-1);
  more.onclick = () => step(1);
  apply();
})();