// الكلمة المتلونة بتتحرك كأنها حبر حي: بتترسم مرة، وبعدين كل عمود فيها يتحرك لوحده، فالحروف العربي تفضل ماسكة في بعض.
// لو الرسم ما اشتغلش، الكلمة العادية بتفضل باينة بلونها.
window.Ink = (() => {
  const PAD = .75, touch = matchMedia('(pointer: coarse)').matches; // الموبايل: نص الدقة ونص السرعة، والعين ما بتاخدش بالها
  let running = false, was = 0;

  const kind = w => ['sk', 'joy', 'rage', 'sad'].find(k => w.classList.contains(k)) || 'wv';

  function prepare(w) {
    const b = w.querySelector('.base'), c = w.querySelector('canvas'), cs = getComputedStyle(b);
    const em = parseFloat(cs.fontSize), W = b.offsetWidth, H = b.offsetHeight;
    if (!W) return null;
    const q = Math.min(touch ? 2 : 3, window.devicePixelRatio || 1), src = document.createElement('canvas');
    src.width = c.width = Math.ceil((W + em * PAD * 2) * q);
    src.height = c.height = Math.ceil((H + em * PAD * 2) * q);
    c.style.width = c.width / q + 'px';
    c.style.height = c.height / q + 'px';
    c.style.left = c.style.top = -em * PAD + 'px';
    const g = src.getContext('2d');
    g.scale(q, q);
    g.font = `${cs.fontWeight} ${em}px ${cs.fontFamily}`;
    g.direction = 'rtl';
    g.textAlign = 'center';
    g.fillStyle = cs.color;
    const m = g.measureText(b.textContent), up = m.fontBoundingBoxAscent, down = m.fontBoundingBoxDescent;
    const base = em * PAD + (H - up - down) / 2 + up;
    g.fillText(b.textContent, em * PAD + W / 2, base);
    b.style.opacity = 0;
    w.ink = { src, g: c.getContext('2d'), em: em * q, base: base * q, kind: kind(w), from: w.offsetLeft / em };
    return w.ink;
  }

  const noise = (n, s) => { const v = Math.sin(n * 127.1 + s) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };

  function draw(o, t) {
    const { src, g, em, base } = o, W = src.width, H = src.height, step = Math.max(1, Math.round(em / (touch ? 16 : 34)));
    const shake = { sk: [22, .055], rage: [30, .085] }[o.kind], beat = shake ? Math.floor(t * shake[0]) : 0;
    const jx = shake ? noise(beat, 1) * shake[1] * em : 0, jy = shake ? noise(beat, 7) * shake[1] * em : 0;
    g.clearRect(0, 0, W, H);
    for (let x = 0; x < W; x += step) {
      const u = (W - x) / em - o.from;
      let y = 0, tall = 1;
      if (o.kind === 'wv') y = Math.sin(u * 1.75 - t * 4.6) * .21;
      else if (o.kind === 'sk') y = Math.sin(u * 3.1 - t * 13) * .1;
      else if (o.kind === 'joy') y = -.42 * Math.max(0, Math.sin(u * 1.5 - t * 5.4)) ** 2;
      else if (o.kind === 'rage') tall = 1.12 + .2 * Math.sin(u * 2.4 - t * 21);
      else { const s = .5 + .5 * Math.sin(u * 1.25 - t * 2); y = .27 * s; g.globalAlpha = 1 - .42 * s; }
      g.drawImage(src, x, 0, step, H, x + jx, (y - .04) * em + jy + base * (1 - tall), step, H * tall);
    }
    g.globalAlpha = 1;
  }

  function tick(ms) {
    const all = document.querySelectorAll('.w.cut');
    running = all.length > 0;
    if (!running) return;
    if (touch && ms - was < 30) return requestAnimationFrame(tick);
    was = ms;
    for (const w of all) {
      const o = w.ink || prepare(w);
      if (o && w.classList.contains('on')) draw(o, ms / 1000);
    }
    requestAnimationFrame(tick);
  }

  return { start() { if (!running) { running = true; requestAnimationFrame(tick); } } };
})();
