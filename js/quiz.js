/* התרגולון: אירוע, ואחריו ציון, הצגה, ציטוט והסבר. השאלות עצמן נמצאות ב-data/quiz.js */
window.mountQuiz = function (host, unitId) {
  const { esc } = window.Site;
  const list = window.QUIZ[unitId];
  const LETTERS = ['א', 'ב', 'ג', 'ד'];
  const STEPS = [
    { name: 'ציון', ask: q => `ציינו ${q[1]}.`, miss: q => q[6] },
    { name: 'הצגה', ask: q => `איזו הצגה מתאימה למושג "${q[2][0]}"?`, miss: () => 'ההצגה הזו מתארת מושג אחר. חפשו את ההגדרה של המושג שציינתם.' },
    { name: 'ציטוט', ask: () => 'איזה ציטוט מן האירוע מוכיח את התשובה?', miss: () => 'הפרט הזה מופיע באירוע, אבל אינו מוכיח את המושג.' },
    { name: 'הסבר', ask: q => `איזה הסבר מחבר נכון בין האירוע לבין "${q[2][0]}"?`, miss: () => 'ההסבר הזה אינו מתאים למה שקרה באירוע. חזרו לציטוט ובדקו מה הוא מוכיח.' }
  ];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let state, at;

  function reset() {
    at = 0;
    state = list.map(() => ({ step: 0, wrong: [], clean: 0, order: STEPS.map(() => shuffle([0, 1, 2, 3])) }));
  }

  function draw(focus) {
    const q = list[at], s = state[at], finished = state.every(x => x.step === 4);
    const event = esc(q[0]), quote = esc(q[4][0]);
    const last = s.wrong.length > 0;
    host.innerHTML = `
      <nav class="q-nav" aria-label="שאלות התרגולון">${list.map((_, i) => `<button type="button" data-q="${i}"${i === at ? ' aria-current="step"' : ''}${state[i].step === 4 ? ' class="ok"' : ''} aria-label="שאלה ${i + 1}${state[i].step === 4 ? ', הושלמה' : ''}">${i + 1}</button>`).join('')}</nav>
      <h3 class="q-title" tabindex="-1">שאלה ${at + 1} מתוך ${list.length}</h3>
      <p class="q-event">${s.step > 2 ? event.replace(quote, `<mark>${quote}</mark>`) : event}</p>
      <ol class="q-steps">${STEPS.map((st, i) => {
        if (i < s.step) return `<li class="done"><b>${st.name}</b><p>${i === 2 ? `"${quote}"` : esc(q[2 + i][0])}</p></li>`;
        if (i > s.step) return `<li class="wait"><b>${st.name}</b></li>`;
        return `<li class="now"><b>${st.name}</b><div><p class="q-ask" tabindex="-1">${esc(st.ask(q))}</p>
          <div class="q-opts">${s.order[i].map((o, n) => `<button type="button" data-o="${o}"${s.wrong.includes(o) ? ' class="no" disabled' : ''}><i aria-hidden="true">${s.wrong.includes(o) ? '×' : LETTERS[n]}</i><span>${i === 2 ? `"${esc(q[4][o])}"` : esc(q[2 + i][o])}</span></button>`).join('')}</div>
          <p class="q-msg" role="status">${last ? `<b>לא מדויק.</b> ${esc(st.miss(q))}` : ''}</p></div></li>`;
      }).join('')}</ol>
      ${s.step === 4 ? `<div class="q-end"><p role="status">${finished
        ? `<b>סיימתם את התרגולון!</b> ${state.reduce((n, x) => n + x.clean, 0)} מתוך ${list.length * 4} צעדים נענו נכון בניסיון הראשון.`
        : '<b>כל הכבוד!</b> ארבעת הצעדים יחד הם תשובה מלאה.'}</p>
        <button type="button" class="q-next">${finished ? 'תרגול מההתחלה' : 'לשאלה הבאה'}</button></div>` : ''}`;
    if (focus) {
      const el = host.querySelector(focus);
      if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ block: 'nearest' }); }
    }
  }

  host.onclick = e => {
    const nav = e.target.closest('[data-q]'), opt = e.target.closest('[data-o]');
    if (nav) { at = +nav.dataset.q; return draw('.q-title'); }
    if (e.target.closest('.q-next')) {
      if (state.every(x => x.step === 4)) reset();
      else do at = (at + 1) % list.length; while (state[at].step === 4);
      return draw('.q-title');
    }
    if (!opt) return;
    const s = state[at], o = +opt.dataset.o;
    if (o) { s.wrong.push(o); return draw('.q-opts button:not([disabled])'); }
    if (!s.wrong.length) s.clean++;
    s.wrong = [];
    s.step++;
    draw(s.step === 4 ? '.q-next' : '.q-ask');
  };
  reset();
  draw();
};
