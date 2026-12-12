// 무료 계산기 공용 도우미
const $ = id => document.getElementById(id);
const num = id => { const v = String($(id).value).replace(/[^0-9.]/g, ''); return v ? parseFloat(v) : 0; };
const won = v => Math.round(v).toLocaleString('ko-KR') + '원';
const pct = v => (isFinite(v) ? (Math.round(v * 10) / 10).toLocaleString('ko-KR') : '-') + '%';
function moneyInput(el) {
  el.addEventListener('input', () => {
    const p = el.selectionStart, len = el.value.length;
    const d = el.value.replace(/[^0-9]/g, '');
    el.value = d ? Number(d).toLocaleString('ko-KR') : '';
    const np = Math.max(0, p + (el.value.length - len));
    try { el.setSelectionRange(np, np); } catch (e) {}
  });
}
function seg(id, cb) {
  const bs = [...$(id).querySelectorAll('button')];
  bs.forEach(b => b.addEventListener('click', () => { bs.forEach(x => x.classList.toggle('on', x === b)); cb(b.dataset.v); }));
}
function rows(id, list) {
  $(id).innerHTML = list.map(([k, v, c]) => `<div class="${c || ''}"><span>${k}</span><b>${v}</b></div>`).join('');
}
function live(fn) {
  document.querySelectorAll('.calc input, .calc select').forEach(el => el.addEventListener('input', fn));
  fn();
}
document.querySelectorAll('input.money').forEach(moneyInput);
