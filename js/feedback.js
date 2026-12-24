/* הערות מהגולשים. ההערה נשלחת לטופס גוגל, ומשם נרשמת לבד בגיליון של בעלת האתר. */
(function () {
  /* כתובת הטופס ומספרי השדות שלו. כל עוד הם ריקים, תיבת ההערות אינה מוצגת */
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdAM6d5HegQvlTgDWPe5c66f6vMM9L2M9UORR4_5RAyan87xQ/formResponse';
  const TEXT = 'entry.1429712108', PAGE = 'entry.6703913';

  const box = document.getElementById('feedback');
  if (!FORM) return;
  const area = box.querySelector('textarea'), btn = box.querySelector('button'), msg = box.querySelector('[role=status]');
  const say = (text, bad) => { msg.textContent = text; msg.classList.toggle('err', !!bad); };
  box.hidden = false;

  /* היחידה שממנה נשלחה ההערה, כדי שיהיה ברור לאיזה מקום באתר היא מתייחסת */
  const where = () => document.title.includes(' | ') ? document.title.split(' | ')[0] : 'דף הבית';

  area.oninput = () => say('');
  box.onsubmit = async e => {
    e.preventDefault();
    const text = area.value.trim();
    if (!text) { say('כתבו קודם את ההערה.', true); area.focus(); return; }
    if (box.site.value) return;
    btn.disabled = true; say('שולח…');
    try {
      await fetch(FORM, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ [TEXT]: text, [PAGE]: where() }) });
      area.value = ''; say('תודה! ההערה נשלחה.');
    } catch (err) {
      say('ההערה לא נשלחה. בדקו את החיבור לאינטרנט ונסו שוב.', true);
    }
    btn.disabled = false;
  };
})();
