/* איורים, מפות, צבעים והמגילה האינטראקטיבית. בתוך סיכום כותבים @שם-האיור בשורה נפרדת. */
(function () {
  /* ---------- צבעי היחידות: שלושה צבעים כהים לכותרות וצבע בהיר לקישוט ---------- */
  window.THEME = {
    background:     ['#b93d0c', '#0b6b80', '#7a2fb5', '#ffc27a'],
    declaration:    ['#1d4ed8', '#a35405', '#8a2be2', '#ffd76e'],
    'jewish-state': ['#0369a1', '#5b3fa8', '#0f766e', '#9fdcff'],
    visions:        ['#8226c9', '#c01f64', '#1f5fc4', '#f5b8ff'],
    diaspora:       ['#0c6f88', '#b0440f', '#5a3fc0', '#8fe8f0'],
    nationalism:    ['#a8480a', '#166b4a', '#2b50b8', '#ffd08a'],
    minorities:     ['#17753b', '#9a4d06', '#8a3290', '#b4f0a8'],
    rights:         ['#bd1a5f', '#6330c0', '#0b6b80', '#ffb3d1'],
    principles:     ['#0f6f67', '#2b50b8', '#b1390f', '#8ff0dc'],
    economy:        ['#8f5600', '#17753b', '#1d4ed8', '#ffe27a'],
    constitution:   ['#6730cf', '#a8326f', '#0b6b80', '#d8c2ff'],
    knesset:        ['#047050', '#1f5fc4', '#a35405', '#9cf0cb'],
    government:     ['#bb1740', '#5a3fc0', '#0f6f67', '#ffbcc6'],
    judiciary:      ['#3b36b0', '#8f5600', '#b01e5a', '#bcc5ff'],
    boundaries:     ['#b51d1d', '#33427a', '#8f5600', '#ffc0b0']
  };

  /* ---------- איור לכל יחידה ---------- */
  const art = (body) => `<svg viewBox="0 0 160 120" aria-hidden="true">${body}</svg>`;
  const man = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-17" r="8" fill="#ffe0c2"/><path d="M-13 14V6a13 13 0 0 1 26 0v8z" fill="${c}"/></g>`;
  window.ART = {
    background: art(`<rect x="22" y="34" width="84" height="58" rx="6" fill="#fff6e4"/><path d="M22 38l42 32 42-32" fill="none" stroke="#e0a35c" stroke-width="4"/><circle cx="64" cy="70" r="10" fill="#d93a3a"/><path d="M60 70l3 3 6-6" stroke="#fff" stroke-width="2.5" fill="none"/><g transform="translate(112 18)"><path d="M14 0a16 16 0 0 1 16 16c0 12-16 28-16 28S-2 28-2 16A16 16 0 0 1 14 0z" fill="#ffd166"/><circle cx="14" cy="16" r="6" fill="#7a2fb5"/></g><path d="M112 98q14-14 34-10" stroke="#9fe0c0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M122 92l-2-12M132 88l2-12" stroke="#9fe0c0" stroke-width="5" stroke-linecap="round"/>`),
    declaration: art(`<rect x="40" y="16" width="72" height="88" fill="#fff0c9"/><rect x="32" y="10" width="88" height="13" rx="6.5" fill="#d99b3d"/><rect x="32" y="97" width="88" height="13" rx="6.5" fill="#d99b3d"/><path d="M52 36h50M52 46h50M60 56h42M52 66h50M70 76h32" stroke="#6b5a8e" stroke-width="3.5" stroke-linecap="round"/><circle cx="56" cy="84" r="8" fill="#d93a3a"/><path d="M146 16c-18 8-28 26-32 52 12-12 30-24 32-52z" fill="#9fdcff"/><path d="M112 76l14-30" stroke="#fff" stroke-width="3"/>`),
    'jewish-state': art(`<g fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round"><path d="M80 30v66M66 34a14 22 0 0 0 28 0M50 34a30 38 0 0 0 60 0M34 34a46 54 0 0 0 92 0"/><path d="M62 100h36" stroke-width="9"/></g><g fill="#ff9d4d"><path d="M80 10q7 9 0 15q-7-6 0-15zM66 14q7 9 0 15q-7-6 0-15zM94 14q7 9 0 15q-7-6 0-15zM50 14q7 9 0 15q-7-6 0-15zM110 14q7 9 0 15q-7-6 0-15zM34 14q7 9 0 15q-7-6 0-15zM126 14q7 9 0 15q-7-6 0-15z"/></g>`),
    visions: art(`<path d="M14 98h132" stroke="#fff" stroke-width="6" stroke-linecap="round"/><g><circle cx="22" cy="98" r="8" fill="#ffd166"/><circle cx="51" cy="98" r="8" fill="#ff9db0"/><circle cx="80" cy="98" r="8" fill="#9fdcff"/><circle cx="109" cy="98" r="8" fill="#9cf0cb"/><circle cx="138" cy="98" r="8" fill="#d8c2ff"/></g><path d="M16 22h46a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H36L24 68V56h-8a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8z" fill="#ffd166"/><path d="M98 12h46a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-6v12l-14-12H98a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8z" fill="#fff"/><path d="M22 36h34M22 45h22" stroke="#7a4b00" stroke-width="4" stroke-linecap="round"/><path d="M104 26h34M104 36h22" stroke="#8226c9" stroke-width="4" stroke-linecap="round"/>`),
    diaspora: art(`<circle cx="70" cy="62" r="42" fill="#9fdcff"/><path d="M46 32c14-8 26 2 22 12s-18 6-20 16-14 4-18-4 4-18 16-24zM78 58c12-8 28-2 30 8s-12 28-22 26-4-12-10-18 -6-12 2-16z" fill="#8fdc9a"/><path d="M34 88C54 108 120 92 132 40" fill="none" stroke="#ffd166" stroke-width="4" stroke-dasharray="7 7"/><path d="M118 34l30-18-10 34-8-11z" fill="#fff"/><path d="M70 72c-12-9-15-14-15-20a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 6-3 11-15 20z" fill="#e8365d"/>`),
    nationalism: art(`<path d="M36 12v92" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M38 16c22-12 34 10 58 0v36c-24 10-36-12-58 0z" fill="#ffd166"/><path d="M38 28c22-12 34 10 58 0v12c-24 10-36-12-58 0z" fill="#fff"/>${man(62, 92, '#9cf0cb')}${man(90, 92, '#9fdcff')}${man(118, 92, '#ffb3d1')}${man(140, 92, '#d8c2ff', .85)}`),
    minorities: art(`<circle cx="80" cy="60" r="50" fill="#ffffff2e"/>${man(44, 66, '#ffd166', 1.15)}${man(80, 46, '#9fdcff', 1.15)}${man(116, 66, '#ffb3d1', 1.15)}${man(80, 96, '#d8c2ff', 1.15)}<path d="M56 76l12 10M104 76l-12 10M58 52l8-5M102 52l-8-5" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`),
    rights: art(`<path d="M80 8l44 14v34c0 28-20 46-44 56-24-10-44-28-44-56V22z" fill="#fff"/><path d="M80 18l34 11v28c0 21-15 35-34 44z" fill="#ffe0ec"/><path d="M80 86C58 70 52 60 52 50a14 14 0 0 1 28-5 14 14 0 0 1 28 5c0 10-6 20-28 36z" fill="#e8365d"/><path d="M18 34l8 4M14 56h9M142 34l-8 4M146 56h-9" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/>`),
    principles: art(`<path d="M28 56h104v48a6 6 0 0 1-6 6H34a6 6 0 0 1-6-6z" fill="#fff"/><path d="M20 46h120v14H20z" fill="#bdf5e8"/><path d="M54 50h52v6H54z" fill="#0f6f67"/><path d="M60 10h40v42H60z" fill="#ffd166"/><path d="M69 30l8 8 15-17" fill="none" stroke="#0f6f67" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M62 86l12 11 24-24" fill="none" stroke="#e8365d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`),
    economy: art(`<path d="M80 26v72M30 38l100-14" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M56 104h48" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M10 76a21 13 0 0 0 42 0z" fill="#9cf0cb"/><path d="M31 38L12 76M31 38l19 38M129 24l-19 38M129 24l19 38" stroke="#fff" stroke-width="2.5"/><path d="M108 62a21 13 0 0 0 42 0z" fill="#9fdcff"/><g fill="#ffd166" stroke="#b97700" stroke-width="2"><ellipse cx="129" cy="60" rx="13" ry="5"/><ellipse cx="129" cy="53" rx="13" ry="5"/><ellipse cx="129" cy="46" rx="13" ry="5"/></g><path d="M31 74c-9-7-12-10-12-15a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 5-3 8-12 15z" fill="#e8365d"/>`),
    constitution: art(`<g stroke="#5a27b8" stroke-width="2"><rect x="26" y="82" width="48" height="22" rx="3" fill="#ffd166"/><rect x="78" y="82" width="48" height="22" rx="3" fill="#9cf0cb"/><rect x="40" y="58" width="48" height="22" rx="3" fill="#ffb3d1"/><rect x="92" y="58" width="34" height="22" rx="3" fill="#9fdcff"/></g><rect x="52" y="34" width="48" height="22" rx="3" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/><g transform="translate(106 8) rotate(12)"><rect width="36" height="44" rx="3" fill="#fff"/><path d="M8 12h20M8 20h20M8 28h13" stroke="#6730cf" stroke-width="3" stroke-linecap="round"/></g>`),
    knesset: art(`<rect x="14" y="36" width="132" height="13" rx="2" fill="#fff"/><g fill="#d6fbea"><rect x="22" y="49" width="9" height="44"/><rect x="40" y="49" width="9" height="44"/><rect x="58" y="49" width="9" height="44"/><rect x="76" y="49" width="9" height="44"/><rect x="94" y="49" width="9" height="44"/><rect x="112" y="49" width="9" height="44"/><rect x="130" y="49" width="9" height="44"/></g><path d="M8 93h144v13H8z" fill="#ffd166"/><path d="M80 36V8" stroke="#fff" stroke-width="4"/><path d="M82 9h28v18H82z" fill="#fff"/><path d="M82 12h28M82 24h28" stroke="#2c6bdc" stroke-width="2.5"/><circle cx="96" cy="18" r="3" fill="none" stroke="#2c6bdc" stroke-width="1.6"/>`),
    government: art(`<ellipse cx="80" cy="78" rx="52" ry="20" fill="#ffd9a8"/><ellipse cx="80" cy="74" rx="52" ry="20" fill="#fff"/>${man(80, 42, '#ffd166', 1.15)}${man(42, 50, '#9fdcff')}${man(118, 50, '#9cf0cb')}<g fill="#d8c2ff"><path d="M26 106a14 14 0 0 1 28 0v6H26z"/><path d="M66 112a14 14 0 0 1 28 0v2H66z"/><path d="M106 106a14 14 0 0 1 28 0v6h-28z"/></g><g fill="#ffe0c2"><circle cx="40" cy="86" r="8"/><circle cx="80" cy="91" r="8"/><circle cx="120" cy="86" r="8"/></g><path d="M62 72h14v8H62zM86 72h14v8H86z" fill="#ffbcc6"/>`),
    judiciary: art(`<path d="M80 14v82M34 30h92" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="16" r="7" fill="#fff"/><path d="M34 30L18 68h32zM126 30l-16 38h32z" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M14 68a20 13 0 0 0 40 0zM106 68a20 13 0 0 0 40 0z" fill="#bcc5ff"/><path d="M54 100h52v10H54z" fill="#ffd166"/>`),
    boundaries: art(`<path d="M80 8l44 14v34c0 28-20 46-44 56-24-10-44-28-44-56V22z" fill="#ffd166"/><path d="M80 19l34 11v26c0 22-15 36-34 45-19-9-34-23-34-45V30z" fill="#fff"/><rect x="62" y="54" width="36" height="28" rx="5" fill="#b51d1d"/><path d="M69 54v-8a11 11 0 0 1 22 0v8" fill="none" stroke="#b51d1d" stroke-width="6"/><circle cx="80" cy="66" r="4" fill="#fff"/><path d="M78 66h4v9h-4z" fill="#fff"/>`)
  };

  /* ---------- עזרים ---------- */
  const fig = (title, inner, note, cls = '') => `<figure class="fig ${cls}"><figcaption>${title}</figcaption>${inner}${note ? `<p class="note">${note}</p>` : ''}</figure>`;
  const F = window.FIGURES = {};

  /* ---------- מפות החלוקה ושביתת הנשק ---------- */
  function map(after) {
    const P = window.MAP_PATHS, jew = '#5aa9f0', arab = '#f4a64a', intl = '#c07be8', jordan = '#f4a64a', egypt = '#e7cf6b';
    const shape = (id, fill) => `<path d="${P['p' + id]}" fill="${fill}"/>`;
    const land = after
      ? [8, 12, 18, 10, 14, 20, 30, 26].map(i => shape(i, jew)).join('') + shape(22, jordan) + shape(24, jordan) + shape(28, egypt)
      : [8, 12, 18].map(i => shape(i, jew)).join('') + [10, 14, 20, 22, 28, 30].map(i => shape(i, arab)).join('') + [24, 26].map(i => shape(i, intl)).join('');
    const town = (x, y, n, left) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#1a2150"/><text x="${x + (left ? -9 : 9)}" y="${y + 6}" text-anchor="${left ? 'start' : 'end'}">${n}</text>`;
    return `<svg viewBox="-62 0 440 1029" role="img" aria-label="${after ? 'מפת קווי שביתת הנשק 1949' : 'מפת תוכנית החלוקה 1947'}"><g transform="matrix(0.134,0,0,-0.134,-17,1042)" stroke="#1a2150" stroke-width="12">${land}<path d="${P.p32}" fill="#d9f2ff" stroke="#3a9fc4"/></g>
      <g class="towns">${town(189, 134, 'חיפה', 1)}${town(142, 329, 'תל אביב', 1)}${town(246, 411, 'ירושלים')}${town(70, 486, 'עזה', 1)}${town(146, 549, 'באר שבע')}${town(181, 1004, 'אילת', 1)}</g></svg>`;
  }
  const key = (c, t) => `<li><span style="background:${c}"></span>${t}</li>`;
  F.maps = () => fig('מה תוכנן ומה קרה: 1947 לעומת 1949', `
    <div class="maps">
      <div><h4>תוכנית החלוקה, נובמבר 1947</h4>${map(false)}<ul class="key">${key('#5aa9f0', 'המדינה היהודית, כ-55% מהשטח')}${key('#f4a64a', 'המדינה הערבית')}${key('#c07be8', 'ירושלים ובית לחם: שלטון בינלאומי')}</ul></div>
      <div><h4>קווי שביתת הנשק, 1949</h4>${map(true)}<ul class="key">${key('#5aa9f0', 'מדינת ישראל, כ-78% מהשטח')}${key('#f4a64a', 'יהודה ושומרון ומזרח ירושלים: ירדן')}${key('#e7cf6b', 'רצועת עזה: מצרים')}</ul></div>
    </div>`, 'המפות סכמטיות. הקווים הדקים בתוך השטח במפה של 1949 הם גבולות תוכנית החלוקה, לשם השוואה. צורות השטחים: AnonMoos, ויקישיתוף, נחלת הכלל. הצבעים והכיתובים נוספו כאן.');

  F.vote = () => {
    const cols = (n, c) => `<span style="flex:${n};background:${c}">${n}</span>`;
    return fig('ההצבעה בעצרת האו"ם, 29 בנובמבר 1947', `<div class="vote" role="img" aria-label="33 בעד, 13 נגד, 10 נמנעו">${cols(33, '#17753b')}${cols(13, '#b51d1d')}${cols(10, '#66708f')}</div>
    <div class="cards">
      <div class="card"><h4>33 בעד</h4><p>ובהן ארצות הברית, ברית המועצות וצרפת. ברית המועצות וארצות הברית הצביעו יחד אף שכבר החלה ביניהן המלחמה הקרה.</p></div>
      <div class="card"><h4>13 נגד</h4><p>מדינות ערב, מדינות מוסלמיות נוספות, ולצידן הודו, יוון וקובה.</p></div>
      <div class="card"><h4>10 נמנעו</h4><p>ובהן בריטניה, בעלת המנדט. נציג סיאם (תאילנד) נעדר מההצבעה.</p></div>
    </div>`, 'להחלטה נדרש רוב של שני שלישים מהמצביעים בעד או נגד: 33 מתוך 46, כ-72%.');
  };

  /* ---------- המגילה ---------- */
  const KIND = {
    hist: ['הצדקה היסטורית', '#b4530a'], intl: ['הצדקה בינלאומית', '#1d4ed8'], nat: ['הצדקה טבעית', '#15803d'],
    decl: ['ההכרזה והמוסדות', '#be123c'], vision: ['אופי המדינה', '#7e22ce'], appeal: ['הפניות', '#0e7490'], sign: ['חתימות', '#57534e']
  };
  const J = s => `<mark class="j">${s}</mark>`, D = s => `<mark class="d">${s}</mark>`;
  /* kind, תחילת האזור וסופו בתמונה (בפיקסלים מתוך 1795), כותרת, נוסח */
  const M = [
    ['hist', 98, 392, 'הקשר של העם לארצו', ['בארץ-ישראל קם העם היהודי, בה עוצבה דמותו הרוחנית, הדתית והמדינית, בה חי חיי קוממיות ממלכתית, בה יצר נכסי תרבות לאומיים וכלל-אנושיים והוריש לעולם כולו את ספר הספרים הנצחי.', 'לאחר שהוגלה העם מארצו בכוח הזרוע שמר לה אמונים בכל ארצות פזוריו, ולא חדל מתפילה ומתקווה לשוב לארצו ולחדש בתוכה את חירותו המדינית.', 'מתוך קשר היסטורי ומסורתי זה חתרו היהודים בכל דור לשוב ולהיאחז במולדתם העתיקה; ובדורות האחרונים שבו לארצם בהמונים, וחלוצים, מעפילים ומגינים הפריחו נשמות, החיו שפתם העברית, בנו כפרים וערים, והקימו יישוב גדל והולך השליט על משקו ותרבותו, שוחר שלום ומגן על עצמו, מביא ברכת הקידמה לכל תושבי הארץ ונושא נפשו לעצמאות ממלכתית.', 'בשנת תרנ"ז (1897) נתכנס הקונגרס הציוני לקול קריאתו של הוגה חזון המדינה היהודית תיאודור הרצל והכריז על זכות העם היהודי לתקומה לאומית בארצו.']],
    ['intl', 396, 444, 'בלפור והמנדט', ['זכות זו הוכרה בהצהרת בלפור מיום ב\' בנובמבר 1917 ואושרה במנדט מטעם חבר הלאומים, אשר נתן במיוחד תוקף בינלאומי לקשר ההיסטורי שבין העם היהודי לבין ארץ-ישראל ולזכות העם היהודי להקים מחדש את ביתו הלאומי.']],
    ['hist', 447, 652, 'השואה, העלייה והמלחמה בנאצים', ['השואה שנתחוללה על עם ישראל בזמן האחרון, בה הוכרעו לטבח מיליונים יהודים באירופה, הוכיחה מחדש בעליל את ההכרח בפתרון בעיית העם היהודי מחוסר המולדת והעצמאות על-ידי חידוש המדינה היהודית בארץ-ישראל, אשר תפתח לרווחה את שערי המולדת לכל יהודי ותעניק לעם היהודי מעמד של אומה שוות-זכויות בתוך משפחת העמים.', 'שארית הפליטה שניצלה מהטבח הנאצי האיום באירופה ויהודי ארצות אחרות לא חדלו להעפיל לארץ-ישראל, על אף כל קושי, מניעה וסכנה, ולא פסקו לתבוע את זכותם לחיי כבוד, חירות ועמל-ישרים במולדת עמם.', 'במלחמת העולם השנייה תרם היישוב העברי בארץ את מלוא-חלקו למאבק האומות השוחרות חירות ושלום נגד כוחות הרשע הנאצי, ובדם חייליו ובמאמצו המלחמתי קנה לו את הזכות להימנות עם העמים מייסדי ברית האומות המאוחדות.']],
    ['intl', 656, 738, 'החלטת האו"ם', ['ב-29 בנובמבר 1947 קיבלה עצרת האומות המאוחדות החלטה המחייבת הקמת מדינה יהודית בארץ-ישראל; העצרת תבעה מאת תושבי ארץ-ישראל לאחוז בעצמם בכל הצעדים הנדרשים מצדם הם לביצוע ההחלטה. הכרה זו של האומות המאוחדות בזכות העם היהודי להקים את מדינתו אינה ניתנת להפקעה.']],
    ['nat', 741, 773, 'ככל עם ועם', ['זוהי זכותו הטבעית של העם היהודי להיות ככל עם ועם עומד ברשות עצמו במדינתו הריבונית.']],
    ['decl', 776, 975, 'הכרזה על המדינה ועל מוסדותיה', [`לפיכך נתכנסנו, אנו חברי מועצת העם, נציגי היישוב העברי והתנועה הציונית, ביום סיום המנדט הבריטי על ארץ-ישראל, ובתוקף זכותנו הטבעית וההיסטורית ועל יסוד החלטת עצרת האומות המאוחדות אנו מכריזים בזאת על ${J('הקמת מדינה יהודית בארץ ישראל, היא מדינת ישראל')}.`, `אנו קובעים שהחל מרגע סיום המנדט, הלילה, אור ליום שבת ו' אייר תש"ח, 15 במאי 1948, ועד להקמת ${D('השלטונות הנבחרים והסדירים של המדינה בהתאם לחוקה')} שתיקבע על-ידי ${D('האסיפה המכוננת הנבחרת')} לא יאוחר מ-1 באוקטובר 1948 – תפעל מועצת העם כמועצת מדינה זמנית, ומוסד הביצוע שלה, מנהלת-העם, יהווה את הממשלה הזמנית של המדינה היהודית, אשר ${J('תיקרא בשם ישראל')}.`]],
    ['vision', 978, 1150, 'איזו מדינה נהיה', [`מדינת ישראל תהא ${J('פתוחה לעלייה יהודית ולקיבוץ גלויות')}; תשקוד על ${D('פיתוח הארץ לטובת כל תושביה')}; תהא מושתתה על יסודות החירות, הצדק והשלום ${J('לאור חזונם של נביאי ישראל')}; תקיים ${D('שוויון זכויות חברתי ומדיני גמור לכל אזרחיה בלי הבדל דת, גזע ומין')}; תבטיח ${D('חופש דת, מצפון, לשון, חינוך ותרבות')}; ${D('תשמור על המקומות הקדושים של כל הדתות')}; ותהיה ${D('נאמנה לעקרונותיה של מגילת האומות המאוחדות')}.`, 'מדינת ישראל תהא מוכנה לשתף פעולה עם המוסדות והנציגים של האומות המאוחדות בהגשמת החלטת העצרת מיום 29 בנובמבר 1947 ותפעל להקמת האחדות הכלכלית של ארץ-ישראל בשלמותה.']],
    ['appeal', 1153, 1190, 'פנייה 1: אל האו"ם', ['אנו קוראים לאומות המאוחדות לתת יד לעם היהודי בבניין מדינתו ולקבל את מדינת ישראל לתוך משפחת העמים.']],
    ['appeal', 1194, 1257, 'פנייה 2: אל הערבים תושבי ישראל', [`אנו קוראים – גם בתוך התקפת-הדמים הנערכת עלינו זה חודשים – לבני העם הערבי תושבי מדינת ישראל לשמור על השלום וליטול חלקם בבניין המדינה על יסוד ${D('אזרחות מלאה ושווה ועל יסוד נציגות מתאימה בכל מוסדותיה')}, הזמניים והקבועים.`]],
    ['appeal', 1261, 1332, 'פנייה 3: אל המדינות השכנות', ['אנו מושיטים יד שלום ושכנות טובה לכל המדינות השכנות ועמיהן, וקוראים להם לשיתוף פעולה ועזרה הדדית עם העם העברי העצמאי בארצו. מדינת ישראל מוכנה לתרום חלקה במאמץ משותף לקדמת המזרח התיכון כולו.']],
    ['appeal', 1336, 1390, 'פנייה 4: אל העם היהודי בתפוצות', [`אנו קוראים אל העם היהודי בכל התפוצות ${J('להתלכד סביב היישוב בעלייה ובבניין')} ולעמוד לימינו במערכה הגדולה על הגשמת שאיפת הדורות לגאולת ישראל.`]],
    ['sign', 1394, 1735, 'החתימות', ['מתוך ביטחון בצור ישראל הננו חותמים בחתימת ידינו לעדות על הכרזה זו, במושב מועצת המדינה הזמנית, על אדמת המולדת, בעיר תל-אביב, היום הזה, ערב שבת, ה\' אייר תש"ח, 14 במאי 1948.']]
  ];
  F.megila = () => {
    const pct = n => (n / 1795 * 100).toFixed(2) + '%';
    return fig('המגילה עצמה: מה כתוב איפה?', `
      <p class="howto">לחצו על צבע כדי להדגיש את כל הקטעים מאותו סוג, או על אזור במגילה כדי לקרוא רק אותו. "הכול" מחזיר את המגילה המלאה.</p>
      <div class="legend" role="group" aria-label="סינון חלקי המגילה"><button type="button" data-kind="" aria-pressed="true">הכול</button>${Object.entries(KIND).map(([k, v]) => `<button type="button" data-kind="${k}" aria-pressed="false" style="--k:${v[1]}">${v[0]}</button>`).join('')}</div>
      <div class="megila">
        <div class="scroll-photo"><img src="assets/img/megila.jpg" width="469" height="1795" loading="lazy" alt="צילום של מגילת העצמאות על קלף, עם החתימות בתחתיתה">
          ${M.map((m, i) => `<button type="button" data-part="${i}" data-k="${m[0]}" style="--k:${KIND[m[0]][1]};inset-block-start:${pct(m[1])};block-size:${pct(m[2] - m[1])}" aria-label="${m[3].replace(/"/g, '&quot;')}"><span>${i + 1}</span></button>`).join('')}
        </div>
        <div class="scroll-text">${M.map((m, i) => `<section data-part="${i}" data-k="${m[0]}" tabindex="-1" style="--k:${KIND[m[0]][1]}"><h4><span class="pn">${i + 1}</span>${m[3]} <small>${KIND[m[0]][0]}</small></h4>${m[4].map(p => `<p>${p}</p>`).join('')}</section>`).join('')}</div>
      </div>
      <p class="marks"><mark class="j">סימון כחול</mark> ביטוי לאופי היהודי של המדינה. <mark class="d">סימון ירוק</mark> ביטוי לאופי הדמוקרטי.</p>`,
      'הצילום: ויקישיתוף, נחלת הכלל. הנוסח: הכרזה על הקמת מדינת ישראל, 1948.', 'wide');
  };

  /* ---------- סמלי המדינה ---------- */
  const symbol = (title, media, rows, cls) => fig(title, `<div class="sym ${cls || ''}"><div class="sym-pic">${media}</div><dl>${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl></div>`);
  F.flag = () => symbol('דגל ישראל', '<img src="assets/img/flag.svg" width="1100" height="800" alt="דגל ישראל: מגן דוד כחול בין שני פסים כחולים על רקע לבן">', [
    ['מגן דוד', 'סמל יהודי מוכר מזה מאות שנים, ששימש גם את התנועה הציונית. ביטוי ללאום ולדת.'],
    ['שני הפסים', 'מזכירים את הטלית, שבה מתעטפים בתפילה. ביטוי לדת ולמסורת.'],
    ['תכלת ולבן', 'צבעי הטלית והציצית. בתורה מופיע פתיל התכלת שבציצית. הלבן מזכיר גם את בגדי הלבן שלבש הכהן הגדול בבית המקדש ביום הכיפורים.'],
    ['ההיסטוריה', 'זה היה דגל התנועה הציונית עוד לפני קום המדינה. הוא מזכיר שהמדינה היא הגשמת הרעיון הציוני.']
  ]);
  F.emblem = () => symbol('סמל המדינה', '<img src="assets/img/emblem.svg" width="863" height="1071" alt="סמל המדינה: מנורה, שני ענפי זית והכיתוב ישראל מתחתיה">', [
    ['המנורה', 'מנורת שבעת הקנים שעמדה בבית המקדש. צורתה לקוחה מהתבליט בשער טיטוס ברומא, שמתאר את לקיחתה בשבי. חזרתה לסמל מביעה חזרה של העם לארצו ולעצמאותו.'],
    ['שני ענפי הזית', 'הזית הוא סמל של שלום. הדימוי של מנורה בין שני עצי זית לקוח מחזון הנביא זכריה.'],
    ['המילה "ישראל"', 'שם המדינה כתוב בעברית מתחת למנורה. ישראל הוא שמו השני של יעקב אבינו, אביהם של שנים-עשר השבטים שמהם הורכב העם. מכאן השם "עם ישראל", ולכן השם מחבר בין המדינה לעם היהודי ולתולדותיו.']
  ], 'tall');
  /* תמונה של מילות ההמנון: שמים את הקובץ בתיקייה assets/img וכותבים כאן את שמו, למשל 'hatikva.jpg'.
     כל עוד השם ריק, מוצג כרטיס עם פרטי השיר. */
  const HATIKVA_IMG = '';
  F.anthem = () => symbol('ההמנון: "התקווה"', HATIKVA_IMG
    ? `<img src="assets/img/${HATIKVA_IMG}" alt="מילות ההמנון התקווה" loading="lazy">`
    : `<div class="anthem-card" role="img" aria-label="ההמנון התקווה: מילים נפתלי הרץ אימבר, לחן שמואל כהן"><b>התקווה</b><span>ההמנון הלאומי של מדינת ישראל</span><dl><div><dt>מילים</dt><dd>נפתלי הרץ אימבר</dd></div><div><dt>לחן</dt><dd>שמואל כהן, 1888</dd></div><div><dt>בחוק</dt><dd>חוק הדגל, הסמל וההמנון, 2004</dd></div></dl></div>`, [
    ['מקור השיר', 'ההמנון הוא חלק מהשיר "תקוותנו", שכתב המשורר נפתלי הרץ אימבר ב-1877 ופרסם ב-1886. בשיר המקורי תשעה בתים, וההמנון לקוח מהבית הראשון ומהפזמון.'],
    ['השינויים', 'המילים שונו כמה פעמים עד שהתקבע הנוסח המוכר, בתחילת המאה ה-20. השינוי הבולט הוא בפזמון: במקור דובר בו על שיבה לארץ האבות ולעיר דוד, ובנוסח של היום הוא מדבר על חיים כעם חופשי בארצו.'],
    ['מהמנון ציוני להמנון המדינה', 'השיר היה להמנון התנועה הציונית, ובהמשך להמנון המדינה. ב-2004 נקבע הדבר בחוק.'],
    ['על מה הוא מדבר?', 'על לב יהודי שפונה אל ציון וירושלים, ועל תקווה עתיקה מאוד שלא אבדה: שהעם יחיה כעם חופשי בארצו.'],
    ['למה הוא מאפיין יהודי?', 'הדובר בשיר הוא העם היהודי. התוכן הוא הקשר ההיסטורי לציון, הגעגועים בגלות והשאיפה לעצמאות, ולכן ההמנון מבטא את היות ישראל מדינת הלאום של העם היהודי.'],
    ['הדילמה', 'אזרחים שאינם יהודים מתקשים להזדהות עם המילים. לכן ההמנון עולה לעיתים בדיון על המתח בין אופייה היהודי של המדינה לבין תחושת השייכות של כל האזרחים.']
  ]);

  /* ---------- תרשימים ---------- */
  F.nations = () => {
    const box = (c, t, d) => `<div class="card"><svg viewBox="0 0 120 70" aria-hidden="true"><rect x="3" y="3" width="114" height="64" rx="14" fill="#fff" stroke="#1a2150" stroke-width="3"/>${c}</svg><h4>${t}</h4><p>${d}</p></div>`;
    const dots = (a) => a.map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="8" fill="${f}"/>`).join('');
    const r = '#e8365d', b = '#2c6bdc', g = '#19a05a', y = '#f0a51f';
    return fig('עם כמה לאומים המדינה מזוהה?', `<div class="cards four">
      ${box(dots([[22, 22, b], [44, 22, b], [66, 22, b], [88, 22, b], [33, 46, b], [55, 46, b], [77, 46, y], [99, 46, g]]), 'אחד: אתנית-תרבותית', 'סמלי המדינה מבטאים את תרבות קבוצת הרוב. יש גם מיעוטים שווי זכויות.')}
      ${box('<path d="M60 6v58" stroke="#1a2150" stroke-width="2" stroke-dasharray="5 4"/>' + dots([[20, 22, b], [42, 22, b], [20, 46, b], [42, 46, b], [78, 22, r], [100, 22, r], [78, 46, r], [100, 46, r]]), 'שניים: דו-לאומית', 'סמלים, שפות ומוסדות של שני הלאומים.')}
      ${box(dots([[20, 22, b], [38, 22, b], [64, 22, r], [82, 22, r], [20, 46, g], [38, 46, g], [64, 46, y], [82, 46, y], [102, 34, r]]), 'כמה: רב-לאומית', 'ביטוי לכל הלאומים הדומיננטיים.')}
      ${box('<rect x="12" y="12" width="96" height="46" rx="10" fill="#d8c2ff"/>' + dots([[28, 35, '#6730cf'], [49, 35, '#6730cf'], [70, 35, '#6730cf'], [91, 35, '#6730cf']]), 'אזרחות בלבד: פוליטית', 'כל אזרח שייך ללאום, בלי קשר למוצאו.')}
    </div>`);
  };
  F.spectrum = () => fig('רצף העמדות', `<ol class="spectrum"><li style="--k:#8f5600"><b>דתית-חרדית</b>מדינה לפי ההלכה</li><li style="--k:#a8326f"><b>דתית-לאומית</b>יהודית ודמוקרטית, אופי יהודי חזק</li><li style="--k:#8226c9"><b>מסורתית</b>מקום של כבוד למסורת</li><li style="--k:#1f5fc4"><b>יהדות כתרבות</b>עברית, חגים והיסטוריה, בלי כפייה</li><li style="--k:#0f6f67"><b>הפרדת דת ממדינה</b>הדת עניין פרטי</li></ol><p class="ends"><span>הדת מעצבת את החוק</span><span>הדת מחוץ לחוק</span></p>`);
  F['spectrum-national'] = () => fig('רצף העמדות בהיבט הלאומי', `<ol class="spectrum"><li style="--k:#1f4fae"><b>מדינת לאום יהודית אתנית</b>של העם היהודי בלבד, גם במחיר פגיעה בשוויון</li><li style="--k:#6730cf"><b>מדינת לאום יהודית של כל אזרחיה</b>יהודית ודמוקרטית, עם שוויון לכל האזרחים. העמדה השלטת</li><li style="--k:#0f6f67"><b>מדינת לאום פוליטית</b>של כל אזרחיה בלבד, בלי זהות יהודית</li></ol><p class="ends"><span>זהות יהודית בלי שוויון מלא</span><span>שוויון מלא בלי זהות יהודית</span></p>`);

  /* ---------- סוגי מדינות לאום: דגל, מפה ותושבים ---------- */
  const NB = '#2c6bdc', NR = '#e8365d', NG = '#19a05a', NY = '#f0a51f', NP = '#7c3aed';
  const person = (x, y, c) => `<g fill="${c}"><circle cx="${x}" cy="${y - 13}" r="7"/><path d="M${x - 10} ${y + 9}q0-15 10-15t10 15z"/></g>`;
  const statePic = (label, flag, bg, people, extra) => {
    const xs = [168, 200, 232, 264, 296, 328], ys = [76, 118, 160];
    const ppl = people.map((c, i) => person(xs[i % 6], ys[Math.floor(i / 6)], c)).join('');
    const w = 82 / flag.length, fl = flag.map((c, i) => `<rect x="${34 + i * w}" y="26" width="${w + .5}" height="54" fill="${c}"/>`).join('');
    return `<svg viewBox="0 0 360 200" class="chart small" role="img" aria-label="${label}"><path d="M30 18v166" stroke="#1a2150" stroke-width="5" stroke-linecap="round"/>${fl}<rect x="34" y="26" width="82" height="54" fill="none" stroke="#1a2150" stroke-width="2"/><rect x="146" y="40" width="204" height="144" rx="22" fill="#fff" stroke="#1a2150" stroke-width="3"/>${bg}${extra || ''}${ppl}</svg>`;
  };
  const nat = (title, label, flag, bg, people, keys, note, extra) => fig(title, statePic(label, flag, bg, people, extra) + `<ul class="key row">${keys.map(k => key(k[0], k[1])).join('')}</ul>`, note);
  const rep = (c, n) => Array(n).fill(c);
  F['nation-ethnic'] = () => nat('מדינת לאום אתנית-תרבותית: לאום אחד', 'הדגל בצבע של לאום הרוב בלבד. רוב התושבים בני הלאום הזה, ויש גם מיעוטים',
    [NB], '<rect x="152" y="46" width="192" height="132" rx="17" fill="#dbe8ff"/>',
    [...rep(NB, 7), NY, ...rep(NB, 4), NG, ...rep(NB, 4), NY],
    [[NB, 'לאום הרוב'], [NY, 'מיעוט'], [NG, 'מיעוט אחר']], 'הדגל, השפה והחגים מבטאים את לאום הרוב. המיעוטים הם אזרחים שווי זכויות.');
  F['nation-binational'] = () => nat('מדינה דו-לאומית: שני לאומים', 'הדגל בשני צבעים. המדינה מחולקת בין שני לאומים, ולכל אחד ביטוי שווה',
    [NB, NR], '<path d="M152 46h96v132h-79a17 17 0 0 1-17-17V63a17 17 0 0 1 17-17z" fill="#dbe8ff"/><path d="M248 46h79a17 17 0 0 1 17 17v98a17 17 0 0 1-17 17h-79z" fill="#ffe0e7"/>',
    [NB, NB, NB, NR, NR, NR, NB, NB, NB, NR, NR, NR, NB, NB, NB, NR, NR, NR],
    [[NB, 'לאום א'], [NR, 'לאום ב']], 'שני הלאומים מיוצגים בדגל, בשפות ובמוסדות. כמו בבלגיה.', '<path d="M248 44v138" stroke="#1a2150" stroke-width="2.5" stroke-dasharray="6 5"/>');
  F['nation-multinational'] = () => nat('מדינה רב-לאומית: כמה לאומים', 'הדגל בארבעה צבעים. המדינה מחולקת לאזורים של ארבעה לאומים',
    [NB, NR, NG, NY], '<rect x="152" y="46" width="96" height="58" rx="14" fill="#dbe8ff"/><rect x="248" y="46" width="96" height="58" rx="14" fill="#ffe0e7"/><rect x="152" y="120" width="96" height="58" rx="14" fill="#d8f3e3"/><rect x="248" y="120" width="96" height="58" rx="14" fill="#fff0cc"/>',
    [NB, NB, NB, NR, NR, NR, NG, NY, NB, NR, NG, NY, NG, NG, NG, NY, NY, NY],
    [[NB, 'לאום א'], [NR, 'לאום ב'], [NG, 'לאום ג'], [NY, 'לאום ד']], 'כל הלאומים מקבלים ביטוי, לצד מוסדות משותפים. כמו בשווייץ.');
  F['nation-civic'] = () => nat('מדינת לאום פוליטית: לאום אזרחי אחד', 'הדגל בצבע אחד של כל האזרחים. התושבים ממוצאים שונים, וכולם שייכים ללאום האזרחי',
    [NP], '<rect x="152" y="46" width="192" height="132" rx="17" fill="#ece3ff" stroke="' + NP + '" stroke-width="3" stroke-dasharray="7 5"/>',
    [NB, NR, NG, NY, NB, NR, NY, NG, NR, NB, NY, NG, NR, NY, NB, NG, NR, NB],
    [[NP, 'הלאום האזרחי: כל האזרחים'], [NB, 'מוצאים שונים']], 'השייכות נקבעת לפי האזרחות, לא לפי המוצא. הסמלים משותפים לכולם. כמו בארצות הברית.');
  F.separation = () => fig('שלוש רשויות שמאזנות ובולמות זו את זו', `<svg viewBox="0 0 640 380" class="chart" role="img" aria-label="תרשים: הכנסת, הממשלה ובתי המשפט וקשרי הפיקוח ביניהן"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0l10 5-10 5z" fill="#4d5279"/></marker></defs>
    <g stroke="#4d5279" stroke-width="3" marker-end="url(#ar)" marker-start="url(#ar)"><path d="M262 118L168 238" marker-start="url(#ar)" marker-end="url(#ar)"/><path d="M378 118l94 120" marker-start="url(#ar)" marker-end="url(#ar)"/><path d="M232 294h176" marker-start="url(#ar)" marker-end="url(#ar)"/></g>
    <g text-anchor="middle" font-weight="700" fill="#fff" font-size="21"><rect x="220" y="24" width="200" height="88" rx="18" fill="#047050"/><text x="320" y="62">הכנסת</text><text x="320" y="90" font-size="16" font-weight="400">מחוקקת</text><rect x="412" y="246" width="200" height="88" rx="18" fill="#bb1740"/><text x="512" y="284">הממשלה</text><text x="512" y="312" font-size="16" font-weight="400">מבצעת</text><rect x="28" y="246" width="200" height="88" rx="18" fill="#3b36b0"/><text x="128" y="284">בתי המשפט</text><text x="128" y="312" font-size="16" font-weight="400">שופטת</text></g>
    <g font-size="16" fill="#1a2150" text-anchor="middle"><text x="524" y="156">אי-אמון, ועדות, תקציב</text><text x="524" y="178">הממשלה יוזמת חוקים</text><text x="116" y="156">ביקורת שיפוטית</text><text x="116" y="178">הכנסת משנה חוקים</text><text x="320" y="268">צווי בג"ץ</text><text x="320" y="326">אכיפת פסקי הדין</text></g></svg>`);
  F.hemicycle = () => {
    let s = ''; const rows = [[90, 15], [112, 18], [134, 22], [156, 26], [178, 30]], pts = [];
    rows.forEach(([r, n]) => { for (let i = 0; i < n; i++) { const a = Math.PI * i / (n - 1); pts.push([a, 200 - r * Math.cos(a), 196 - r * Math.sin(a)]); } });
    for (let i = 0; i < 9; i++) { const a = Math.PI * i / 8; pts.push([a, 200 - 68 * Math.cos(a), 196 - 68 * Math.sin(a)]); }
    pts.sort((a, b) => b[0] - a[0]).forEach((p, i) => { s += `<circle cx="${p[1].toFixed(1)}" cy="${p[2].toFixed(1)}" r="7.4" fill="${i < 61 ? '#047050' : '#e08a2c'}"/>`; });
    return fig('120 חברי כנסת: דוגמה לקואליציה צרה של 61', `<svg viewBox="0 0 400 215" class="chart small" role="img" aria-label="61 חברי קואליציה ו-59 חברי אופוזיציה">${s}<text x="200" y="192" text-anchor="middle" font-size="30" font-weight="700" fill="#1a2150">120</text></svg><ul class="key row">${key('#047050', 'קואליציה: 61')}${key('#e08a2c', 'אופוזיציה: 59')}</ul>`);
  };
  F.responsibility = () => {
    const red = '#bb1740', ink = '#1a2150';
    const mini = (x, y, c, t) => `<g><circle cx="${x}" cy="${y}" r="22" fill="${c}"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${t}</text></g>`;
    const arr = '<defs><marker id="ra" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0l10 5-10 5z" fill="#bb1740"/></marker></defs>';
    const side = `<svg viewBox="0 0 300 170" role="img" aria-label="שר אחד ולידו ארבעה שרים, וחצים לשני הצדדים">${arr}<rect x="10" y="44" width="280" height="64" rx="32" fill="#ffe3ea"/><text x="150" y="30" text-anchor="middle" font-size="15" fill="${ink}" font-weight="700">שולחן הממשלה</text>${mini(40, 76, '#e7a3b4', 'שר')}${mini(95, 76, '#e7a3b4', 'שר')}${mini(150, 76, red, 'השר')}${mini(205, 76, '#e7a3b4', 'שר')}${mini(260, 76, '#e7a3b4', 'שר')}<g stroke="${red}" stroke-width="4" fill="none" marker-end="url(#ra)"><path d="M150 100v22H50"/><path d="M150 122H250"/></g><text x="150" y="156" text-anchor="middle" font-size="15" fill="${ink}">אחראי להחלטות של כל הממשלה</text></svg>`;
    const down = `<svg viewBox="0 0 300 170" role="img" aria-label="שר למעלה, ומתחתיו המשרד ויחידות המשרד, עם חצים כלפי מטה">${arr}${mini(150, 26, red, 'השר')}<g stroke="${red}" stroke-width="4" fill="none" marker-end="url(#ra)"><path d="M150 50v14"/><path d="M150 96v10H60v8M150 106v8M150 106h90v8"/></g><rect x="90" y="66" width="120" height="30" rx="10" fill="#ffe3ea" stroke="${red}" stroke-width="2"/><text x="150" y="87" text-anchor="middle" font-size="15" font-weight="700" fill="${ink}">המשרד שלו</text><g fill="#fff" stroke="${red}" stroke-width="2"><rect x="22" y="118" width="76" height="28" rx="8"/><rect x="112" y="118" width="76" height="28" rx="8"/><rect x="202" y="118" width="76" height="28" rx="8"/></g><g font-size="13" text-anchor="middle" fill="${ink}"><text x="60" y="137">יחידה</text><text x="150" y="137">עובדים</text><text x="240" y="137">גופים כפופים</text></g><text x="150" y="166" text-anchor="middle" font-size="15" fill="${ink}">אחראי לכל מה שקורה מתחתיו</text></svg>`;
    return fig('לאיזה כיוון פונה האחריות?', `<div class="cards resp"><div class="card">${side}<h4>אחריות ממשלתית משותפת: לצדדים</h4><p>השר אחראי, יחד עם כל השרים, לכל החלטה של הממשלה.</p></div><div class="card">${down}<h4>אחריות מיניסטריאלית (פרלמנטרית): למטה</h4><p>השר אחראי לכל מה שקורה במשרד שבראשו הוא עומד.</p></div></div>`);
  };
  F.courts = () => fig('שלוש הערכאות ודרך הערעור', `<ol class="pyramid"><li style="--k:#3b36b0"><b>בית המשפט העליון</b>ערעורים על המחוזי, וגם בג"ץ</li><li style="--k:#5f4bc4"><b>בית המשפט המחוזי</b>עבירות חמורות, תביעות גדולות וערעורים על השלום</li><li style="--k:#8a5fd0"><b>בית משפט השלום</b>רוב התיקים מתחילים כאן</li></ol><p class="ends"><span>למעלה: הערכאה הגבוהה</span><span>ערעור עולה תמיד מדרגה אחת לזו שמעליה</span></p>`);
  F.scale = () => fig('כמה המדינה מתערבת?', `<div class="slider"><span style="inset-inline-start:14%">ליברלית</span><span style="inset-inline-start:86%">סוציאל-דמוקרטית</span></div><p class="ends"><span>מעורבות מצומצמת, מיסים נמוכים, חירות</span><span>מעורבות רבה, מיסים גבוהים, שוויון</span></p>`);
})();
