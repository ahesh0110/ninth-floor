/* السما ماشية مع ساعة اللعبة: القمر بيقطع السما، والشبابيك بتنام واحد واحد، والليل بيغمق لحد تلاتة ونص، وبعدها الفجر بيطلع بالراحة.
   الدقايق محسوبة من ١٢ الضهر: ١١:٤٠ م = ٧٠٠، و٣:١٧ ص = ٩١٧، و٦ الصبح = ١٠٨٠. عايز تغيّر لون ساعة معينة؟ عدّل سطرها في KEY */
window.Sky = (() => {
  // [الدقيقة، ضلمة الليل، أربع ألوان للسما من فوق لتحت، نور البيوت، نور المدينة]
  const KEY = [
    [690, .5, '#17233a', '#2b3b57', '#4c5570', '#8d6f73', 1, 1],
    [760, .62, '#121c30', '#223150', '#3b4762', '#6d5f70', .82, .9],
    [830, .74, '#0d1627', '#1a2742', '#2e3c55', '#4f5266', .58, .7],
    [900, .86, '#090f1c', '#131d33', '#233047', '#3b4458', .4, .5],
    [917, .88, '#0a1220', '#14223a', '#25364e', '#40506a', .4, .5],
    [950, .74, '#142443', '#27436a', '#4d6d8c', '#7d93a0', .46, .45],
    [985, .5, '#2b4a74', '#5b7ea0', '#9db1b4', '#d3bfa6', .5, .3],
    [1020, .26, '#5d86a8', '#93b2bd', '#d6cdb0', '#edcf96', .3, .12],
    [1080, .08, '#86acc0', '#b7cdcb', '#e6dcb6', '#f2dba0', 0, 0]];
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mixc = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join()})`; }, lerp = (a, b, t) => a + (b - a) * t;
  function at(m) { let i = 1; while (i < KEY.length - 1 && KEY[i][0] < m) i++; const a = KEY[i - 1], b = KEY[i], t = Math.max(0, Math.min(1, (m - a[0]) / (b[0] - a[0]))); return { nt: lerp(a[1], b[1], t), sky: [2, 3, 4, 5].map(n => mixc(a[n], b[n], t)), win: lerp(a[6], b[6], t), city: lerp(a[7], b[7], t) }; }
  // القمر: طالع من يمين العمارة، فوقها في نص الليل، ونازل شمال قبل الفجر
  const moon = m => { const t = Math.max(0, Math.min(1.25, (m - 690) / 260)); return [lerp(330, -620, t), 300 - Math.sin(Math.min(1, t) * Math.PI) * 225 + Math.max(0, t - 1) * 500, 1 - Math.max(0, Math.min(1, (m - 960) / 40))]; };
  let was = '';
  function set(world, m, nt) { const s = at(m), [x, y, o] = moon(m), k = [m | 0, nt].join(); if (was == k && world.dataset.sky == k) return s; was = world.dataset.sky = k; const v = (n, q) => world.style.setProperty(n, q); v('--nt', (nt ?? s.nt).toFixed(3)); s.sky.forEach((c, i) => v('--k' + i, c)); v('--win', s.win.toFixed(2)); v('--cit', s.city.toFixed(2)); v('--mx', x.toFixed(0)); v('--my', y.toFixed(0)); v('--mo', o.toFixed(2)); v('--sun', Math.max(0, Math.min(1, (m - 975) / 70)).toFixed(2)); return s; }
  return { at, set, moon };
})();
