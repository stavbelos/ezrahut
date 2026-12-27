/* פונקציות משותפות לאתר ולעורך הסיכומים */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\{חץ-(צדדים|למטה)\}/g, (m, a) => window.ARROWS ? window.ARROWS[a]() : '');

  const pair = s => { const n = s.indexOf('::'); return n < 0 ? [s, ''] : [s.slice(0, n).trim(), s.slice(n + 2).trim()]; };

  /* אייקון: ציור בעיפרון אם יש, ואם אין – האימוג'י עצמו */
  const icon = k => (window.ICON && window.ICON(k)) || k;
  const ICO = /^([^\u0590-\u05FFa-zA-Z"*(\s]*[^\x00-\x7F\u0590-\u05FF\s][^\u0590-\u05FFa-zA-Z\s]*)\s+(.+)$/;

  /* הופך טקסט פשוט לעמוד מעוצב */
  function render(text) {
    const lines = String(text || '').replace(/\r/g, '').split('\n');
    let html = '', i = 0;
    const take = test => { const out = []; while (i < lines.length && test(lines[i].trim())) out.push(lines[i++].trim()); return out; };
    while (i < lines.length) {
      const l = lines[i].trim();
      if (!l) { i++; continue; }
      if (l.startsWith('## ')) { const m = l.slice(3).match(/^(.+?)\s*(?:\{#([\w-]+)\})?$/); html += `<h3 class="part"${m[2] ? ` id="s-${m[2]}" tabindex="-1"` : ''}>${inline(m[1])}</h3>`; i++; }
      else if (l.startsWith('<<< ')) { html += `<details class="fold"><summary><span class="fold-t">${inline(l.slice(4))}</span><span class="fold-btn" aria-hidden="true"></span></summary><div class="fold-in">`; i++; }
      else if (l === '>>>') { html += '</div></details>'; i++; }
      else if (l.startsWith('^ ')) { html += `<aside class="abroad" role="note"><b>להרחבה: במדינות אחרות</b><p>${inline(l.slice(2))}</p></aside>`; i++; }
      else if (l.startsWith('" ')) { const [a, b] = pair(l.slice(2)); html += `<figure class="quote"><blockquote>"${inline(a)}"</blockquote><figcaption>${inline(b)}</figcaption></figure>`; i++; }
      else if (l.startsWith('### ')) { const h = l.slice(4), m = h.match(ICO); html += m ? `<h3 class="with-ico"><span class="ico" aria-hidden="true">${icon(m[1])}</span>${inline(m[2])}</h3>` : `<h3>${inline(h)}</h3>`; i++; }
      else if (l.startsWith('- ')) html += '<ul>' + take(x => x.startsWith('- ')).map(x => `<li>${inline(x.slice(2))}</li>`).join('') + '</ul>';
      else if (/^\d+\.\s/.test(l)) html += '<ol>' + take(x => /^\d+\.\s/.test(x)).map(x => `<li>${inline(x.replace(/^\d+\.\s/, ''))}</li>`).join('') + '</ol>';
      else if (l.startsWith('> ')) { html += `<p class="tip">${inline(l.slice(2))}</p>`; i++; }
      else if (l.startsWith('! ')) { html += `<p class="update">${inline(l.slice(2))}</p>`; i++; }
      else if (l.startsWith('|')) {
        const rows = take(x => x.startsWith('|')).map(r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
        const head = rows.shift();
        html += '<div class="table-wrap" tabindex="0"><table><thead><tr>' + head.map(c => c ? `<th scope="col">${inline(c)}</th>` : '<td></td>').join('') + '</tr></thead><tbody>' +
          rows.map(r => '<tr>' + r.map((c, n) => n === 0 && head.length > 2 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
      }
      else if (l.startsWith('% ')) { const [a, b] = pair(l.slice(2)); html += `<div class="def"><b>${inline(a)}</b><p>${inline(b)}</p></div>`; i++; }
      else if (l.startsWith('= ')) {
        const [a, b] = pair(l.slice(2));
        html += `<div class="mnemo"><p>ראשי תיבות לזכירה: <b>${inline(a)}</b></p><ol>${b.split('|').map(x => { const w = x.trim(), k = w[0]; return `<li><span aria-hidden="true">${esc(k)}</span>${inline(w)}</li>`; }).join('')}</ol></div>`; i++;
      }
      else if (l.startsWith('+ ')) html += '<div class="cards">' + take(x => x.startsWith('+ ')).map(x => {
        const [a, b] = pair(x.slice(2)), m = a.match(ICO);
        return `<div class="card">${m ? `<span class="ico" aria-hidden="true">${icon(m[1])}</span>` : ''}<h4>${inline(m ? m[2] : a)}</h4><p>${inline(b)}</p></div>`;
      }).join('') + '</div>';
      else if (l.startsWith('~ ')) html += '<ol class="steps">' + take(x => x.startsWith('~ ')).map(x => { const [a, b] = pair(x.slice(2)); return `<li><b>${inline(a)}</b><span>${inline(b)}</span></li>`; }).join('') + '</ol>';
      else if (l.startsWith('& ')) { html += `<p class="example"><b>דוגמה</b> ${inline(l.slice(2))}</p>`; i++; }
      else if (l.startsWith('@')) { const f = (window.FIGURES || {})[l.slice(1).trim()]; html += f ? f() : ''; i++; }
      else { html += `<p>${inline(l)}</p>`; i++; }
    }
    return html;
  }

  const DRAFT_KEY = 'ezrahut-draft';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };

  window.Site = { esc, render, DRAFT_KEY, store };
})();
