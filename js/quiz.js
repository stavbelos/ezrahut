/* שאלות אינטרקטיביות לתרגול: שאלת אירוע כמו בבחינת הבגרות, ואחריה ציון, הצגה, ציטוט והסבר.
   השאלות נמצאות ב-data/quiz.js, והגדרות המושגים ב-data/concepts.js */
window.mountQuiz = function (host, unitId) {
  const { esc } = window.Site;
  const LETTERS = ['א', 'ב', 'ג', 'ד'];
  const TOTAL = 4;
  const def = (name, i) => window.CONCEPTS[name][i];

  /* בכל רביעייה התשובה הנכונה היא הראשונה. הסדר מתערבב בתצוגה */
  const list = window.QUIZ[unitId].map(([marked, what, names, why, hint]) => {
    const grab = re => [...marked.matchAll(re)].map(m => m[1]);
    const name = names[0];
    return {
      event: marked.replace(/[«»‹›]/g, ''), what,
      steps: [
        { name: 'ציון', ask: `ציינו ${what}.`, opts: names, miss: () => hint },
        { name: 'הצגה', ask: `הציגו את המושג "${name}". איזו הצגה כוללת את כל הרכיבים?`,
          opts: [def(name, 0), def(name, 1), def(names[1], 0), def(names[2], 0)],
          miss: o => o === 1 ? 'ההצגה הזו אינה מלאה או אינה מדויקת. בבחינה צריך להציג את כל הרכיבים של המושג.' : `זו ההצגה של מושג אחר: ${names[o - 1]}.` },
        { name: 'ציטוט', ask: `צטטו מן הקטע משפט שמוכיח את התשובה "${name}".`,
          opts: [...grab(/«([^»]+)»/g), ...grab(/‹([^›]+)›/g)],
          miss: () => 'המשפט הזה מופיע בקטע, אבל אי אפשר לזהות בו רכיב מן ההגדרה.' },
        { name: 'הסבר', ask: 'הסבירו את התשובה על פי הקטע. איזה הסבר מחבר נכון בין הציטוט לבין ההגדרה?',
          opts: why,
          miss: o => ['', 'ההסבר הזה רק חוזר על מה שכתוב בקטע. חסרים בו רכיב מן ההגדרה, והקשר בינו לבין הציטוט.',
            'ההסבר הזה נשען על רכיב שאינו שייך להגדרה של המושג.',
            'ההסבר הזה אינו מתאר נכון את מה שנאמר בקטע. חזרו אל הציטוט.'][o] }
      ]
    };
  });
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let state, at;

  function reset() {
    at = 0;
    state = list.map(() => ({ step: 0, wrong: [], clean: 0, order: Array.from({ length: TOTAL }, () => shuffle([0, 1, 2, 3])) }));
  }

  function draw(focus) {
    const q = list[at], s = state[at], finished = state.every(x => x.step === TOTAL);
    const event = esc(q.event), quote = esc(q.steps[2].opts[0]);
    const show = (i, o) => i === 2 ? `"${esc(q.steps[i].opts[o])}"` : esc(q.steps[i].opts[o]);
    host.innerHTML = `
      <nav class="q-nav" aria-label="מעבר בין השאלות">${list.map((_, i) => `<button type="button" data-q="${i}"${i === at ? ' aria-current="step"' : ''}${state[i].step === TOTAL ? ' class="ok"' : ''} aria-label="שאלה ${i + 1}${state[i].step === TOTAL ? ', הושלמה' : ''}">${i + 1}</button>`).join('')}</nav>
      <h3 class="q-title" tabindex="-1">שאלה ${at + 1} מתוך ${list.length}</h3>
      <p class="q-event">${s.step > 2 ? event.replace(quote, `<mark>${quote}</mark>`) : event}</p>
      <p class="q-task">ציינו והציגו ${esc(q.what)}. הסבירו את תשובתכם על פי הקטע.</p>
      <ol class="q-steps">${q.steps.map((st, i) => {
        if (i < s.step) return `<li class="done"><b>${st.name}</b><p>${show(i, 0)}</p></li>`;
        if (i > s.step) return `<li class="wait"><b>${st.name}</b></li>`;
        return `<li class="now"><b>${st.name}</b><div><p class="q-ask" tabindex="-1">${esc(st.ask)}</p>
          <div class="q-opts">${s.order[i].map((o, n) => `<button type="button" data-o="${o}"${s.wrong.includes(o) ? ' class="no" disabled' : ''}><i aria-hidden="true">${s.wrong.includes(o) ? '×' : LETTERS[n]}</i><span>${show(i, o)}</span></button>`).join('')}</div>
          <p class="q-msg" role="status">${s.wrong.length ? `<b>לא מדויק.</b> ${esc(st.miss(s.wrong[s.wrong.length - 1]))}` : ''}</p></div></li>`;
      }).join('')}</ol>
      ${s.step === TOTAL ? `<div class="q-end"><p role="status">${finished
        ? `<b>סיימתם את כל השאלות!</b> ${state.reduce((n, x) => n + x.clean, 0)} מתוך ${list.length * TOTAL} צעדים נענו נכון בניסיון הראשון.`
        : '<b>כל הכבוד!</b> ארבעת הצעדים יחד הם תשובה מלאה, כמו בבחינה.'}</p>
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
      if (state.every(x => x.step === TOTAL)) reset();
      else do at = (at + 1) % list.length; while (state[at].step === TOTAL);
      return draw('.q-title');
    }
    if (!opt) return;
    const s = state[at], o = +opt.dataset.o;
    if (!s.wrong.length && window.trackStep) window.trackStep(unitId, at + 1, list[at].steps[s.step].name, !o);
    if (o) { s.wrong.push(o); return draw('.q-opts button:not([disabled])'); }
    if (!s.wrong.length) s.clean++;
    s.wrong = [];
    s.step++;
    draw(s.step === TOTAL ? '.q-next' : '.q-ask');
  };
  reset();
  draw();
};
