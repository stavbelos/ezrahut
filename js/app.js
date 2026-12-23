(function () {
  const { esc, render, DRAFT_KEY, store } = window.Site;
  const UNITS = window.UNITS, { THEME, ART, QUESTIONS } = window;
  /* צבעי היחידה ורקע מצויר מתוך האיור שלה */
  const colors = u => { const t = THEME[u.id]; const m = c => `color-mix(in srgb, ${c} 72%, #5a5f85)`; const b = c => `color-mix(in srgb, ${c} 21%, #fff)`; return `--b1:${b(t[0])};--b2:${b(t[1])};--b3:${b(t[2])};--c:${m(t[0])};--c2:${m(t[1])};--c3:${m(t[2])};--hi:color-mix(in srgb, ${t[3]} 68%, #fff)`; };
  const pattern = u => {
    const a = ART[u.id].replace(/^<svg[^>]*>|<\/svg>$/g, '');
    return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="380" height="330"><g transform="translate(14 18) rotate(-9 80 60)">${a}</g><g transform="translate(204 182) rotate(8 80 60)">${a}</g></svg>`)}")`;
  };
  /* רקע דף הבית: כל האייקונים של היחידות, בשורות מוזזות */
  const homePattern = () => {
    let g = '';
    UNITS.forEach((u, i) => {
      const a = ART[u.id].replace(/^<svg[^>]*>|<\/svg>$/g, '');
      const col = i % 5, row = Math.floor(i / 5);
      const x = col * 140 + (row % 2) * 70 + 8, y = row * 120 + 14, r = (i % 3 - 1) * 9;
      g += `<g transform="translate(${x} ${y}) scale(.62) rotate(${r} 80 60)">${a}</g>`;
    });
    return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="700" height="360">${g}</svg>`)}")`;
  };
  const preview = new URLSearchParams(location.search).has('preview');
  const published = window.MY_CONTENT || { text: {} };
  const content = preview ? store.get(DRAFT_KEY, published) : published;
  const text = content.text || {};
  const main = document.getElementById('main');
  let done = store.get('ezrahut-done', {});

  const bodyOf = (u, s) => text[u.id + '/' + s.id] != null ? text[u.id + '/' + s.id] : s.body;

  if (preview) document.getElementById('preview-bar').hidden = false;

  /* ---------- דף הבית: שידת המגירות ---------- */
  function home() {
    document.title = 'אזרחות לבגרות';
    const n = UNITS.filter(u => done[u.id]).length;
    main.innerHTML = `
      <section class="hero">
        <div>
          <h1>אזרחות לבגרות</h1>
          <p class="progress"><span class="bar"><span style="inline-size:${n / UNITS.length * 100}%"></span></span>${n ? `סיימתם ${n} מתוך ${UNITS.length} יחידות` : `${UNITS.length} יחידות מחכות לכם`}</p>
        </div>
      </section>
      <div class="parade" aria-hidden="true">${UNITS.map(u => `<span style="${colors(u)}">${ART[u.id]}</span>`).join('')}</div>
      <section class="chest" aria-label="יחידות הלימוד">
        ${UNITS.map((u, i) => `
          <a class="drawer" href="#/${u.id}" style="${colors(u)}">
            <span class="paper" aria-hidden="true"></span>
            <span class="front">
              <span class="plate">
                <span class="num">${i + 1}</span>
                <span class="name">${esc(u.title)}</span>
                ${done[u.id] ? '<span class="check">סיימתי</span>' : ''}
              </span>
              <span class="inside"><span class="art">${ART[u.id]}</span><span class="topics">${u.subs.map(s => esc(s.title)).join(' · ')}</span></span>
              <span class="handle" aria-hidden="true"></span>
            </span>
          </a>`).join('')}
      </section>`;
  }

  /* ---------- עמוד יחידה ---------- */
  /* חלק מקופל בתחתית היחידה: הכותרת היא כפתור, והתוכן נפתח בלחיצה */
  const fold = (id, title, note, body) => `<section id="s-${id}" data-sec="${id}" class="${id} folded"><details class="fold"><summary><h2 class="fold-t">${title} <small>${note}</small></h2><span class="fold-btn" aria-hidden="true"></span></summary><div class="fold-in">${body}</div></details></section>`;

  function practice(u) {
    if (!QUESTIONS[u.id].length) return '';
    return fold('practice', 'שאלות מבחינות הבגרות', QUESTIONS[u.id].length + ' שאלות', `
      <p>בחרו שאלה, והשאלון המקורי של משרד החינוך ייפתח בעמוד המתאים.</p>
      <div class="exams">${QUESTIONS[u.id].map(q => `<details data-exam="${q.href}"><summary><b>${esc(q.topic)}</b> <small>${q.when}</small></summary>
        <div class="exam-body"><p>חפשו את <strong>שאלה ${q.n}</strong> בעמוד ${q.page} של השאלון.${q.passage ? ` היא מתבססת על הקטע שבעמוד ${q.passage}.` : ''} <a href="${q.href}" target="_blank" rel="noopener">פתיחת השאלון בחלון חדש</a></p></div></details>`).join('')}</div>`);
  }

  /* השאלון נטען רק כשפותחים שאלה. בטלפונים שאינם מציגים PDF בתוך עמוד נשאר הקישור */
  main.addEventListener('toggle', e => {
    const d = e.target;
    if (!d.matches('[data-exam]') || !d.open) return;
    main.querySelectorAll('[data-exam][open]').forEach(x => { if (x !== d) x.open = false; });
    if (navigator.pdfViewerEnabled === false || d.querySelector('iframe')) return;
    const f = document.createElement('iframe');
    f.src = d.dataset.exam + '&navpanes=0&view=FitH'; f.title = 'שאלון הבגרות: ' + d.querySelector('summary').textContent;
    d.querySelector('.exam-body').append(f);
  }, true);

  /* ---------- המגירות שבצד: אפשרויות התשובה לכל סוג שאלה ---------- */
  function drawers(u) {
    const list = (window.DRAWERS || {})[u.id] || [];
    if (!list.length) return '';
    return `<button type="button" class="box-tab" aria-expanded="false" aria-controls="box"><span aria-hidden="true"></span>מגירון</button>
      <aside class="box" id="box" tabindex="-1" aria-labelledby="box-title">
        <div class="box-top"><h2 id="box-title">מגירון</h2><button type="button" class="box-close" aria-label="סגירת המגירון">×</button></div>
        <p>אפשרויות התשובה בשאלה על...</p>
        ${list.map(([name, ask, sub, items, kind]) => `<details class="dr${kind ? ' k-' + kind : ''}"><summary><span>${esc(name)}</span><small aria-label="${items.length} אפשרויות">${items.length}</small></summary>
          <div class="dr-in"><p>"${esc(ask)}"</p><ul>${items.map(x => { const [a, b] = x.split(' :: '); return `<li><b>${esc(a)}</b>${b ? ` <small>${esc(b)}</small>` : ''}</li>`; }).join('')}</ul><a href="#/${u.id}/${sub}" data-go="${sub}">להסבר המלא</a></div></details>`).join('')}
      </aside>`;
  }
  const openBox = on => {
    const box = main.querySelector('.box'), tab = main.querySelector('.box-tab');
    if (!box || box.classList.contains('open') === on) return;
    box.classList.toggle('open', on);
    tab.setAttribute('aria-expanded', on);
    (on ? box : tab).focus({ preventScroll: true });
  };
  main.addEventListener('click', e => {
    if (e.target.closest('.box-tab, .box-open')) return openBox(true);
    if (e.target.closest('.box-close')) return openBox(false);
    const go = e.target.closest('[data-go]'), sum = e.target.closest('.dr > summary');
    if (go) {
      const same = location.hash === go.getAttribute('href');
      openBox(false);
      if (same) { e.preventDefault(); goTo(go.dataset.go); }
    }
    /* מגירה אחת פתוחה בכל פעם */
    if (sum) main.querySelectorAll('.dr[open]').forEach(d => { if (d !== sum.parentNode) d.open = false; });
    if (!e.target.closest('.box')) openBox(false);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') openBox(false); });

  function unit(u, sub) {
    const i = UNITS.indexOf(u), prev = UNITS[i - 1], next = UNITS[i + 1];
    document.title = u.title + ' | אזרחות לבגרות';
    main.innerHTML = `
      <div class="unit" style="${colors(u)}">
        <header class="unit-head">
          <p class="crumb"><a href="#/">כל היחידות</a> / יחידה ${i + 1}</p>
          <h1>${esc(u.title)}</h1>
          <p>${esc(u.intro)}</p>
          <a class="print-btn" href="#/${u.id}/quiz">שאלות אינטרקטיביות</a>
          <button type="button" class="print-btn" data-print>הדפסת היחידה</button>
          ${(window.DRAWERS || {})[u.id] ? '<button type="button" class="print-btn box-open" aria-controls="box">פתיחת המגירון</button>' : ''}
          <span class="art">${ART[u.id]}</span>
        </header>
        <div class="cols">
          <nav class="toc" aria-label="נושאי היחידה">
            <h2>ביחידה הזו</h2>
            <ol>${u.subs.map(s => `<li><a href="#/${u.id}/${s.id}" data-sub="${s.id}">${esc(s.title)}</a></li>`).join('')}
            <li><a href="#/${u.id}/terms" data-sub="terms">מושגים לתרגול</a></li>
            <li><a href="#/${u.id}/quiz" data-sub="quiz">שאלות אינטרקטיביות לתרגול</a></li>
            ${QUESTIONS[u.id].length ? `<li><a href="#/${u.id}/practice" data-sub="practice">שאלות מבחינות הבגרות</a></li>` : ''}</ol>
          </nav>
          <article class="summary">
            ${u.subs.map((s, n) => `<section id="s-${s.id}" data-sec="${s.id}"><h2 tabindex="-1"><span class="n" aria-hidden="true">${n + 1}</span>${esc(s.title)}</h2>${render(bodyOf(u, s))}</section>`).join('')}
            ${fold('terms', 'מושגים לתרגול', u.terms.length + ' מושגים', `
              <p>נסו להגדיר את המושג בעל פה, ואז פתחו ובדקו.</p>
              <p class="terms-head"><button type="button" id="toggle-all">הצגת כל ההגדרות</button></p>
              ${u.terms.map(([t, d]) => `<details class="term"><summary>${esc(t)}</summary><p>${esc(d)}</p></details>`).join('')}`)}
            ${fold('quiz', 'שאלות אינטרקטיביות לתרגול', window.QUIZ[u.id].length + ' שאלות', `
              <p>שאלות אירוע במבנה של בחינת הבגרות. קראו את הקטע ובנו תשובה מלאה בארבעה צעדים: ציון, הצגה, ציטוט והסבר. בכל צעד רק תשובה אחת נכונה.</p>
              <div class="q-box"></div>`)}
            ${practice(u)}
            <div class="finish">
              <button type="button" id="done" aria-pressed="${!!done[u.id]}">${done[u.id] ? 'סיימתי את היחידה ✓' : 'סימון: סיימתי את היחידה'}</button>
              <button type="button" class="plain" data-print>הדפסת היחידה</button>
            </div>
            <nav class="pager" aria-label="מעבר בין יחידות">
              ${prev ? `<a href="#/${prev.id}"><small>היחידה הקודמת</small>${esc(prev.title)}</a>` : '<span></span>'}
              ${next ? `<a class="next" href="#/${next.id}"><small>היחידה הבאה</small>${esc(next.title)}</a>` : ''}
            </nav>
          </article>
          ${drawers(u)}
        </div>
      </div>`;

    if (window.mountQuiz) window.mountQuiz(main.querySelector('.q-box'), u.id);
    main.querySelector('#done').onclick = e => {
      done[u.id] = !done[u.id];
      store.set('ezrahut-done', done);
      e.currentTarget.setAttribute('aria-pressed', !!done[u.id]);
      e.currentTarget.textContent = done[u.id] ? 'סיימתי את היחידה ✓' : 'סימון: סיימתי את היחידה';
    };
    const all = main.querySelector('#toggle-all');
    all.onclick = () => {
      const ds = [...main.querySelectorAll('.term')], open = ds.some(d => !d.open);
      ds.forEach(d => d.open = open);
      all.textContent = open ? 'הסתרת כל ההגדרות' : 'הצגת כל ההגדרות';
    };
    if (sub) goTo(sub);
    markCurrent();
  }

  function goTo(sub) {
    const el = document.getElementById('s-' + sub);
    if (!el) return;
    const box = el.querySelector(':scope > .fold');
    if (box) box.open = true;
    el.scrollIntoView();
    (box ? box.querySelector('summary') : el.querySelector('h2') || el).focus({ preventScroll: true });
  }

  function markCurrent() {
    const secs = [...main.querySelectorAll('[data-sec]')];
    if (!secs.length) return;
    let cur = secs[0];
    const line = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 40;
    secs.forEach(s => { if (s.getBoundingClientRect().top < line) cur = s; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = secs[secs.length - 1];
    main.querySelectorAll('.toc a').forEach(a => {
      const on = a.dataset.sub === cur.dataset.sec;
      if (on && !a.hasAttribute('aria-current')) {
        a.setAttribute('aria-current', 'true');
        const list = a.closest('ol');
        if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: a.offsetLeft - list.clientWidth / 2 + a.offsetWidth / 2 });
      } else if (!on) a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', markCurrent, { passive: true });

  /* ---------- מילון מושגים ---------- */
  function glossary() {
    document.title = 'מילון מושגים | אזרחות לבגרות';
    main.innerHTML = `<div class="page"><h1>מילון מושגים</h1><p>כל המושגים מכל היחידות, לפי סדר הא"ב.</p><dl class="glossary">${
      UNITS.flatMap(u => u.terms.map(t => ({ t, u }))).sort((a, b) => a.t[0].localeCompare(b.t[0], 'he'))
        .map(({ t, u }) => `<div style="--c:${u.color}"><dt>${esc(t[0])}</dt><dd>${esc(t[1])} <a href="#/${u.id}">${esc(u.title)}</a></dd></div>`).join('')}</dl></div>`;
  }

  /* ---------- חיפוש ---------- */
  const norm = s => s.replace(/[\u0591-\u05C7*#>|!%=+~&^<]|::|\{[^}]*\}/g, '').replace(/[״“”]/g, '"').replace(/[׳’]/g, "'").replace(/[־–]/g, '-').toLowerCase();
  const index = UNITS.flatMap(u => [
    { title: u.title, where: 'יחידה', href: '#/' + u.id, hay: norm(u.title), raw: u.intro, w: 4 },
    ...u.terms.map(t => ({ title: t[0], where: 'מושג · ' + u.title, href: `#/${u.id}/terms`, hay: norm(t.join(' ')), raw: t[1], w: 2 })),
    ...u.subs.map(s => ({ title: s.title, where: u.title, href: `#/${u.id}/${s.id}`, hay: norm(s.title + ' ' + bodyOf(u, s).replace(/^\s*@\S+\s*$/gm, '')), raw: '', w: 3 }))
  ]);
  const form = document.getElementById('search'), input = form.querySelector('input'), results = document.getElementById('results');
  function search() {
    const q = norm(input.value.trim());
    if (q.length < 2) { results.hidden = true; return; }
    const words = q.split(/\s+/);
    const hits = index.filter(x => words.every(w => x.hay.includes(w)))
      .map(x => ({ x, s: x.w + (norm(x.title).includes(q) ? 10 : 0) })).sort((a, b) => b.s - a.s).slice(0, 8);
    results.innerHTML = hits.length
      ? hits.map(({ x }) => `<li><a href="${x.href}"><b>${esc(x.title)}</b><small>${esc(x.where)}</small></a></li>`).join('')
      : '<li class="none">לא נמצאו תוצאות. נסו מילה אחרת או קצרה יותר.</li>';
    results.hidden = false;
  }
  input.oninput = search;
  input.onfocus = search;
  form.onsubmit = e => { e.preventDefault(); const a = results.querySelector('a'); if (a && !results.hidden) a.click(); };
  form.onkeydown = e => { if (e.key === 'Escape') { results.hidden = true; input.focus(); } };
  results.onclick = e => { if (e.target.closest('a')) { results.hidden = true; input.value = ''; input.blur(); } };
  document.addEventListener('click', e => { if (!form.contains(e.target)) results.hidden = true; });

  /* ---------- הדפסה ---------- */
  let opened = [];
  addEventListener('beforeprint', () => { opened = [...document.querySelectorAll('.terms details:not([open]), .dr:not([open])')]; opened.forEach(d => d.open = true); });
  addEventListener('afterprint', () => { opened.forEach(d => d.open = false); opened = []; });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-print]')) window.print();
  });

  /* ---------- מגילת העצמאות ---------- */
  main.addEventListener('click', e => {
    const fig = e.target.closest('.fig'), filter = e.target.closest('[data-kind]'), part = e.target.closest('[data-part]');
    if (!fig || !(filter || part)) return;
    const parts = [...fig.querySelectorAll('[data-part]')], k = filter ? filter.dataset.kind : null;
    parts.forEach(p => {
      const on = filter ? p.dataset.k === k : p.dataset.part === part.dataset.part;
      p.classList.toggle('on', on && k !== '');
    });
    fig.querySelector('.megila').classList.toggle('picking', k !== '');
    fig.querySelector('.megila').classList.toggle('filtering', !!k || !!(part && part.tagName === 'BUTTON'));
    fig.querySelectorAll('[data-kind]').forEach(b => b.setAttribute('aria-pressed', String(filter ? b === filter : false)));
    if (part && part.tagName === 'BUTTON') {
      const t = fig.querySelector(`section[data-part="${part.dataset.part}"]`);
      if (innerWidth <= 620) t.scrollIntoView({ block: 'center' });
      t.focus({ preventScroll: true });
    }
  });

  /* גובה הכותרת העליונה משתנה בין מסכים */
  const bar = document.querySelector('.top');
  const measure = () => document.documentElement.style.setProperty('--top', bar.offsetHeight + 'px');
  new ResizeObserver(measure).observe(bar); measure();

  /* ---------- סרגל היחידות: מעבר מכל עמוד לכל עמוד ---------- */
  const SHORT = { background: 'הרקע להקמה', declaration: 'המגילה', 'jewish-state': 'מאפיינים יהודיים', visions: 'עמדות', diaspora: 'תפוצות', nationalism: 'לאומיות', minorities: 'מיעוטים', rights: 'זכויות', principles: 'עקרונות', economy: 'גישות', globalization: 'גלובליזציה', constitution: 'יסודות', knesset: 'הכנסת', government: 'הממשלה', judiciary: 'הרשות השופטת', boundaries: 'גבולות' };
  const nav = document.getElementById('units-nav'), menuBtn = document.querySelector('.menu-btn');
  nav.innerHTML = '<a href="#/" data-unit="">דף הבית</a>' + UNITS.map(u => `<a href="#/${u.id}" data-unit="${u.id}" title="${esc(u.title)}" style="${colors(u)}">${esc(SHORT[u.id] || u.title)}</a>`).join('');
  const openMenu = on => { nav.classList.toggle('open', on); menuBtn.setAttribute('aria-expanded', on); };
  menuBtn.onclick = () => openMenu(!nav.classList.contains('open'));
  document.addEventListener('click', e => { if (!e.target.closest('.menu-btn') && (!e.target.closest('#units-nav') || e.target.closest('#units-nav a'))) openMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { openMenu(false); menuBtn.focus(); } });
  const markUnit = id => nav.querySelectorAll('a').forEach(a => a.dataset.unit === id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));

  /* ---------- ניווט ---------- */
  let current = null;
  const homeBg = homePattern();
  function route() {
    const [id, sub] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    const u = UNITS.find(x => x.id === id);
    markUnit(u ? u.id : id || '');
    if (u && current === u.id) { if (sub) goTo(sub); else scrollTo(0, 0); return; }
    current = u ? u.id : null;
    document.body.style.setProperty('--page', u ? `color-mix(in srgb, ${THEME[u.id][3]} 32%, #fff)` : '');
    document.body.style.setProperty('--pattern', u ? pattern(u) : id ? 'none' : homeBg);
    document.body.classList.toggle('home', !u && !id);
    scrollTo(0, 0);
    if (u) unit(u, sub); else if (id === 'glossary') glossary(); else home();
  }
  addEventListener('hashchange', route);
  document.querySelector('.skip').onclick = e => { e.preventDefault(); main.focus(); };
  route();
  /* בכניסה ישירה לנושא: הגופנים נטענים אחרי הגלילה ומזיזים את העמוד, ולכן גוללים שוב */
  const direct = location.hash;
  if (direct.split('/')[2]) document.fonts.ready.then(() => setTimeout(() => { if (location.hash === direct) goTo(direct.split('/')[2]); }, 60));
})();
