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

  /* ---------- לוג שימוש: נרשם באותו מונה, בלי שם ובלי מספר מזהה ----------
     נפתח/   חלק מקופל שנפתח בתחתית היחידה
     נכון/ , טעות/   הניסיון הראשון בכל צעד בשאלות האינטרקטיביות
     שגיאה/  תקלה בקוד של האתר
     הרישום לעולם אינו עוצר את העמוד, וכל פעולה נרשמת פעם אחת בכל טעינה */
  const seen = new Set(), waiting = [];
  function send(e) { try { window.goatcounter.count(e); } catch (err) { /* האתר ממשיך לעבוד גם בלי הלוג */ } }
  window.track = function (kind, key, title) {
    const group = kind === 'טעות' ? 'נכון' : kind;
    if (seen.has(group + key) || !document.getElementById('preview-bar').hidden) return;
    seen.add(group + key);
    const e = { path: kind + '/' + key, title: kind + ': ' + title, event: true };
    if (window.goatcounter && window.goatcounter.count) send(e); else waiting.push(e);
  };
  const unitName = id => (UNITS.find(u => u.id === id) || { title: id }).title;
  const PARTS = { terms: 'מושגים לתרגול', quiz: 'שאלות אינטרקטיביות', practice: 'שאלות מבחינות הבגרות' };
  document.addEventListener('toggle', e => {
    if (!e.target.matches || !e.target.matches('.fold') || !e.target.open) return;
    const id = location.hash.split('/')[1], part = e.target.parentNode.dataset.sec;
    window.track('נפתח', id + '/' + part, `${PARTS[part] || part} · ${unitName(id)}`);
  }, true);
  window.trackStep = (id, q, step, ok) => window.track(ok ? 'נכון' : 'טעות', `${id}/${q}/${step}`, `${unitName(id)} · שאלה ${q} · ${step}`);
  let errors = 0;
  addEventListener('error', e => {
    if (!e.filename || !e.filename.startsWith(location.origin) || ++errors > 5) return;
    window.track('שגיאה', e.filename.split('/').pop().split('?')[0] + ':' + e.lineno, String(e.message).slice(0, 150));
  });

  window.goatcounter = { no_onload: true };
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://ezrahut.goatcounter.com/count';
  s.onload = () => { count(); waiting.splice(0).forEach(send); };
  document.body.appendChild(s);
  addEventListener('hashchange', count);
})();
