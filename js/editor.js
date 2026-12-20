(function () {
  const { esc, DRAFT_KEY, store } = window.Site;
  const UNITS = window.UNITS, $ = id => document.getElementById(id);
  const copy = x => JSON.parse(JSON.stringify(x));
  let data = store.get(DRAFT_KEY, null) || copy(window.MY_CONTENT);
  data.text = data.text || {};

  $('unit').innerHTML = UNITS.map((u, i) => `<option value="${u.id}">${i + 1}. ${esc(u.title)}</option>`).join('');
  const unit = () => UNITS.find(u => u.id === $('unit').value);
  const sub = () => unit().subs.find(s => s.id === $('sub').value);
  const say = t => { $('status').textContent = t; };
  const save = () => say(store.set(DRAFT_KEY, data) ? 'הטיוטה נשמרה' : 'הדפדפן חסם שמירה. הורידו את הקובץ לפני הסגירה.');

  const key = () => unit().id + '/' + sub().id;
  const drawBody = () => { $('body').value = (data.text[key()] != null ? data.text[key()] : sub().body).trim(); };
  function drawUnit() {
    $('sub').innerHTML = unit().subs.map(s => `<option value="${s.id}">${esc(s.title)}</option>`).join('');
    $('preview').href = 'index.html?preview=1#/' + unit().id;
    drawBody();
  }
  $('unit').onchange = drawUnit;
  $('sub').onchange = drawBody;
  $('body').oninput = () => { data.text[key()] = $('body').value; save(); };
  $('reset').onclick = () => { if (confirm('לשחזר את הטקסט המקורי של הנושא? העריכה שלך בנושא הזה תימחק.')) { delete data.text[key()]; drawBody(); save(); } };
  $('discard').onclick = () => {
    if (!confirm('למחוק את הטיוטה ולחזור לתוכן שכבר נמצא באתר?')) return;
    localStorage.removeItem(DRAFT_KEY); data = copy(window.MY_CONTENT); drawUnit(); say('הטיוטה נמחקה');
  };

  $('download').onclick = () => {
    const out = { text: data.text };
    const js = '/* קובץ זה נוצר על ידי עורך הסיכומים (editor.html). */\nwindow.MY_CONTENT = ' + JSON.stringify(out, null, 2) + ';\n';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([js], { type: 'text/javascript' }));
    a.download = 'my-content.js'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    say('הקובץ ירד. החליפו בו את data/my-content.js');
  };
  drawUnit();
})();
