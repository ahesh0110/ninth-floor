/* الحياة: كل شخصية بتعمل حاجتها، والجيران بيزوروا بعض ويتكلموا، وانت بتسمعهم من بعيد.
   الشغل في jobs جوه ملف القضية، والكلام في chats: { id, ch: [من، لحد], who: [اللي بيروح، اللي واقف], lines: [...], tie: 'اللي عرفته' } */
window.Life = K => {
  const { el, esc, S, L, face, pose, rich, world, set } = K, U = 'var(--u)', rnd = (a, b) => a + Math.random() * (b - a), wait = ms => new Promise(r => setTimeout(r, ms)), pick = a => a[Math.random() * a.length | 0];
  // حركة كل شغلانة: دراع، راس، جسم [زوايا/إزاحة، المدة]. وفي puff اللي بيطلع منها
  const JOB = {
    sweep: { arm: [[4, -12, 4], 1500], body: [['-1.2% 0', '1.6% 0', '-1.2% 0'], 1500], puff: 'dust', prop: 'broom' }, stir: { arm: [[0, -9, 5, -7, 0], 1500], head: [[0, 3, 0], 3000], puff: 'steam' },
    snip: { arm: [[0, -16, -6, -16, 0, 0, 0], 1700], head: [[0, 5, 5, 0], 3400], puff: 'scrap' }, write: { arm: [[0, -3, 2, -3, 1, -2, 0, 0], 900], head: [[4, 7, 4, -6, 4], 5200] },
    dance: { body: [['0 0', '1.5% -1.6%', '0 0', '-1.5% -1.6%', '0 0'], 1080], arm: [[0, -26, 0, -14, 0], 1080], head: [[-5, 5, -5], 1080], puff: 'note' }, conduct: { arm: [[-8, -40, -12, -30, -8], 2200], head: [[-3, 4, -3], 2200], puff: 'note' },
    water: { body: [['0 0', '0 .8%', '0 0'], 2400], head: [[0, 6, 6, -7, 0], 6000], puff: 'drop', prop: 'can' }, pose: { arm: [[0, -18, -18, 0, 0], 6000], head: [[0, -7, -7, 3, 0], 6000], body: [['0 0', '.8% 0', '0 0'], 6000], puff: 'star' },
    bead: { head: [[0, 4, 0], 2300], body: [['0 0', '0 .7%', '0 0'], 2300] }, serve: { arm: [[0, -7, 0], 1900], head: [[-5, 5, 5, -5], 5000], puff: 'steam' }, guard: { head: [[-9, -9, 9, 9, -9], 6400], body: [['0 0', '1.2% 0', '0 0'], 6400] },
    fold: { head: [[0, 6, -4, 0], 3600], body: [['0 0', '-1% .5%', '1% 0', '0 0'], 3600] }, count: { head: [[-10, -10, -3, -3, 5, 5, 11, 11, -10], 5400], puff: 'num', prop: 'ball' }, still: { head: [[0, 0, 0, -9, -9, 0, 0], 14000] },
    care: { arm: [[0, -14, -14, 0, 0], 4200], head: [[0, 7, 7, 0, 0], 4200] }, fix: { arm: [[0, -5, 3, -6, 2, 0, 0, 0], 800], head: [[3, 8, 3], 3000], puff: 'spark' }, wait: { head: [[-6, 6, 6, -6], 5200] } };
  const INK = '#1c1310', PROP = {
    broom: `<svg viewBox="0 0 60 200" style="left:-3%;top:52%;width:20%"><path d="M42 2L30 150" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M42 4L31 146" stroke="#b58a52" stroke-width="4" stroke-linecap="round"/><path d="M20 140L42 142L56 196L4 194Z" fill="#d99038" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M22 154L16 192M30 154L30 193M38 154L44 194" stroke="${INK}" stroke-width="2.4"/></svg>`,
    can: `<svg viewBox="0 0 130 90" style="left:-6%;top:47%;width:36%"><path d="M58 28H110V80H58Z" fill="#547568" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M60 62L14 26L4 34L58 78Z" fill="#6b9082" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M66 28Q84 -8 104 28" fill="none" stroke="${INK}" stroke-width="6"/></svg>`,
    ball: `<svg class="kick" viewBox="0 0 60 60" style="left:74%;top:88%;width:20%"><circle cx="30" cy="30" r="25" fill="#5d9a62" stroke="${INK}" stroke-width="5"/><path d="M12 20Q30 34 50 16M14 44Q30 28 48 44" fill="none" stroke="${INK}" stroke-width="3.4"/></svg>` };
  const PUFF = { dust: [8, 97, '-2.4em .2em'], steam: [22, 60, '.3em -3em'], scrap: [12, 74, '-.6em 2.4em'], note: [70, 22, '1.6em -3em'], drop: [-4, 53, '-.5em 5em'], star: [76, 30, '.8em -1.4em'], num: [50, 10, '0 -1.8em'], spark: [70, 52, '1em 1.4em'] };
  const seen = new WeakSet, eye = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); for (const a of e.target.jobs || []) e.isIntersecting && up(e.target) ? a.play() : a.pause(); if (isLite() && !awake.size) shift(); }), { rootMargin: '40px' });
  // الموبايل: تلاتة بس بيتحركوا في نفس الوقت، وكل شوية الدور بييجي على غيرهم
  const cl = document.documentElement.classList, isLite = () => cl.contains('lite'), many = () => cl.contains('q1') ? 1 : 3, awake = new Set, shelf = () => { const s = document.querySelector('#start'); return s && !s.hidden && !s.classList.contains('cover'); }, up = d => !shelf() && (!isLite() || awake.has(d.dataset.k)); let nextUp = 0;
  function shift() { if (!isLite() || document.hidden || now || document.querySelector('.drags')) return; const all = [...document.querySelectorAll(town() ? '#dollsFront .doll, #dollsBack .doll' : '#set .doll')], ks = [...new Set(all.filter(d => seen.has(d) && d.jobs?.length).map(d => d.dataset.k))]; awake.clear(); for (let i = 0; i < Math.min(many(), ks.length); i++) awake.add(ks[(nextUp + i) % ks.length]); nextUp += many(); for (const d of all) for (const a of d.jobs || []) seen.has(d) && up(d) ? a.play() : a.pause(); }
  setInterval(shift, 5200);
  // حركة بتتعمل وقت الحاجة بس وبتقف عند آخر اللفة. الحركة الموقوفة بتفضل واخدة طبقة على كارت الشاشة، فعلى الموبايل بنشيلها خالص
  function lazy(x, prop, f, ms) {
    let a = null; const drop = () => { a?.cancel(); a = null; };
    return { cancel: drop,
      play() { if (a) return a.effect.updateTiming({ iterations: Infinity }); a = x.animate(f.map(v => ({ [prop]: prop == 'rotate' ? v + 'deg' : v })), { duration: ms, iterations: Infinity, easing: 'ease-in-out', id: 'job' }); a.onfinish = () => { a = null; }; },
      pause() { if (!a) return; if (!seen.has(x.closest('.doll'))) return drop(); a.effect.updateTiming({ iterations: Math.ceil((a.currentTime || 0) / ms) || 1 }); } }; }
  let cnt = 0, now = null, last = 0, lastId = '', turn = 0;
  const C = () => K.C(), G = () => K.G(), town = () => K.view() == 'town', dolls = k => [...document.querySelectorAll(`${town() ? '#dolls, #dollsBack' : '#set'}`)].flatMap(h => [...h.querySelectorAll(`.doll[data-k="${k}"]`)]);
  const uniq = a => [...new Set(a)];

  // كل ما الشارع أو الأوضة يترسموا من جديد
  function dress() {
    stop(); eye.disconnect(); awake.clear(); if (K.calm() || !C()?.jobs) return;
    for (const d of document.querySelectorAll(town() ? isLite() ? '#dollsFront .doll' : '#dollsFront .doll, #dollsBack .doll' : '#set .doll')) {
      const k = d.dataset.k, J = C().jobs[k], home = G().pos[k] == C().characters[k].home, j = JOB[home && J ? J[0] : k == 'karim' ? 'still' : 'wait']; d.job = j; d.jobs?.forEach(a => a.cancel()); d.jobs = [];
      const go = (sel, prop, [f, ms]) => d.querySelectorAll(sel).forEach(x => { if (isLite()) return d.jobs.push(lazy(x, prop, f, ms)); const a = x.animate(f.map(v => ({ [prop]: prop == 'rotate' ? v + 'deg' : v })), { duration: ms, iterations: Infinity, easing: 'ease-in-out', id: 'job' }); a.currentTime = (k.charCodeAt(0) * 97 + k.length * 331) % ms; a.pause(); d.jobs.push(a); });
      if (j.arm) go('.puppet .arm', 'rotate', j.arm); if (j.head) go('.puppet .head', 'rotate', j.head); if (j.body && !(isLite() && d.classList.contains('in'))) go('.puppet', 'translate', j.body);
      if (j.prop && !d.closest('#dollsBack') && !d.querySelector('.held')) { const p = el(`<span class="held">${PROP[j.prop]}</span>`); d.querySelector('.puppet').append(p); }
      eye.observe(d);
    }
  }
  function puff(d) { const t = d.job?.puff; if (!t || d.closest('#dollsBack')) return; const [x, y, to] = PUFF[t], e = el(`<i class="wisp w-${t}" aria-hidden="true" style="left:${x + rnd(-5, 5)}%;top:${y}%;--to:${to}"></i>`); if (t == 'num') { cnt = cnt % 9 + 1; e.textContent = K.AR(cnt); } if (t == 'note') e.textContent = pick(['♪', '♫']); e.style.fontSize = d.offsetHeight / 13 + 'px'; d.append(e); setTimeout(() => e.replaceWith(), 1700); }
  let beat = 0; setInterval(() => { if (cl.contains('q1') || (isLite() && beat++ % 2) || !K.free() || K.calm() || document.hidden) return; const ds = [...document.querySelectorAll(town() ? '#dollsFront .doll' : '#set .doll')].filter(d => seen.has(d) && up(d) && !d.classList.contains('walk') && d.job?.puff); if (ds.length) puff(ds[turn++ % ds.length]); }, 640);

  /* ── الكلام اللي بينهم ── */
  const spot = d => ['--x', '--y', '--h'].map(n => +d.style.getPropertyValue(n));
  const fits = c => { const ch = G().ch; if (ch < c.ch[0] || ch > (c.ch[1] || c.ch[0]) || !c.who.every(K.alive) || c.id == lastId) return 0; const [a, b] = c.who, P = C().places, fl = k => P[G().pos[k]]?.floor; if (fl(a) == 9 || fl(b) == 9) return 0;
    if (town()) { if (!dolls(a)[0] || !dolls(b)[0]) return 0; const on = uniq([a, b].flatMap(dolls)).filter(d => seen.has(d)).length; return on ? (fl(a) == 1 && fl(b) == 1 || on > 1 ? 2 : 0) : 0; }
    return fl(b) == K.view() && dolls(b)[0] ? 2 : 0; };
  const ok = () => now && !now.off && K.free() && !document.hidden;
  const nap = async ms => { const t = performance.now(); while (performance.now() - t < ms) { if (!ok() || now.next) { if (now) now.next = 0; return; } await wait(70); } };
  function stop() { const n = now; if (!n) return; n.off = 1; now = null; n.bits?.forEach(b => b.remove()); if (n.mo) { document.querySelector('#town').classList.remove('cut'); S.quiet(1, .6); document.querySelectorAll('#dolls .doll, #dollsBack .doll').forEach(d => { d.classList.remove('lookup', 'talking'); face(d, d.dataset.k == 'karim' ? 'side' : 'calm'); (d.jobs || []).forEach(a => seen.has(d) && up(d) && a.play()); }); } document.querySelector('#town').classList.remove('gabbing'); S.hush(); document.querySelectorAll('.gab').forEach(x => x.remove()); document.querySelectorAll('.guest').forEach(x => x.remove()); for (const d of n.ds) { d.classList.remove('walk', 'talking', 'mirror'); d.style.transition = ''; if (n.at.has(d)) d.style.setProperty('--x', n.at.get(d)[0]), d.style.setProperty('--y', n.at.get(d)[1]); if (d.isConnected) { pose(d); face(d, d.dataset.k == 'karim' && town() ? 'side' : 'calm'); } } }
  async function walk(ds, x, y) { const [x0, y0] = spot(ds[0]), s = Math.min(6.5, Math.max(.6, Math.abs(x - x0) / (town() ? 190 : 330))); for (const d of ds) { d.classList.add('walk'); d.classList.toggle('mirror', x < x0); void d.offsetWidth; d.style.transition = `left ${s}s linear, top ${s}s linear`; d.style.setProperty('--x', x); d.style.setProperty('--y', y); d.querySelectorAll('.puppet').forEach(p => p.animate([0, 1, 0, -1, 0].map((r, i) => ({ rotate: `${r * 2.6}deg`, translate: `0 ${i % 2 ? -1.5 : 0}%` })), { duration: 540, iterations: Math.max(1, Math.round(s / .54)), id: 'step' })); } const t = performance.now(); while (performance.now() - t < s * 1000 && ok()) await wait(70); ds.forEach(d => d.classList.remove('walk')); }
  function gab(d, l, name) { document.querySelectorAll('.gab').forEach(x => x.remove()); const [x, y, h] = spot(d), k = town() ? U : 'var(--s)', p = el(`<button class="puffy paper gab s-${l.mood}" style="left:calc(${k} * ${x});top:calc(${k} * ${y - h * .97})"><b>${esc(name)}</b>${rich(l.text).replace(/class="w/g, 'class="w on')}</button>`); p.onclick = e => { e.stopPropagation(); if (now) now.next = 1; }; (town() ? document.querySelector('#dolls') : set).append(p); const q = p.offsetParent.getBoundingClientRect(), cx = q.left + p.offsetLeft, w = p.offsetWidth / 2 + 8, top = (town() ? 88 : 70) - (q.top + p.offsetTop - p.offsetHeight); p.style.marginLeft = (cx < w ? w - cx : cx > innerWidth - w ? innerWidth - w - cx : 0) + 'px'; if (top > 0) p.style.marginTop = top + 'px'; document.querySelector('#town').classList.add('gabbing'); return p; }
  async function chat(c) {
    const [a, b] = c.who, n = now = { ds: [], at: new Map, off: 0, next: 0 }; lastId = c.id; let A = dolls(a), B = dolls(b), guest = 0; if (!B[0] || town() && !A[0]) { now = null; return; } const near = town() ? 78 : 235;
    if (!town() && !A[0]) { const [bx, by, bh] = spot(B[0]), side = bx > 500 ? -170 : 1170, d = K.doll(a, side, Math.min(1330, by + 26), bh); d.classList.add('guest'); d.tabIndex = -1; d.style.zIndex = 5; set.append(d); A = [d]; guest = side; }
    n.ds = [...A, ...B]; for (const d of n.ds) n.at.set(d, spot(d)); const home = spot(A[0]), to = spot(B[0]), P = C().places, meet = guest || town() && P[G().pos[a]].floor == 1 && P[G().pos[b]].floor == 1;
    if (meet) { const left = home[0] < to[0]; if (Math.abs(home[0] - to[0]) > near * 1.25) await walk(A, to[0] + (left ? -near : near), town() ? to[1] + 10 : home[1]); if (!ok() || now != n) return now == n && stop(); }
    const ax = spot(A[0])[0]; A.forEach(d => d.classList.toggle('mirror', ax > to[0])); B.forEach(d => d.classList.toggle('mirror', ax < to[0] ? true : false));
    for (const raw of c.lines) { if (now != n || !ok()) break; const l = L.line(C(), raw); if ('cue' in l) { S.fx(l.cue); await nap(700); continue; } const ds = l.who == a ? A : B, ch = C().characters[l.who], text = L.plain(l.text);
      gab(ds[0], l, ch.short); ds.forEach(d => { face(d, l.mood); d.classList.add('talking'); pose(d, l.move); }); S.say(l.who, text, l.mood, { ...ch.voice, vol: .6 }, `gab-${c.id}`); const mo = setInterval(() => ds.forEach(d => K.frame(d, Math.random() < .5 ? 'talk' : l.mood)), 130);
      await nap(Math.max(1700, text.split(/\s+/).length * 390 + 700)); clearInterval(mo); ds.forEach(d => { d.classList.remove('talking'); face(d, l.mood); }); if (now != n) return; }
    if (now != n) return; if (!ok()) return stop(); document.querySelectorAll('.gab').forEach(x => x.remove()); K.heard(c);
    if (meet && (guest || spot(A[0])[0] != home[0])) await walk(A, guest || home[0], home[1]); if (now == n) stop(); last = performance.now();
  }
  /* ── لحظات مميزة: واحدة في كل فصل، بتحصل مرة واحدة بس ──
     بتبدأ لما اللاعب يبقى في الشارع وشايف مكانها. النص في moments جوه ملف القضية */
  const host = () => document.querySelector('#dolls'), put = (cls, x, y, html = '') => { const e = el(`<i class="mo ${cls}" aria-hidden="true" style="left:calc(${U} * ${x});top:calc(${U} * ${y})">${html}</i>`); host().append(e); now.bits.push(e); return e; }, unit = () => parseFloat(getComputedStyle(world).getPropertyValue('--u')) || host().offsetWidth / 1000;
  const fly = (e, pts, ms, ease = 'linear') => { const u = unit(); return e.animate(pts.map(([x, y, r = 0]) => ({ transform: `translate(${x * u}px, ${y * u}px) rotate(${r}deg)` })), { duration: ms, easing: ease, fill: 'forwards' }).finished.catch(() => {}); };
  const line = async raw => { const l = L.line(C(), raw), ds = dolls(l.who); if (!ds[0] || !ok()) return; gab(ds[0], l, C().characters[l.who].short); ds.forEach(d => { face(d, l.mood); d.classList.add('talking'); }); S.say(l.who, L.plain(l.text), l.mood, { ...C().characters[l.who].voice, vol: .6 }, ''); await nap(Math.max(1700, L.plain(l.text).split(/\s+/).length * 400 + 800)); ds.forEach(d => d.classList.remove('talking')); document.querySelectorAll('.gab').forEach(x => x.remove()); };
  const all = (m, look) => document.querySelectorAll('#dolls .doll, #dollsBack .doll').forEach(d => { face(d, m); d.classList.toggle('lookup', !!look); });
  const ACT = {
    // حمادة شاط الكورة على النقيب
    async ball(m) { const [x, y] = spot(dolls('hamada')[0]), [X, Y] = spot(dolls('hossam')[0]), b = put('ball', x + 30, y - 24, PROP.ball), D = X - x - 60, up = i => [[0, 0, 0], [D * .25, -210, 400], [D * .5, -290, 800], [D * .75, -200, 1200], [D, Y - y, 1600]][i]; S.fx('thud'); await fly(b, [0, 1, 2, 3, 4].map(up), 1500); S.fx('thud'); await line(m.say[0]); await line(m.say[1]); if (!ok()) return; S.fx('thud'); await fly(b, [[D, Y - y, 0], [D * .5, 0, -900], [0, 0, -1800]], 1700, 'ease-out'); await line(m.say[2]); },
    // السبت نازل من بلكونة توحة لجمعة
    async basket(m) { const [x, y] = spot(dolls('touha')[0]), [, Y] = spot(dolls('gomaa')[0]), b = put('sabat', x - 60, y - 40), H = Y - y - 190, u = unit(), rope = b.animate([{ height: '0px' }, { height: H * u + 'px' }], { duration: 3600, easing: 'ease-in-out', fill: 'forwards' }); await line(m.say[0]); await rope.finished.catch(() => {}); if (!ok()) return; await line(m.say[1]); b.classList.add('full'); S.fx('paper'); await wait(500); b.animate([{ height: H * u + 'px' }, { height: '0px' }], { duration: 3600, easing: 'ease-in-out', fill: 'forwards' }); await line(m.say[2]); await nap(900); },
    // النور قطع، والشارع كله قال «هوووه»
    async cut(m) { const t = document.querySelector('#town'); S.fx('flicker'); t.classList.add('cut'); all('shock'); await nap(1500); await line(m.say[0]); await line(m.say[1]); if (!ok()) return; S.fx('flicker'); t.classList.remove('cut'); all('smile'); await line(m.say[2]); },
    // القطة خطفت من عربية الفول
    async cat(m) { const [x, y] = spot(dolls('gomaa')[0]), c = put('kitty', x + 60, y - 40); S.toy('cat'); await wait(500); const run = fly(c, Array.from({ length: 13 }, (_, i) => [-i * 58, i % 2 ? -34 : 0, i % 2 ? 7 : -7]), 2900); await line(m.say[0]); await run; await line(m.say[1]); },
    // كلهم بصوا فوق في نفس اللحظة، وبعدين كملوا كأن مفيش حاجة
    async still() { S.quiet(0, .5); await wait(700); all('calm', 1); S.fx('bell', { wrong: 1 }); document.getAnimations().forEach(a => a.id == 'job' && a.pause()); await nap(3600); all('calm'); S.quiet(1, 1); },
    // البلكونات بتنوّر واحدة ورا التانية، وكل واحد بيقول كلمة
    async lights(m) { for (const raw of m.say) { if (!ok()) return; const l = L.line(C(), raw), d = dolls(l.who)[0]; if (!d) continue; const [x, y, h] = spot(d); put('lit', x, y - h / 2); S.fx('tick'); await line(raw); } await nap(700); } };
  const NEED = { ball: ['hamada', 'hossam'], basket: ['gomaa', 'touha'], cut: ['hamada', 'ragab'], cat: ['gomaa', 'ragab'], still: ['ragab'], lights: ['ragab'] };
  async function moment(m) { const n = now = { ds: [], at: new Map, off: 0, next: 0, bits: [], mo: 1 }; (G().seen ||= {})[m.id] = 1; await ACT[m.do](m); if (now == n) { stop(); K.save(); } last = performance.now(); }
  const mfit = () => town() && (C().moments || []).find(m => m.ch == G().ch && !G().seen?.[m.id] && L.ok(m.need, K.F()) && NEED[m.do].every(k => K.alive(k) && dolls(k)[0]) && dolls(NEED[m.do][0]).some(d => seen.has(d)));
  // الهدوء هو الأصل: أول حاجة بعد نص دقيقة، وبين كل حاجة والتانية دقيقة ونص، وكل حوار مرة واحدة، وبالكتير تلاتة في الفصل
  let free = 0, ch = 0, due = 32; setInterval(() => { if (now) { if (!ok()) stop(); return; } if (!C()?.chats || !G() || K.calm() || document.hidden || !K.free()) return; if (G().ch != ch) { ch = G().ch; free = 0; due = 32; } free += .4; if (free < (K.gap || due)) return; const left = (G().talks ||= {})[ch] || 0, m = mfit(), c = !m && left < 3 && pick(C().chats.filter(c => !G().chat?.[c.id] && fits(c))); if (!m && !c) return; free = 0; due = rnd(75, 110); if (m) return moment(m); G().talks[ch] = left + 1; chat(c); }, 400);
  return { dress, stop, moment: id => moment(C().moments.find(m => m.id == id)), chat: id => chat(C().chats.find(c => c.id == id)), get now() { return now; } };
};
