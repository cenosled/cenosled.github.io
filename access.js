// Термін доступу до модулів для постачальника: «Порушення РРЦ» (/rrc/) і «Ціни ринку» (/rynok/).
// З 17.12.2026: спільний для обох сторінок. Щоб продовжити — змінити дату нижче (наступний день після останнього, 00:00 за Києвом).
// Власник відкриває сторінки й після терміну за посиланням з &o=…
(function () {
  const DEADLINE = new Date('2027-01-17T00:00:00+02:00').getTime();   // доступ до кінця 16.01.2027 включно
  const OWNER_HASH = '8c84c1b3afaacc1d372f7320b42c9ace41eab94a3e78dc6fc6dd312b7e1f654c';
  const MAIL = 'info@safecity.in.ua';

  function dateStr() {
    return new Intl.DateTimeFormat('uk-UA', { timeZone: 'Europe/Kiev', day: '2-digit', month: '2-digit', year: 'numeric' })
      .format(new Date(DEADLINE - 1));
  }
  function isOwner() {
    const o = new URLSearchParams(location.search).get('o') || '';
    if (!o || !window.crypto || !crypto.subtle) return Promise.resolve(false);
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(o))
      .then(b => Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('') === OWNER_HASH)
      .catch(() => false);
  }
  // Сторінку закрито: замість вмісту — повідомлення з посиланням на підписку
  function close(moduleName) {
    const w = document.querySelector('.wrap'); if (!w) return;
    w.textContent = '';
    const c = document.createElement('div');
    c.style.cssText = 'max-width:560px;margin:60px auto;text-align:center;background:#fff;border:1px solid #e3e6ec;border-radius:14px;padding:32px 24px';
    const h = document.createElement('h1'); h.textContent = 'Доступ завершено'; c.appendChild(h);
    const p = document.createElement('p');
    p.textContent = 'Доступ до модуля «' + moduleName + '» діяв до ' + dateStr() + ' включно. Щоб продовжити, напишіть нам.';
    c.appendChild(p);
    const a = document.createElement('a');
    a.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Продовження доступу: «' + moduleName + '»');
    a.textContent = 'Продовжити доступ';
    a.style.cssText = 'font-size:14px;font-weight:600;padding:9px 14px;border-radius:8px;background:#1d2330;color:#fff;text-decoration:none;display:inline-block';
    c.appendChild(a);
    const m = document.createElement('p'); m.style.cssText = 'margin:14px 0 0'; m.textContent = 'Або напишіть на ' + MAIL; c.appendChild(m);
    w.appendChild(c);
  }
  // Рядок «Доступ діє до …» під підзаголовком сторінки
  function note(afterEl, what) {
    if (!afterEl || document.getElementById('accNote')) return;
    const x = document.createElement('div');
    x.id = 'accNote'; x.className = 'sub acc';
    x.style.cssText = 'margin-top:4px;font-weight:600;color:#1d2330';
    x.textContent = 'Доступ до ' + (what || 'звіту') + ' діє до ' + dateStr() + ' включно';
    afterEl.after(x);
  }
  // Перевірка перед завантаженням: true — можна показувати сторінку
  function check(moduleName) {
    return isOwner().then(own => {
      if (!own && Date.now() >= DEADLINE) { close(moduleName); return false; }
      return true;
    });
  }
  window.ACCESS = { DEADLINE: DEADLINE, dateStr: dateStr, isOwner: isOwner, close: close, note: note, check: check };
})();
