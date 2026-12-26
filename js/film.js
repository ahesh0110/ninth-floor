/* الفيلم: مشاهد متحركة جوه اللعبة بنفس العرايس والأماكن. المشاهد نفسها مكتوبة في ملف القضية (endings.*.film).
   مشهد = { need?: [...], set: 'street' أو اسم رسمة الأوضة, night, nine, warm, cam: [[س، ص، تقريب]، [س، ص، تقريب]، ثواني],
            cast: { sami: [س، ص، طول، 'smile', { art, dim, hold: 'صورة اللي في إيده' }] }, props: [['lift', 'd'], ['note', 'n1', س، ص، 'كلام']],
            say: ['الراوي: ...', 'سامي (مبسوط): ...'], act: [[رقم السطر، تأخير بالثواني، مين، بيعمل إيه، ...]] }
   بيعمل إيه: go س ص ثواني | face وش | move حركة | dim شفافية ثواني | say صوت | cam س ص تقريب ثواني | fx صوت | cls كلاس | uncls كلاس
   و[رقم السطر، تأخير، 'flock'] بيعدّي سرب حمام في السما */
window.Film = K => {
  const { el, esc, S, L, doll, face, pose, emote, world } = K, wait = ms => new Promise(r => setTimeout(r, ms)), rnd = (a, b) => a + Math.random() * (b - a);
  let root, view, cam, sub, vw, vh, fs, B, cur, stop, next, timers = [], scene, N = 0;
  const later = (f, s) => timers.push(setTimeout(() => !stop && f(), s * 1000));
  const nap = s => new Promise(r => { let done = 0; const end = () => { if (done) return; done = 1; clearTimeout(t); next = null; r(); }, t = setTimeout(end, s * 1000); next = end; });
  // الكاميرا: نقطة في المشهد وتقريب، ومش بتطلع بره الرسمة أبدًا
  const fit = ([x, y, z]) => { z = Math.max(z, vw / (B[2] * fs), vh / (B[3] * fs)); const w = vw / (2 * fs * z), h = vh / (2 * fs * z); return [Math.min(B[0] + B[2] - w, Math.max(B[0] + w, x)), Math.min(B[1] + B[3] - h, Math.max(B[1] + h, y)), z]; };
  const tf = c => { const [x, y, z] = fit(c); return `translate(${vw / 2 - (x - B[0]) * fs * z}px,${vh / 2 - (y - B[1]) * fs * z}px) scale(${z})`; };
  function shoot(to, sec, from = cur) { cam.getAnimations().forEach(a => a.cancel()); cam.style.transform = tf(to); if (sec && !K.calm()) cam.animate([{ transform: tf(from) }, { transform: tf(to) }], { duration: sec * 1000, easing: 'cubic-bezier(.4,0,.3,1)' }); cur = to; }
  const iris = (open, s) => K.calm() ? wait(60) : view.animate([{ clipPath: `circle(${open ? 0 : 75}% at 50% 50%)` }, { clipPath: `circle(${open ? 75 : 0}% at 50% 50%)` }], { duration: s * 1000, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }).finished.catch(() => {});

  const PROP = {
    lift: () => { const im = 'url(art/entry-2.webp), url(art/entry-1.webp)', h = s => `<i class="gate ${s}"><b style="background-image:${im}"></b></i>`; return el(`<div class="p-lift"><u></u>${h('a')}${h('b')}</div>`); },
    note: (x, y, t, r = rnd(-9, 9)) => el(`<div class="p-note" style="--x:${x};--y:${y};--r:${r}deg">${esc(t)}</div>`),
    img: (x, y, src, w) => el(`<img class="p-img" src="art/${src}.webp" alt="" style="--x:${x};--y:${y};--w:${w}">`),
    paper: (n = 26) => { const d = el('<div class="p-fall"></div>'); for (let i = 0; i < n; i++) d.append(el(`<i style="left:${rnd(0, 100)}%;animation-delay:${rnd(-4, 1.5)}s;animation-duration:${rnd(3.4, 6)}s;--c:${['#dcdec3', '#e4d27b', '#547568', '#e3e4d5'][i % 4]}"></i>`)); return d; },
    eyes: (x, y, h) => el(`<img class="p-img p-dark" src="art/beast.webp" alt="" style="--x:${x};--y:${y};--h:${h}">`),
  };

  async function build(sh) {
    cam.replaceChildren(); scene = { a: {}, p: {} }; let host; const street = sh.set == 'street';
    if (street) { B = [-1150, -200, 3300, 2460]; host = world.cloneNode(true); host.className = (sh.nine ? 'nine lit ' : '') + 'fworld'; host.removeAttribute('style'); host.style.setProperty('--nt', sh.night ?? .1); for (const q of ['#hits', '#dollsBack', '#dollsFront', '#spots', '#lurker', '.dusk + #glow #lurker']) host.querySelector(q)?.replaceChildren(); host.querySelectorAll('button').forEach(b => b.tabIndex = -1);
      const dy = Math.max(0, sh.cam[0][1] - 500); host.querySelector('.sky').style.transform = `translateY(calc(var(--u) * ${dy * .5}))`; host.querySelector('.heaven').style.transform = `translateY(calc(var(--u) * ${dy * .5}))`; host.querySelectorAll('.city').forEach(c => c.style.transform = `translateY(calc(var(--u) * ${dy * .2}))`); scene.box = host.querySelector('#dollsFront'); }
    else { B = [0, 0, 1000, 1400]; host = el(`<div class="fset ${sh.warm ? 'warm' : ''} ${sh.cls || ''}">${(sh.one ? [1] : [1, 2, 3]).map(i => `<img class="l${i}" src="art/${sh.set}-${i}.webp" alt="">`).join('')}<div class="fbox"></div></div>`); scene.box = host.querySelector('.fbox'); }
    scene.host = host; view.dataset.set = sh.set; view.style.setProperty('--dusk', street ? 0 : sh.dark ?? 0);
    for (const [t, id, ...a] of sh.props || []) { const e = scene.p[id] = PROP[t](...a); (t == 'paper' ? view : scene.box).append(e); e.classList.add('prop'); }
    for (const [k, [x, y, h, m = 'calm', o = {}]] of Object.entries(sh.cast || {})) { const d = scene.a[k] = doll(k, x, y, h, '', o.art); d.tabIndex = -1; face(d, m); d.dataset.rest = m; if (o.dim != null) d.style.opacity = o.dim; if (o.z) d.style.zIndex = o.z; if (o.hold) { d.classList.add('holds'); d.querySelector('.puppet').append(el(`<img class="inhand" src="art/${o.hold}.webp" alt="">`)); } scene.box.append(d); }
    cam.append(host); cur = sh.cam[0]; shoot(cur, 0); await Promise.race([Promise.all([...host.querySelectorAll('.fset > img')].map(i => i.decode().catch(() => {}))), wait(2500)]);
  }
  function run([, , who, verb, ...a]) {
    if (who == 'cam') return shoot([verb, a[0], a[1]], a[2] ?? 3); if (who == 'fx') return S.fx(verb, a[0]); if (who == 'flock') return K.flock(view); if (who == 'set') return scene.host.classList[a[0] ? 'remove' : 'add'](...verb.split(' ')); if (who == 'night') return scene.host.style.setProperty('--nt', verb); if (who == 'dark') return view.style.setProperty('--dusk', verb);
    const d = scene.a[who] || scene.p[who]; if (!d) return;
    if (verb == 'go') { const [x, y, s = 2] = a; d.style.transition = `left ${s}s linear, top ${s}s linear, opacity .6s`; if (x != null) d.style.setProperty('--x', x); if (y != null) d.style.setProperty('--y', y); const p = d.querySelector('.puppet'); if (p && !K.calm()) p.animate([0, 1, 0, -1, 0].map((r, i) => ({ transform: `translateY(${i % 2 ? -1.6 : 0}%) rotate(${r * 3}deg)` })), { duration: 560, iterations: Math.max(1, Math.round(s / .56)) }); }
    if (verb == 'face') { face(d, a[0]); d.dataset.rest = a[0]; } if (verb == 'move') pose(d, a[0]); if (verb == 'dim') { d.style.transition = `opacity ${a[1] ?? 1.5}s`; d.style.opacity = a[0]; } if (verb == 'cls') d.classList.add(a[0]); if (verb == 'uncls') d.classList.remove(a[0]);
  }
  async function line(s, i, sh) {
    const l = L.line(K.C(), s); for (const a of sh.act || []) if (a[0] == i) later(() => run(a), a[1]);
    if ('cue' in l) { S.fx(l.cue.replace('!', ''), l.cue.endsWith('!') ? { wrong: 1 } : {}); return nap(1.3); }
    const c = K.C().characters[l.who], d = scene.a[l.who], text = L.plain(l.text).replace(/\n+/g, ' '), n = text.split(/\s+/).length, sec = c ? Math.max(1.9, n * .4 + 1) : Math.max(2.3, n * .42 + .9);
    sub.innerHTML = `<p class="${c ? 'ch' : ''}">${c ? `<b>${esc(c.short)}</b>` : ''}${esc(text)}</p>`; S.say(l.who, text, l.mood, c?.voice, `film-${sh.id}-${i}`);
    if (d) { face(d, l.mood); d.classList.add('talking'); pose(d, l.move); const t0 = performance.now(), span = Math.min(sec - .5, S.span(l.who, text, c.voice)) * 1000, mo = setInterval(() => { if (performance.now() - t0 > span || !d.isConnected) { clearInterval(mo); d.classList.remove('talking'); face(d, d.dataset.rest == 'calm' ? l.mood : d.dataset.rest); return; } K.frame(d, Math.random() < .55 ? (l.mood == 'shout' ? 'shout' : 'talk') : l.mood); }, 120); }
    await nap(sec); if (!stop) S.hush();
  }
  // بيرجّع true لو اتشاف للآخر
  async function play(shots, o = {}) {
    stop = false; const back = document.activeElement; root = el(`<section id="film" aria-label="فيلم النهاية"><div class="fv"><div class="fcam"></div><div class="fgrade"></div></div><div class="fsub" aria-live="polite"></div><div class="fbar"><button class="fskip">تخطّي الفيلم</button></div></section>`); document.querySelector('#app').append(root); view = root.querySelector('.fv'); cam = root.querySelector('.fcam'); sub = root.querySelector('.fsub');
    const size = () => { vw = view.clientWidth; vh = view.clientHeight; fs = Math.max(vw / 1000, vh / 1700); root.style.setProperty('--fs', fs + 'px'); if (cur && B) shoot(cur, 0); }; cur = null; size(); addEventListener('resize', size);
    let skip; const skipped = new Promise(r => skip = r); root.querySelector('.fskip').onclick = e => { e.stopPropagation(); S.fx('page'); stop = true; next?.(); skip(); }; root.onclick = () => next?.(); const key = e => { if (e.key == 'Escape') root?.querySelector('.fskip').click(); else if ([' ', 'Enter', 'ArrowLeft'].includes(e.key) && !e.target.closest?.('.fskip')) { e.preventDefault(); next?.(); } }; addEventListener('keydown', key);
    const run1 = async () => { for (const [n, sh] of shots.entries()) { sh.id ??= n; view.querySelectorAll('.p-fall').forEach(x => x.remove()); await build(sh); if (stop) return; for (const a of sh.act || []) if (a[0] < 0) later(() => run(a), a[1]); if (sh.cam[1]) shoot(sh.cam[1], sh.cam[2] || 6); iris(true, .8); await nap(sh.lead ?? .9); for (const [i, s] of (sh.say || []).entries()) { if (stop) return; await line(s, i, sh); } if (stop) return; sub.innerHTML = ''; await nap(sh.hold ?? .8); if (stop) return; await iris(false, .6); timers.forEach(clearTimeout); timers = []; }
      if (o.title && !stop) { cam.replaceChildren(); view.getAnimations().forEach(a => a.cancel()); view.append(el(`<div class="fend"><small>النهاية</small><h2>${esc(o.title)}</h2></div>`)); S.fx('stamp'); await nap(3.4); } };
    await Promise.race([run1(), skipped]); const full = !stop; stop = true; timers.forEach(clearTimeout); timers = []; S.hush(); removeEventListener('resize', size); removeEventListener('keydown', key); if (!K.calm()) await root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: 'forwards' }).finished.catch(() => {}); root.remove(); cur = null; back?.focus?.({ preventScroll: true }); return full;
  }
  return { play };
};
