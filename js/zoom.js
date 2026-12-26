/* الزوم: صباعين في أي مكان (أو Ctrl وبكرة الماوس على الكمبيوتر). بيتشرح في التعليم، ومن غير زراير على الشاشة. في الشارع بيكبّر العمارة نفسها، وجوه الأوضة بيكبّر المشهد وتقدر تسحبه بصباع واحد.
   وقت الحركة بنكبّر الصورة بس (خفيف على الموبايل)، ولما تسيب بنعيد الرسم بالمقاس الجديد عشان يفضل واضح */
window.Zoom = K => {
  const { town, scroll, world, stage, set } = K, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mid = t => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2], gap = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  let z = 1, rz = 1, tx = 0, ty = 0, p = null, pan = null, moving = 0;
  const min = () => clamp(K.fit() / K.base(), .3, 1), max = () => Math.max(1.6, Math.min(2.2, 1.05 / K.base()));
  const marks = () => { town.classList.toggle('far', far()); };
  const far = () => z < .8 && z * K.base() < .42;
  /* الشارع */
  const at = (sx, sy) => { const u = K.U(); return [(scroll.scrollLeft + sx - world.clientWidth / 2) / u + 500, (scroll.scrollTop + sy - K.top()) / u]; };
  function commit(nz, [x, y], sx, sy) { z = clamp(nz, min(), max()); if (z < min() * 1.04) { z = min(); x = 500; sx = innerWidth / 2; y = 158; sy = K.head(); } world.style.transform = ''; world.style.transition = ''; world.style.willChange = ''; K.layout(); const u = K.U(); scroll.scrollLeft = world.clientWidth / 2 + (x - 500) * u - sx; scroll.scrollTop = K.top() + y * u - sy; marks(); K.save(z); }
  function preview(k, sx, sy, fx, fy) { world.style.transformOrigin = `${scroll.scrollLeft + fx}px ${scroll.scrollTop + fy}px`; world.style.transform = `translate(${sx - fx}px,${sy - fy}px) scale(${k})`; }
  function glide(nz, sx = innerWidth / 2, sy = innerHeight * .45) { nz = clamp(nz, min(), max()); if (moving || Math.abs(nz - z) < .004) return; const w = at(sx, sy); if (K.calm()) return commit(nz, w, sx, sy); moving = 1; world.style.willChange = 'transform'; preview(1, sx, sy, sx, sy); world.getBoundingClientRect(); world.style.transition = 'transform .24s cubic-bezier(.3,.7,.3,1)'; preview(nz / z, sx, sy, sx, sy); setTimeout(() => { moving = 0; commit(nz, w, sx, sy); }, 250); }
  /* الأوضة: scale و translate لوحدهم، عشان ما يتخانقوش مع قربة الكاميرا في الكلام */
  const base = () => { const r = stage.getBoundingClientRect(), o = getComputedStyle(set).transformOrigin.split(' ').map(parseFloat); return [r, r.left + set.offsetLeft + o[0], r.top + set.offsetTop + o[1]]; };
  function put(smooth) { const [r, ox, oy] = base(), w = set.offsetWidth, h = set.offsetHeight, L = r.left + set.offsetLeft, T = r.top + set.offsetTop, left = ox + rz * (L - ox), top = oy + rz * (T - oy); if (rz <= 1.01) { rz = 1; tx = ty = 0; } else { tx = clamp(tx, r.right - left - w * rz, r.left - left); const lo = r.bottom - top - h * rz, hi = r.top - top; ty = clamp(ty, Math.min(lo, hi), Math.max(lo, hi)); }
    set.style.transition = smooth && !K.calm() ? 'scale .24s, translate .24s, transform .7s' : 'transform .7s'; set.style.scale = rz == 1 ? '' : rz; set.style.translate = tx || ty ? `${tx}px ${ty}px` : ''; marks(); }
  function room(nz, sx, sy, smooth, from = [rz, tx, ty], fx = sx, fy = sy) { const [r, ox, oy] = base(); sx ??= fx = r.left + r.width / 2; sy ??= fy = r.top + r.height * .45; const x = (fx - ox - from[1]) / from[0], y = (fy - oy - from[2]) / from[0]; rz = clamp(nz, 1, 2.6); tx = sx - ox - x * rz; ty = sy - oy - y * rz; put(smooth); }
  const inTown = () => K.view() == 'town', step = d => { if (K.locked()) return; inTown() ? glide(d > 0 ? Math.max(z * 1.35, far() ? 1 : 0) : z / 1.35 < min() * 1.15 ? min() : z / 1.35) : room(rz * (d > 0 ? 1.35 : 1 / 1.35), null, null, true); };
  for (const host of [scroll, stage]) {
    host.addEventListener('touchstart', e => { if (K.locked() || moving) return; if (e.touches.length == 2) { K.drop(); pan = null; const m = mid(e.touches); p = { g: gap(e.touches), m, last: m, k: 1, w: inTown() && at(...m), from: [rz, tx, ty] }; if (p.w) { world.style.willChange = 'transform'; } } else if (e.touches.length == 1 && host == stage && rz > 1 && !e.target.closest('.doll, .lifts')) pan = { x: e.touches[0].clientX, y: e.touches[0].clientY, tx, ty }; }, { passive: true });
    host.addEventListener('touchmove', e => { if (p && e.touches.length > 1) { if (e.cancelable) e.preventDefault(); p.last = mid(e.touches); const k = gap(e.touches) / p.g; if (p.w) { p.k = clamp(k, min() / z * .94, max() / z * 1.04); if (!p.q) p.q = requestAnimationFrame(() => { if (p?.w) { p.q = 0; preview(p.k, ...p.last, ...p.m); } }); } else room(p.from[0] * k, ...p.last, false, p.from, ...p.m); }
      else if (pan) { const dx = e.touches[0].clientX - pan.x, dy = e.touches[0].clientY - pan.y; if (!pan.on && Math.hypot(dx, dy) < 8) return; pan.on = 1; if (e.cancelable) e.preventDefault(); tx = pan.tx + dx; ty = pan.ty + dy; put(); } }, { passive: false });
    for (const n of ['touchend', 'touchcancel']) host.addEventListener(n, e => { pan = null; if (p && e.touches.length < 2) { const q = p; p = null; cancelAnimationFrame(q.q); if (q.w) commit(z * q.k, q.w, ...q.last); K.eat(); } }, { passive: true });
  }
  // في الورق والدوسيه والكلام: نفس حركة الصباعين بتكبّر الخط
  let tz = null; document.addEventListener('touchstart', e => { tz = e.touches.length == 2 && e.target.closest?.('#dlg, #veil, #foot, #panel') ? { g: gap(e.touches), v: K.text() } : null; }, { passive: true });
  document.addEventListener('touchmove', e => { if (tz && e.touches.length == 2) { if (e.cancelable) e.preventDefault(); K.text(clamp(Math.round(tz.v * gap(e.touches) / tz.g * 20) / 20, .9, 1.4)); } }, { passive: false }); document.addEventListener('touchend', () => { if (tz) { tz = null; K.eat(); K.text(K.text(), 1); } }, { passive: true });
  document.addEventListener('gesturestart', e => e.preventDefault()); // سفاري: من غير زوم الصفحة نفسها، عشان الزراير ما تهربش برّه الشاشة
  let rolled = 0; addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); const d = e.deltaY < 0 ? 1 : -1, t = performance.now(); if (t - rolled < 120) return; rolled = t; if (e.target.closest?.('#dlg, #veil, #foot, #panel')) K.text(clamp(Math.round((K.text() + d * .05) * 20) / 20, .9, 1.4), 1); else step(d); }, { passive: false });
  // العمارة كلها باينة وصغيرة: أول دوسة بتقرّبك من المكان بدل ما تفتح حاجة بالغلط
  scroll.addEventListener('click', e => { if (!far() || K.locked() || K.picking() || !e.detail) return; e.stopPropagation(); e.preventDefault(); const w = at(e.clientX, e.clientY), nz = 1; moving = 0; const sx = e.clientX, sy = e.clientY; glide(nz, sx, sy); }, true);
  addEventListener('resize', () => { z = clamp(z, min(), max()); marks(); });
  return { get z() { return z; }, get room() { return rz; }, get busy() { return !!p || moving; }, set: v => { z = clamp(v || 1, min(), max()); marks(); }, calm: smooth => { if (rz == 1 && !tx && !ty) return marks(); rz = 1; put(smooth); }, marks, step };
};
