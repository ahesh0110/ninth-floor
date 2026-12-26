/* حمام الغية: سرب بيعدّي قدام العمارة كل ٣ دقايق لما الدنيا تبقى صبح. مرسوم ورق مقصوص، وبيتشال من الصفحة أول ما يعدّي.
   عايز تغيّر الوقت؟ EVERY تحت بالمللي ثانية. وتقدر تشوفه في أي وقت من الكونسول: Game.pigeons() */
window.Birds = K => {
  const { el, S } = K, EVERY = 180e3, rnd = (a, b) => a + Math.random() * (b - a);
  // جسم، جناح، رقبة: أبيض، زاجل رمادي، بني مبرقش، أسود بديل أبيض
  const KINDS = [['#f3ead6', '#e0d3b8', '#f3ead6'], ['#8f9aa3', '#6d7882', '#4b7568'], ['#b98a62', '#8e5f3e', '#e8d7b5'], ['#3a4048', '#262b33', '#547568'], ['#f3ead6', '#8f9aa3', '#6d7882']];
  const bird = ([a, w, n], size) => { const far = 'M36 27 L44 5 L55 1 L60 9 L56 27 Z', near = 'M33 29 L38 7 L50 -3 L58 4 L60 15 L55 31 Z'; return el(`<svg class="pgn" viewBox="0 -8 96 62" style="width:${size}px" aria-hidden="true"><path class="wf" d="${far}" fill="${w}"/><path d="M4 24 L22 23 L40 21 L60 20 L70 15 L80 15 L85 21 L78 28 L64 37 L42 38 L24 32 L3 33 L9 29 Z" fill="${a}"/><path d="M66 17 L72 13 L81 14 L86 20 L79 27 L69 28 Z" fill="${n}"/><path d="M84 19 L93 22 L84 24 Z" fill="#d99038"/><circle cx="79" cy="19" r="1.9" fill="#a64838"/><path class="wn" d="${near}" fill="${w}"/></svg>`); };
  let last = 0, on = 0;
  function fly(host, o = {}) { if (on) return; on = 1; const W = host.clientWidth, H = host.clientHeight, dir = o.dir || (Math.random() < .5 ? 1 : -1), sec = o.sec || 9, n = W < 600 ? 9 : 13, box = el('<div class="flock" aria-hidden="true"></div>'), sz = Math.max(40, Math.min(66, W * .125)), y0 = H * (o.y || .3), wide = sz * 6.4;
    for (let i = 0; i < n; i++) { const b = bird(KINDS[Math.random() * KINDS.length | 0], sz * rnd(.78, 1.12)), row = i % 2 ? 1 : -1, back = Math.ceil(i / 2), wrap = el('<i></i>'); wrap.style.cssText = `left:${wide - back * sz * rnd(.85, 1.2) - sz}px;top:${row * back * sz * rnd(.28, .46) + rnd(-6, 6)}px;--f:${rnd(.2, .27).toFixed(3)}s;--d:${-rnd(0, .3).toFixed(2)}s;--b:${rnd(1.5, 2.4).toFixed(2)}s`; wrap.append(b); box.append(wrap); }
    box.style.width = wide + 'px'; host.append(box); S.fx('flock', { d: sec, dir }); const from = -wide - 20, to = W + 20, at = k => from + (to - from) * k, X = x => dir > 0 ? x : W - wide - x, pts = [[0, 0], [.3, -.05], [.62, -.03], [1, -.15]];
    const a = box.animate(pts.map(([k, y]) => ({ offset: k, transform: `translate3d(${X(at(k))}px,${y0 + y * H}px,0) scaleX(${dir}) rotate(${-4 - k * 5}deg)` })), { duration: sec * 1000, easing: 'linear', fill: 'both' }); a.onfinish = a.oncancel = () => { box.remove(); on = 0; }; }
  setInterval(() => { if (!K.morning()) { last = 0; return; } last ||= performance.now() - EVERY + 9000; if (performance.now() - last < EVERY || !K.free() || document.hidden) return; last = performance.now(); fly(K.town); }, 3000);
  return fly;
};
