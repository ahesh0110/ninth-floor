/* لحظات الخوف الصغيرة: كل واحدة بتحصل مرة واحدة في اللعبة، ومن غير ما اللعبة تنبّه عليها. الكلام والأماكن في ملف القضية: dread.
   mail: إيد من صندوق البريد. corner: حد واقف في الدور. behind: وش ورا اللي بيتكلم. page: سطر في النوتة بخط مش خطك. */
window.Dread = K => {
  const { el, esc, wait, S, buzz } = K, $ = (q, h = document) => h.querySelector(q); let cur = null;
  const next = (kind, ok) => (K.C().dread || []).find(d => d.kind == kind && (d.ch == K.ch() || kind == 'page' && d.ch < K.ch()) && !K.F().has(d.id) && ok(d));
  const say = d => d.line && setTimeout(() => K.toast(d.line, 5200), 500);
  function gone(e, d, fx) { if (cur != e) return; cur = null; removeEventListener('pointerdown', e.tap, true); S.fx(fx); if (!K.soft()) buzz(35); e.classList.add('bye'); setTimeout(() => e.remove(), 700); say(d); }
  // بعد ما الدور يتفتح
  async function room(n) {
    const d = next('mail', d => d.floor == n && K.ok(d.after)) || next('corner', d => d.floor == n && K.ok(d.after)); if (next('behind', () => 1)) new Image().src = 'art/beast-face.webp'; if (!d || cur) return; const im = new Image(); im.src = d.kind == 'mail' ? 'art/mail-hand.webp' : 'art/beast.webp'; await im.decode().catch(() => {}); await wait(d.kind == 'mail' ? 1500 : 60); if (K.view() != n || K.busy()) return;
    K.F().add(d.id); K.save(); const [x, y, h] = d.at, box = $('#set'), css = `left:${x / 10}%;top:${y / 14}%;height:${h / 14}%`;
    const e = cur = d.kind == 'mail' ? el(`<div class="dr-mail" style="${css}"><img src="art/mail-hand.webp" alt=""></div>`) : el(`<img class="dr-man ${d.near ? 'near' : ''} ${d.back ? 'back' : ''}" src="art/beast.webp" alt="" style="${css}">`);
    box.append(e); if (d.kind == 'mail') { S.fx('mail'); setTimeout(() => cur == e && S.fx('taps', { v: .5, n: 3 }), 2100); } else S.fx('breath', { v: .4, d: 3 });
    const t0 = performance.now(); e.tap = () => { if (performance.now() - t0 > 900) gone(e, d, d.kind == 'mail' ? 'mail' : 'shiver'); }; addEventListener('pointerdown', e.tap, true);
    await wait(d.kind == 'mail' ? 7000 : 6500); if (e.isConnected) gone(e, d, d.kind == 'mail' ? 'mail' : 'shiver'); else if (cur == e) { cur = null; removeEventListener('pointerdown', e.tap, true); }
  }
  // وسط الكلام: السطر اللي فيه جملة at في المشهد scene. بيرجّع دالة تشيله مع الدوسة اللي بعدها
  function line(id, text, doll, town) {
    const d = doll && next('behind', d => d.scene == id && text.includes(d.at)); if (!d) return; K.F().add(d.id); K.save();
    const v = k => +doll.style.getPropertyValue(k), h = v('--h'), e = town ? el('<div class="dr-face town"><img src="art/beast-face.webp" alt=""></div>') : el(`<div class="dr-face" style="left:${(v('--x') + h * .2) / 10}%;top:${(v('--y') - h * .86) / 14}%;height:${h * .42 / 14}%"><img src="art/beast-face.webp" alt=""></div>`);
    doll.before(e); setTimeout(() => e.isConnected && S.fx('breath', { v: .5, d: 3 }), 1800); return () => { e.classList.add('bye'); setTimeout(() => e.remove(), 250); };
  }
  // النوتة: سطر مكتوب بخط تاني. لو اتلمس، الحبر يسيح
  const page = () => { const d = next('page', () => 1); return d ? `<p class="dr-ink" data-dr="${d.id}">${esc(d.text)}</p>` : ''; };
  addEventListener('click', e => { const i = e.target.closest?.('.dr-ink'); if (!i || i.dataset.off) return; i.dataset.off = 1; const d = K.C().dread.find(d => d.id == i.dataset.dr); K.F().add(d.id); K.save(); S.fx('shiver'); if (!K.soft()) buzz(35); i.classList.add('bye'); setTimeout(() => i.remove(), 1700); say(d); }, true);
  return { room, line, page };
};
