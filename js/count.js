/* מונה כניסות (GoatCounter). כל יחידה נספרת כעמוד נפרד, בלי עוגיות ובלי פרטים מזהים.
   מעבר בין נושאים בתוך אותה יחידה אינו נספר שוב. */
(function () {
  let last = null;

  function count() {
    if (!window.goatcounter || !window.goatcounter.count) return;
    if (!document.getElementById('preview-bar').hidden) return;
    const id = location.hash.split('/')[1] || '';
    const known = id === 'glossary' || UNITS.some(u => u.id === id);
    const path = known ? '/' + id : '/';
    if (path === last) return;
    last = path;
    window.goatcounter.count({
      path: path,
      title: known ? document.title.split(' | ')[0] : 'דף הבית'
    });
  }

  window.goatcounter = { no_onload: true };
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://ezrahut.goatcounter.com/count';
  s.onload = count;
  document.body.appendChild(s);
  addEventListener('hashchange', count);
})();
