/* باب أم السيد: تلات خبطات ورا بعض، ولغز رده بيتكتب. الكلام في cases/ninth-nima.js
   مفيش أي تلميح مقصود: لو الشروط مش متحققة، الباب بيخبط زي أي باب */
window.Nima = K => {
  const { esc, S, L, wait, talk, save } = K, N = () => K.C().nima, F = () => K.F(); let n = 0, last = 0, tries = 0;
  // ضل / الضِل / ظِلّ الأرض: نشيل التشكيل والهمزات و"الـ" وعلامات الترقيم
  const flat = s => s.replace(/[\u064b-\u065f\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^\u0621-\u064a\s]/g, ' ').trim().split(/\s+/).filter(w => !['هو', 'هي', 'ده', 'دي', 'يا', 'ام', 'السيد', 'اكيد', 'يمكن'].includes(w)).map(w => w.replace(/^ال(?=..)/, '')).join(' ');
  const right = s => N().ok.map(flat).includes(flat(s));
  const open = () => { const s = K.C().secret?.find(x => x.id == 'h4_open'); return s && K.G().ch >= s.ch && L.ok(s.need, F()) && !F().has('h4_open') && !F().has('lose_omsayed') && K.home('omsayed'); };
  function knock(view, toy) { if (!N() || view != 4 || toy != N().door || F().has('h4_open')) return; const t = performance.now(); n = t - last < N().gap ? n + 1 : 1; last = t; if (n == 3) { n = 0; if (open() && !K.busyNow()) hatch(); } }
  const ask = () => new Promise(r => { const h = K.host(); h.innerHTML = `<form class="paper curl slip rid"><p>${esc(N().riddle)}</p><input type="text" name="r" maxlength="30" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="${esc(N().field)}" placeholder="${esc(N().field)}"><div class="row m"><button type="submit" class="paper btn pri">${esc(N().send)}</button><button type="button" class="paper btn" data-off>${esc(N().leave)}</button></div></form>`;
    const f = h.querySelector('form'), i = f.r, end = v => { i.blur(); h.innerHTML = ''; r(v); }; f.addEventListener('click', e => e.stopPropagation()); f.addEventListener('keydown', e => { e.stopPropagation(); if (e.key == 'Escape') end(null); }); f.querySelector('[data-off]').onclick = () => end(null); f.onsubmit = e => { e.preventDefault(); if (i.value.trim()) end(i.value); else i.focus(); }; });
  async function hatch() { K.busy(1); const her = document.querySelector('#set .doll[data-k="omsayed"]'), show = v => { if (her) { her.style.transition = 'opacity .4s'; her.style.opacity = v; } }; show(0); try { await wait(700); const seen = K.G().rid; await talk(seen ? N().again : N().first, 'nima'); K.G().rid = 1; save(); const v = await ask();
      if (v == null) { S.fx('shut'); return; } if (!right(v)) { S.fx('thud'); await talk(N().no[tries++ % N().no.length], 'nima-no'); return; }
      await talk(N().yes, 'nima-yes'); F().add('h4_open'); save(); K.mark?.('omsayed', 2); await K.enter(4, 1); await hello(); } finally { show(''); K.busy(-1); K.idle(); } }
  const hello = async () => { await talk(N().in, 'nima-in'); F().add('h4_in'); save(); };
  // بعد ما يلاقي الرسومات وورقة نوفمبر
  async function settle() { if (!N() || !F().has('h4_open')) return false; if (!F().has('h4_in')) { K.busy(1); try { await hello(); } finally { K.busy(-1); } } return truth(); }
  async function truth() { const s = K.C().secret?.find(x => x.id == 'h4_truth'); if (!s || F().has(s.id) || !L.ok(s.need, F())) return false; K.busy(1); try { await talk(s.lines, s.id); if (!s.pick.o.some(o => F().has(o.set))) { const o = s.pick.o[await K.choose(s.pick.o.map(o => o.t), s.pick.q)]; F().add(o.set); save(); await talk(o.lines, `${s.id}-${o.set}`); } F().add(s.id); save(); K.mark?.('omsayed', 3); } finally { K.busy(-1); K.idle(); } return true; }
  return { knock, settle, right };
};
