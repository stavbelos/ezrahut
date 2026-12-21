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

  /* ---------- איור לכל יחידה, בסגנון עפרונות צבעוניים ----------
     S(צבע, צורה) מצייר צורה עם קווקוו וקו מתאר. L(צבע, קו, עובי) מצייר קו. הצבעים: [בהיר, כהה] */
  const PENCIL = {
    y: ['#ffe6a3', '#b98a2e'], r: ['#f8b4b0', '#b4565a'], b: ['#b9d7f3', '#4f7bad'], g: ['#c0e2ba', '#578f5c'], p: ['#d9caef', '#7f63ab'],
    k: ['#f9cbdb', '#b8628a'], o: ['#fccfa6', '#bb7238'], w: ['#fffdf6', '#7b7490'], n: ['#e3c6a2', '#8f6842'], s: ['#fce3cc', '#b08260'], t: ['#b7e3dc', '#458880']
  };
  const S = (c, d) => `<path d="${d}" fill="${PENCIL[c][0]}"/><path d="${d}" fill="url(#~${c})" stroke="${PENCIL[c][1]}" stroke-width="2.2" stroke-linejoin="round"/>`;
  const L = (c, d, w = 2.4) => `<path d="${d}" fill="none" stroke="${PENCIL[c][1]}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` + (w > 4 ? `<path d="${d}" fill="none" stroke="${PENCIL[c][0]}" stroke-width="${w - 3}" stroke-linecap="round" stroke-linejoin="round"/>` : '');
  const R = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
  const E = (x, y, a, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0z`;
  const heart = (x, y, s) => `M${x} ${y + 18 * s}c${-14 * s} ${-11 * s} ${-19 * s} ${-18 * s} ${-19 * s} ${-26 * s}a${9.5 * s} ${9.5 * s} 0 0 1 ${19 * s} ${-3 * s}a${9.5 * s} ${9.5 * s} 0 0 1 ${19 * s} ${3 * s}c0 ${8 * s} ${-5 * s} ${15 * s} ${-19 * s} ${26 * s}z`;
  const man = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${S(c, 'M-13 14V6a13 13 0 0 1 26 0v8z')}${S('s', E(0, -17, 8))}</g>`;
  const flames = [34, 50, 66, 80, 94, 110, 126].map(x => S('o', `M${x} 11q7 9 0 15q-7-6 0-15z`)).join('');
  const shield = 'M80 8l44 14v34c0 28-20 46-44 56-24-10-44-28-44-56V22z';
  const DRAW = {
    background: S('w', R(20, 38, 86, 58)) + L('w', 'M21 40l42 32 42-32') + S('r', E(63, 74, 10)) + L('r', 'M58 74l4 4 7-8') + S('y', 'M126 14a16 16 0 0 1 16 16c0 12-16 28-16 28s-16-16-16-28a16 16 0 0 1 16-16z') + S('p', E(126, 30, 6)) + L('g', 'M110 106q16-14 40-12') + S('g', 'M122 98q-12-5-9-18 12 5 9 18z') + S('g', 'M136 94q-6-11 4-20 8 12-4 20z'),
    declaration: S('w', R(42, 20, 70, 80)) + S('n', R(32, 9, 90, 13)) + S('n', R(32, 98, 90, 13)) + L('w', 'M52 36h50M52 46h46M58 56h44M52 66h50M74 76h28') + S('r', E(59, 84, 8)) + S('b', 'M148 14c-18 8-28 26-32 52 12-12 30-24 32-52z') + L('b', 'M108 82l32-54'),
    'jewish-state': L('y', 'M80 30v66M66 34a14 22 0 0 0 28 0M50 34a30 38 0 0 0 60 0M34 34a46 54 0 0 0 92 0', 7) + S('y', 'M58 96h44l5 12H53z') + flames,
    visions: L('n', 'M14 100h132', 6) + ['y', 'k', 'b', 'g', 'p'].map((c, i) => S(c, E(22 + i * 29, 100, 8.5))).join('') + S('y', 'M16 24h46a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H36L24 70V58h-8a8 8 0 0 1-8-8V32a8 8 0 0 1 8-8z') + S('b', 'M98 12h46a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-6v12l-14-12H98a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8z') + L('y', 'M20 37h36M34 47h22', 3) + L('b', 'M102 26h38M118 37h22', 3),
    diaspora: S('b', E(70, 62, 42)) + S('g', 'M46 32c14-8 26 2 22 12s-18 6-20 16-14 4-18-4 4-18 16-24z') + S('g', 'M78 58c12-8 28-2 30 8s-12 28-22 26-4-12-10-18-6-12 2-16z') + `<path d="M34 90C54 110 120 92 132 42" fill="none" stroke="#bb7238" stroke-width="3" stroke-dasharray="7 7"/>` + S('w', 'M116 34l32-19-11 36-8-12z') + S('r', heart(70, 56, .8)),
    nationalism: L('n', 'M36 12v94', 6) + S('y', 'M38 16c22-12 34 10 58 0v36c-24 10-36-12-58 0z') + S('w', 'M38 28c22-12 34 10 58 0v12c-24 10-36-12-58 0z') + man(62, 94, 'g') + man(90, 94, 'b') + man(118, 94, 'k') + man(142, 95, 'p', .85),
    minorities: L('n', 'M54 78l14 12M106 78l-14 12M58 52l10-7M102 52l-10-7', 3) + man(44, 66, 'y', 1.2) + man(80, 44, 'b', 1.2) + man(116, 66, 'k', 1.2) + man(80, 98, 'g', 1.2),
    rights: S('k', shield) + S('w', 'M80 19l34 11v27c0 21-15 34-34 43-19-9-34-22-34-43V30z') + S('r', heart(80, 60, 1.15)) + L('y', 'M16 32l10 5M12 56h11M144 32l-10 5M148 56h-11', 3.4),
    principles: S('t', 'M28 58h104v46a6 6 0 0 1-6 6H34a6 6 0 0 1-6-6z') + S('w', R(60, 10, 40, 42)) + S('t', R(20, 46, 120, 13)) + L('g', 'M69 28l8 9 15-18', 4) + L('r', 'M62 84l12 12 24-25', 4),
    economy: L('n', 'M80 26v74M30 38l100-14', 6.5) + S('n', R(56, 100, 48, 9)) + L('w', 'M31 38L12 76M31 38l19 38M129 24l-19 38M129 24l19 38', 2) + S('r', heart(31, 62, .65)) + S('g', 'M8 76a23 14 0 0 0 46 0z') + [58, 50, 42].map(y => S('y', E(129, y, 13, 5))).join('') + S('b', 'M106 62a23 14 0 0 0 46 0z'),
    constitution: S('y', R(26, 84, 48, 22)) + S('g', R(78, 84, 48, 22)) + S('k', R(40, 60, 48, 22)) + S('b', R(92, 60, 34, 22)) + `<path d="${R(52, 36, 46, 22)}" fill="none" stroke="#7f63ab" stroke-width="2.4" stroke-dasharray="6 5"/>` + `<g transform="translate(108 6) rotate(12)">${S('w', R(0, 0, 36, 44))}${L('p', 'M8 12h20M8 20h20M15 28h13')}</g>`,
    knesset: L('w', 'M80 36V8', 3) + S('w', R(82, 8, 30, 20)) + L('b', 'M83 12h28M83 24h28', 2.6) + L('b', 'M97 14l3.4 6h-6.8zM97 22l3.4-6h-6.8z', 1.3) + [22, 40, 58, 76, 94, 112, 130].map(x => S('w', R(x, 48, 10, 45))).join('') + S('n', R(14, 36, 134, 13)) + S('y', R(8, 93, 146, 13)),
    government: man(80, 42, 'y', 1.2) + man(42, 50, 'b', 1.05) + man(118, 50, 'g', 1.05) + S('y', E(80, 76, 54, 20)) + S('w', R(60, 70, 15, 9)) + S('w', R(86, 70, 15, 9)) + man(40, 104, 'k', 1) + man(80, 108, 'p', 1) + man(120, 104, 'o', 1),
    judiciary: L('n', 'M80 16v84M34 30h92', 6.5) + S('y', E(80, 16, 7)) + L('w', 'M34 30L16 68M34 30l18 38M126 30l-18 38M126 30l18 38', 2) + S('b', 'M10 68a24 15 0 0 0 48 0z') + S('p', 'M102 68a24 15 0 0 0 48 0z') + S('n', R(52, 100, 56, 10)),
    boundaries: S('y', shield) + S('w', 'M80 19l34 11v26c0 22-15 36-34 45-19-9-34-23-34-45V30z') + L('r', 'M69 56v-9a11 11 0 0 1 22 0v9', 7) + S('r', R(61, 55, 38, 28)) + S('w', 'M80 62a4.5 4.5 0 0 1 2.5 8v7h-5v-7a4.5 4.5 0 0 1 2.5-8z')
  };
  /* לכל ציור מזהים משלו, כדי שכמה עותקים באותו עמוד לא יתנגשו */
  let artId = 0;
  const draw = body => {
    const id = 'pc' + (++artId) + '-', used = [...new Set([...body.matchAll(/url\(#~(\w)\)/g)].map(m => m[1]))];
    const hatch = used.map((c, i) => `<pattern id="${id}${c}" width="4.6" height="4.6" patternUnits="userSpaceOnUse" patternTransform="rotate(${-52 + i * 7})"><path d="M-1 2.3h7" stroke="${PENCIL[c][1]}" stroke-width="1.7" opacity=".38"/></pattern>`).join('');
    return `<svg viewBox="0 0 160 120" aria-hidden="true"><defs>${hatch}<filter id="${id}f" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="${artId % 15 + 2}" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="4.5" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="4" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3 0 0 0 2.4" result="m"/><feComposite in="d" in2="m" operator="in"/></filter></defs><g filter="url(#${id}f)">${body.replace(/#~/g, '#' + id)}</g></svg>`;
  };
  window.ART = {};
  Object.keys(DRAW).forEach(k => Object.defineProperty(window.ART, k, { enumerable: true, get: () => draw(DRAW[k]) }));

  /* ---------- עזרים ---------- */
  const fig = (title, inner, note, cls = '') => `<figure class="fig ${cls}"><figcaption>${title}</figcaption>${inner}${note ? `<p class="note">${note}</p>` : ''}</figure>`;
  const F = window.FIGURES = {};

  /* ---------- מפות החלוקה ושביתת הנשק ---------- */
  function map(after) {
    const P = window.MAP_PATHS, jew = '#a5cdf2', arab = '#f8cd9b', intl = '#dcbcf0', jordan = '#f8cd9b', egypt = '#f1e3a6';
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
      <div><h4>תוכנית החלוקה, נובמבר 1947</h4>${map(false)}<ul class="key">${key('#a5cdf2', 'המדינה היהודית, כ-55% מהשטח')}${key('#f8cd9b', 'המדינה הערבית')}${key('#dcbcf0', 'ירושלים ובית לחם: שלטון בינלאומי')}</ul></div>
      <div><h4>קווי שביתת הנשק, 1949</h4>${map(true)}<ul class="key">${key('#a5cdf2', 'מדינת ישראל, כ-78% מהשטח')}${key('#f8cd9b', 'יהודה ושומרון ומזרח ירושלים: ירדן')}${key('#f1e3a6', 'רצועת עזה: מצרים')}</ul></div>
    </div>`, 'המפות סכמטיות. הקווים הדקים בתוך השטח במפה של 1949 הם גבולות תוכנית החלוקה, לשם השוואה. צורות השטחים: AnonMoos, ויקישיתוף, נחלת הכלל. הצבעים והכיתובים נוספו כאן.');

  F.vote = () => {
    const cols = (n, c) => `<span style="flex:${n};background:${c}">${n}</span>`;
    return fig('ההצבעה בעצרת האו"ם, 29 בנובמבר 1947', `<div class="vote" role="img" aria-label="33 בעד, 13 נגד, 10 נמנעו">${cols(33, '#b5dcb8')}${cols(13, '#f3b9b9')}${cols(10, '#d3d6e4')}</div>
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
    const r = '#ef97a9', b = '#7fa8e0', g = '#7fc39c', y = '#f3c777';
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
  const NB = '#7fa8e0', NR = '#ef97a9', NG = '#7fc39c', NY = '#f3c777', NP = '#a98ae0';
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
    <g text-anchor="middle" font-weight="700" fill="#2a2f5b" font-size="21"><rect x="220" y="24" width="200" height="88" rx="18" fill="#c3e8d8" stroke="#5aa98a" stroke-width="2"/><text x="320" y="62">הכנסת</text><text x="320" y="90" font-size="16" font-weight="400">מחוקקת</text><rect x="412" y="246" width="200" height="88" rx="18" fill="#f8cdd6" stroke="#c9728a" stroke-width="2"/><text x="512" y="284">הממשלה</text><text x="512" y="312" font-size="16" font-weight="400">מבצעת</text><rect x="28" y="246" width="200" height="88" rx="18" fill="#d5d3f3" stroke="#8a86cc" stroke-width="2"/><text x="128" y="284">בתי המשפט</text><text x="128" y="312" font-size="16" font-weight="400">שופטת</text></g>
    <g font-size="16" fill="#1a2150" text-anchor="middle"><text x="524" y="156">אי-אמון, ועדות, תקציב</text><text x="524" y="178">הממשלה יוזמת חוקים</text><text x="116" y="156">ביקורת שיפוטית</text><text x="116" y="178">הכנסת משנה חוקים</text><text x="320" y="268">צווי בג"ץ</text><text x="320" y="326">אכיפת פסקי הדין</text></g></svg>`);
  F.hemicycle = () => {
    let s = ''; const rows = [[90, 15], [112, 18], [134, 22], [156, 26], [178, 30]], pts = [];
    rows.forEach(([r, n]) => { for (let i = 0; i < n; i++) { const a = Math.PI * i / (n - 1); pts.push([a, 200 - r * Math.cos(a), 196 - r * Math.sin(a)]); } });
    for (let i = 0; i < 9; i++) { const a = Math.PI * i / 8; pts.push([a, 200 - 68 * Math.cos(a), 196 - 68 * Math.sin(a)]); }
    pts.sort((a, b) => b[0] - a[0]).forEach((p, i) => { s += `<circle cx="${p[1].toFixed(1)}" cy="${p[2].toFixed(1)}" r="7.4" fill="${i < 61 ? '#5aa98a' : '#f0b27a'}"/>`; });
    return fig('120 חברי כנסת: דוגמה לקואליציה צרה של 61', `<svg viewBox="0 0 400 215" class="chart small" role="img" aria-label="61 חברי קואליציה ו-59 חברי אופוזיציה">${s}<text x="200" y="192" text-anchor="middle" font-size="30" font-weight="700" fill="#1a2150">120</text></svg><ul class="key row">${key('#5aa98a', 'קואליציה: 61')}${key('#f0b27a', 'אופוזיציה: 59')}</ul>`);
  };
  /* ---------- הכנסת: ארבע רשימות דמיוניות, אותם צבעים בכל האיורים ---------- */
  const LISTS = [['רשימה א', 40, 48, '#4f7fc4'], ['רשימה ב', 25, 30, '#bd5a86'], ['רשימה ג', 20, 24, '#4b8e64'], ['רשימה ד', 15, 18, '#a97630']];
  const plenum = () => {
    const pts = [];
    [[68, 9], [90, 15], [112, 18], [134, 22], [156, 26], [178, 30]].forEach(([r, n]) => { for (let i = 0; i < n; i++) { const a = Math.PI * i / (n - 1); pts.push([a, 200 - r * Math.cos(a), 196 - r * Math.sin(a)]); } });
    const cols = LISTS.flatMap(l => Array(l[2]).fill(l[3]));
    return pts.sort((a, b) => b[0] - a[0]).map((p, i) => `<circle cx="${p[1].toFixed(1)}" cy="${p[2].toFixed(1)}" r="7.4" fill="${cols[i]}"/>`).join('');
  };
  F.seats = () => fig('מקולות למושבים: דוגמה עם ארבע רשימות', `<div class="seats"><table><thead><tr><th>הרשימה</th><th>חלקה בקולות</th><th>מושבים</th></tr></thead><tbody>${LISTS.map(l => `<tr style="--k:${l[3]}"><th>${l[0]}</th><td><span class="share"><i style="inline-size:${l[1] * 1.6}%"></i>${l[1]}%</span></td><td><b>${l[2]}</b></td></tr>`).join('')}</tbody></table>
    <svg viewBox="0 0 400 215" role="img" aria-label="120 מושבי הכנסת, צבועים לפי ארבע הרשימות: 48, 30, 24 ו-18">${plenum()}<text x="200" y="192" text-anchor="middle" font-size="30" font-weight="700" fill="#1a2150">120</text></svg></div>`, 'כל עיגול הוא מושב אחד. 40% מהקולות הם 40% מ-120, כלומר 48 מושבים. הנתונים דמיוניים, ומניחים שכל הרשימות עברו את אחוז החסימה. במציאות התוצאה מעוגלת.');
  F.cabinet = () => fig('הממשלה: ראש הממשלה והשרים', `<div class="cabinet"><b class="pm">ראש הממשלה</b><ul>${['שר הביטחון', 'שרת החינוך', 'שר האוצר', 'שרת הבריאות', 'שר המשפטים', 'שרת התחבורה'].map(s => `<li>${s}</li>`).join('')}</ul></div>`, 'אלה רק דוגמאות. מספר השרים משתנה מממשלה לממשלה.');
  F.lawpath = () => {
    const step = (t, d, c) => `<li class="${c || ''}"><b>${t}</b>${d}</li>`;
    return fig('מסלול החוק: שתי התחלות, המשך אחד', `<div class="lawpath"><div class="lanes">
      <div class="lane priv"><h4>הצעה פרטית</h4><ol>${step('חבר כנסת יוזם', 'לבד או עם חברי כנסת נוספים')}${step('יושב ראש הכנסת וסגניו בודקים', 'ההצעה אינה גזענית ואינה שוללת את קיומה של ישראל כמדינת העם היהודי')}${step('קריאה טרומית', 'הצבעה במליאה, רק במסלול הזה', 'lp-vote')}${step('הכנה בוועדה', 'לקראת הקריאה הראשונה')}</ol></div>
      <div class="lane gov"><h4>הצעה ממשלתית</h4><ol>${step('שר יוזם', 'בשם הממשלה')}${step('תזכיר חוק', 'הטיוטה מתפרסמת להערות הציבור')}${step('ועדת השרים לענייני חקיקה', 'מאשרת בשם הממשלה')}${step('אין קריאה טרומית', 'ההצעה עוברת ישר לקריאה הראשונה', 'lp-skip')}</ol></div></div>
      <p class="join">מכאן המסלול זהה לשתי ההצעות</p>
      <ol class="shared">${step('קריאה ראשונה', 'הצבעה במליאה', 'lp-vote')}${step('דיון בוועדה', 'בדיקה לעומק ותיקון הנוסח')}${step('קריאה שנייה', 'הצבעה על כל סעיף', 'lp-vote')}${step('קריאה שלישית', 'הצבעה על החוק כולו', 'lp-vote')}${step('חתימות ופרסום ברשומות', 'ההצעה היא עכשיו חוק', 'end')}</ol></div>`, 'מסגרת עבה מסמנת הצבעה במליאה. בכל הצבעה, אם אין רוב, ההצעה נעצרת.');
  };
  const seat = (x, y, c, r) => `<circle cx="${x}" cy="${y}" r="${r || 11}" fill="${c}"/>`;
  F.committee = () => {
    const C = '#5aa98a', O = '#f0b27a', G = '#a48bd0';
    const top = [C, C, C, C, O, O, O], s = top.map((c, i) => seat(110 + i * 40, 62, c)).join('');
    const guests = ['משרד', 'מומחית', 'ארגון', 'אזרח'].map((t, i) => `${seat(95 + i * 90, 186, G)}<text x="${95 + i * 90}" y="216" text-anchor="middle" font-size="18" fill="#1a2150">${t}</text>`).join('');
    return fig('מי יושב סביב שולחן הוועדה?', `<svg viewBox="0 0 460 232" class="chart" role="img" aria-label="שולחן ועדה: חברי כנסת מהקואליציה ומהאופוזיציה, יושב ראש, יועצת משפטית ומוזמנים"><rect x="112" y="86" width="236" height="76" rx="26" fill="#cdeedd" stroke="${C}" stroke-width="2"/><text x="230" y="130" text-anchor="middle" font-size="20" font-weight="700" fill="#1a2150">הצעת החוק</text>${s}<text x="230" y="36" text-anchor="middle" font-size="18" font-weight="700" fill="#1a2150">חברי הוועדה: רק הם מצביעים</text>${seat(406, 124, C, 15)}<text x="406" y="160" text-anchor="middle" font-size="18" font-weight="700" fill="#1a2150">יושב ראש</text>${seat(52, 124, '#4d5279', 13)}<text x="52" y="160" text-anchor="middle" font-size="18" fill="#1a2150">ייעוץ משפטי</text>${guests}</svg><ul class="key row">${key(C, 'קואליציה')}${key(O, 'אופוזיציה')}${key(G, 'מוזמנים: מדברים, לא מצביעים')}</ul>`);
  };
  F.knessetwork = () => {
    const com = [6, 4, 3, 2].flatMap((n, i) => Array(n).fill(LISTS[i][3]));
    const small = com.map((c, i) => { const a = Math.PI * (i + .5) / 15; return seat((200 + 105 * Math.cos(a)).toFixed(1), (170 - 105 * Math.sin(a)).toFixed(1), c, 9.5); }).join('');
    return fig('סיעות, מליאה וועדה', `<div class="cards resp"><div class="card"><svg viewBox="0 0 400 215" role="img" aria-label="המליאה: 120 חברי כנסת בארבע סיעות">${plenum()}<text x="200" y="192" text-anchor="middle" font-size="28" font-weight="700" fill="#1a2150">120</text></svg><h4>מליאה: כל חברי הכנסת</h4><p>דיון כללי והצבעות.</p></div><div class="card"><svg viewBox="0 0 400 215" role="img" aria-label="ועדה: 15 חברי כנסת מאותן ארבע סיעות"><rect x="140" y="112" width="120" height="62" rx="18" fill="#cdeedd"/><text x="200" y="151" text-anchor="middle" font-size="24" font-weight="700" fill="#1a2150">15</text>${small}</svg><h4>ועדה: קבוצה קטנה</h4><p>בדיקה לעומק של נושא אחד.</p></div></div><ul class="key row">${LISTS.map((l, i) => key(l[3], 'סיעה ' + 'אבגד'[i])).join('')}</ul>`, 'כל צבע הוא סיעה. גם בוועדה הסיעות מיוצגות בערך לפי גודלן. גודל הוועדה כאן הוא דוגמה.');
  };
  F.noconfidence = () => fig('האם הממשלה תוחלף?', `<ol class="decide"><li><b>יש 61 חברי כנסת נגד הממשלה?</b><span class="no">לא: הממשלה ממשיכה</span></li><li><b>אותם 61 מסכימים על ממשלה חלופית?</b><span class="no">לא: הממשלה ממשיכה</span></li><li class="yes"><b>כן לשתי השאלות</b><span>הממשלה החלופית נכנסת לתפקיד, בלי בחירות</span></li></ol>`);
  F.responsibility = () => {
    const red = '#ad4a63', ink = '#1a2150';
    const mini = (x, y, c, t) => `<g><circle cx="${x}" cy="${y}" r="22" fill="${c}"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="15" font-weight="700" fill="${c === red ? '#fff' : ink}">${t}</text></g>`;
    const arr = '<defs><marker id="ra" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0l10 5-10 5z" fill="#ad4a63"/></marker></defs>';
    const side = `<svg viewBox="0 0 300 170" role="img" aria-label="שר אחד ולידו ארבעה שרים, וחצים לשני הצדדים">${arr}<rect x="10" y="44" width="280" height="64" rx="32" fill="#ffe3ea"/><text x="150" y="30" text-anchor="middle" font-size="15" fill="${ink}" font-weight="700">שולחן הממשלה</text>${mini(40, 76, '#f3c6d0', 'שר')}${mini(95, 76, '#f3c6d0', 'שר')}${mini(150, 76, red, 'השר')}${mini(205, 76, '#f3c6d0', 'שר')}${mini(260, 76, '#f3c6d0', 'שר')}<g stroke="${red}" stroke-width="4" fill="none" marker-end="url(#ra)"><path d="M150 100v22H50"/><path d="M150 122H250"/></g><text x="150" y="156" text-anchor="middle" font-size="15" fill="${ink}">אחראי להחלטות של כל הממשלה</text></svg>`;
    const down = `<svg viewBox="0 0 300 170" role="img" aria-label="שר למעלה, ומתחתיו המשרד ויחידות המשרד, עם חצים כלפי מטה">${arr}${mini(150, 26, red, 'השר')}<g stroke="${red}" stroke-width="4" fill="none" marker-end="url(#ra)"><path d="M150 50v14"/><path d="M150 96v10H60v8M150 106v8M150 106h90v8"/></g><rect x="90" y="66" width="120" height="30" rx="10" fill="#ffe3ea" stroke="${red}" stroke-width="2"/><text x="150" y="87" text-anchor="middle" font-size="15" font-weight="700" fill="${ink}">המשרד שלו</text><g fill="#fff" stroke="${red}" stroke-width="2"><rect x="22" y="118" width="76" height="28" rx="8"/><rect x="112" y="118" width="76" height="28" rx="8"/><rect x="202" y="118" width="76" height="28" rx="8"/></g><g font-size="13" text-anchor="middle" fill="${ink}"><text x="60" y="137">יחידה</text><text x="150" y="137">עובדים</text><text x="240" y="137">גופים כפופים</text></g><text x="150" y="166" text-anchor="middle" font-size="15" fill="${ink}">אחראי לכל מה שקורה מתחתיו</text></svg>`;
    return fig('לאיזה כיוון פונה האחריות?', `<div class="cards resp"><div class="card">${side}<h4>אחריות ממשלתית משותפת: לצדדים</h4><p>השר אחראי, יחד עם כל השרים, לכל החלטה של הממשלה.</p></div><div class="card">${down}<h4>אחריות מיניסטריאלית (פרלמנטרית): למטה</h4><p>השר אחראי לכל מה שקורה במשרד שבראשו הוא עומד.</p></div></div>`);
  };
  F.courts = () => fig('שלוש הערכאות ודרך הערעור', `<ol class="pyramid"><li style="--k:#3b36b0"><b>בית המשפט העליון</b>ערעורים על המחוזי, וגם בג"ץ</li><li style="--k:#5f4bc4"><b>בית המשפט המחוזי</b>עבירות חמורות, תביעות גדולות וערעורים על השלום</li><li style="--k:#8a5fd0"><b>בית משפט השלום</b>רוב התיקים מתחילים כאן</li></ol><p class="ends"><span>למעלה: הערכאה הגבוהה</span><span>ערעור עולה תמיד מדרגה אחת לזו שמעליה</span></p>`);
  F.scale = () => fig('כמה המדינה מתערבת?', `<div class="slider"><span style="inset-inline-start:14%">ליברלית</span><span style="inset-inline-start:86%">סוציאל-דמוקרטית</span></div><p class="ends"><span>מעורבות מצומצמת, מיסים נמוכים, חירות</span><span>מעורבות רבה, מיסים גבוהים, שוויון</span></p>`);
})();
