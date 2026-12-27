// شاشة التحميل: إنت جوه أسانسير العمارة، والعقرب فوق الباب ماشي مع التحميل الحقيقي.
// الملف ده لوحده (رسم وستايل وحركة) عشان يظهر من أول لحظة، قبل باقي الملفات.
window.Lift = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, INK = '#15171a', GOLD = '#e4d27b', PAGE = '#dcdec3';
  // اللي لعب قبل كده بيدخل أسرع، من غير وقفة الدور التاسع
  let back = false, set = {}; try { const d = JSON.parse(localStorage['paper-archive-3'] || '{}'); back = !!d.learned; set = d.set || {}; } catch {}
  // الصور اللي لازم تكون جاهزة قبل ما الباب يفتح: العمارة والرف
  const ART = ['title', 'tower-wall', 'tower-front', 'tower-roof', 'tower-ninth', 'tower-lights', 'sky', 'moon', 'stars', 'clouds', 'city', 'city-lights', 'street-l', 'street-r', 'ground', 'stall', 'paper', 'leaf', 'novel-ninth', 'satchel', 'pocket'];
  const sharp = (set.q || set.qa || (matchMedia('(pointer: coarse)').matches ? 2 : 3)) == 3; // جهاز قوي: الرسومات الأوضح (art/hd)
  const SPEED = 3.4, MAX = 14000; // أدوار في الثانية، وأقصى انتظار لو النت واقف

  /* ─── أدوات القص ─── */
  let sd = 7; const rnd = (a, b) => a + (sd = (sd * 16807) % 2147483647) / 2147483647 * (b - a);
  const edge = (x, y, w, h, j = 2.2) => { const p = [], go = (x0, y0, x1, y1) => { const n = Math.max(1, Math.hypot(x1 - x0, y1 - y0) / 46 | 0); for (let i = 0; i < n; i++) p.push([x0 + (x1 - x0) * i / n + rnd(-j, j), y0 + (y1 - y0) * i / n + rnd(-j, j)].map(v => v.toFixed(1)).join()); }; go(x, y, x + w, y); go(x + w, y, x + w, y + h); go(x + w, y + h, x, y + h); go(x, y + h, x, y); return `M${p.join('L')}Z`; };
  const cut = (x, y, w, h, fill, o = {}) => { const d = edge(x, y, w, h, o.j); return `<path d="${d}" transform="translate(-4 6)" fill="#08090a80"/><path d="${d}" fill="${fill}" stroke="${o.ink || INK}" stroke-width="${o.sw ?? 3}" stroke-linejoin="round"/>`; };
  // الأرقام مرسومة، عشان تبان قبل ما الخط يحمّل
  const NUM = ['', 'M2 -11Q-1 0 1 11', 'M7 -11Q0 -4 -5 -10Q-4 2 -3 11', 'M9 -11Q5 -5 2 -10Q-2 -4 -7 -10Q-5 2 -5 11', 'M6 -10Q-7 -9 0 -2Q-9 2 -3 9Q2 11 7 8', 'M0 -8C10 -4 9 9 0 9C-9 9 -10 -2 0 -8Z', 'M-6 -10Q0 -8 5 -10Q3 0 5 11', 'M-7 -11Q-2 2 0 11Q2 0 7 -11', 'M-7 11Q-2 -2 0 -11Q2 0 7 11', 'M5 -3Q-6 2 -5 -6Q-3 -12 4 -9Q5 0 6 11'];
  const num = (n, x, y, s, c, w = 4) => `<path d="${NUM[n]}" transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  /* ─── الأدوار اللي بتعدي ورا الباب ─── */
  const W = 300, H = 440, FL = [null, ['#9a2a46', '#581828', '#3b3e45'], ['#547568', '#2d4239', '#742136'], ['#c2b677', '#3c5053', '#2f4a55'], ['#4f6b7a', '#28394a', '#3d5053'], ['#983850', '#561e2c', '#3f5a4e'], ['#7b8a5a', '#434d30', '#541b2a'], ['#8a5a78', '#472b40', '#2f3f4e'], ['#cabb72', '#395053', '#3a4b3f']];
  const extra = { 1: `<path d="M22 250h46v60h-46zM26 268h38M26 286h38" fill="#5c6a6c" stroke="${INK}" stroke-width="3"/>`, 2: `<path d="M44 352q-14-30 4-44l-3-15 10 8h10l9-8-1 16q17 16 8 43z" fill="#15171a"/><path d="M72 348q24 2 20-22" fill="none" stroke="#15171a" stroke-width="7" stroke-linecap="round"/><circle cx="55" cy="309" r="2.6" fill="#fff0a3"/><circle cx="66" cy="309" r="2.6" fill="#fff0a3"/>`, 3: '<path d="M102 180L200 330M200 178L104 328" stroke="#f4e28d" stroke-width="11"/><path d="M102 180L200 330M200 178L104 328" stroke="#15171a" stroke-width="11" stroke-dasharray="9 13"/>', 4: `<path d="M236 352l5-46h34l5 46z" fill="#9a2a46" stroke="${INK}" stroke-width="3"/><path d="M258 306q-26-30-18-52M258 306q2-40 6-62M258 306q22-24 24-44" fill="none" stroke="#3c5a45" stroke-width="8" stroke-linecap="round"/>`, 5: `<path d="M30 352v-74q26-20 52 0v74" fill="none" stroke="${INK}" stroke-width="7"/><path d="M28 310h56v16h-56z" fill="#cabb72" stroke="${INK}" stroke-width="3"/>`, 6: `<path d="M232 186h50v64h-50z" fill="${PAGE}" stroke="${INK}" stroke-width="4"/><circle cx="257" cy="210" r="10" fill="#3b3e45"/><path d="M241 238q16-24 32 0z" fill="#3b3e45"/>`, 7: `<path d="M24 352v-36h40v36zM30 316q14-20 28 0" fill="#547568" stroke="${INK}" stroke-width="3"/>`, 8: `<path d="M248 150v56M236 162l24 34M260 162l-24 34" stroke="${PAGE}" stroke-width="4" opacity=".6"/>` };
  const landing = n => { sd = 11 + n * 97; const slab = cut(-12, 392, 324, 60, n == 9 ? '#120d0f' : '#2e3032', { j: 3 }) + `<path d="M-6 404H306" stroke="#0006" stroke-width="5"/>`;
    if (n == 9) return `<rect width="${W}" height="${H}" fill="#0a090d"/>${[...Array(9)].map((_, r) => [...Array(5)].map((_, c) => `<path d="${edge(c * 68 - (r % 2 ? 34 : 0) + 3, r * 42 + 6, 60, 34, 2.5)}" fill="${['#1e1f22', '#1d1619', '#232428'][(r * 3 + c) % 3]}"/>`).join('')).join('')}${cut(94, 104, 114, 290, '#030305', { ink: '#000', j: 4 })}<path d="M122 396Q118 250 134 214Q130 172 151 168Q172 172 168 214Q184 250 180 396Z" fill="#0d0c12"/><g class="eyes"><ellipse cx="143" cy="192" rx="4.6" ry="3.2" fill="#f7f3b5"/><ellipse cx="160" cy="191" rx="4.6" ry="3.2" fill="#f7f3b5"/></g><g opacity=".9">${num(9, 250, 176, 2.6, '#bb254b', 2.6)}</g>${slab}`;
    const [a, b, d] = FL[n]; return `<rect width="${W}" height="${H}" fill="${a}"/><path d="M0 0H300V70Q150 118 0 70Z" fill="#0004"/>${cut(-12, 262, 324, 140, b, { j: 3 })}<path d="M0 278H300" stroke="${a}" stroke-width="4" opacity=".6"/>${cut(88, 122, 126, 274, '#202228')}${cut(99, 134, 104, 262, d)}${cut(112, 150, 34, 74, '#0003', { sw: 2 })}${cut(156, 150, 34, 74, '#0003', { sw: 2 })}${cut(112, 250, 78, 96, '#0003', { sw: 2 })}<circle cx="190" cy="240" r="6" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>${cut(116, 58, 70, 56, PAGE)}${num(n, n == 1 ? 164 : 151, 86, 1.7, '#74172e', 4.4)}${extra[n] || ''}${slab}`; };

  /* ─── العدّاد النص دايرة ─── */
  const ang = p => 14 + p * 19.4, at = (p, r) => { const a = ang(p) * Math.PI / 180; return [160 + Math.cos(a) * r, 164 - Math.sin(a) * r]; };
  const arc = r => `M${160 - r} 164A${r} ${r} 0 0 1 ${160 + r} 164Z`;
  const dial = `<svg class="dial" viewBox="0 0 320 188" aria-hidden="true"><path d="${arc(150)}" transform="translate(-4 7)" fill="#0008"/><path d="${arc(150)}" fill="#405b5f" stroke="${INK}" stroke-width="5"/><path d="${arc(139)}" fill="${GOLD}" stroke="#304548" stroke-width="3"/><path d="${arc(126)}" fill="${PAGE}" stroke="${INK}" stroke-width="3"/><path d="${arc(126)}" fill="url(#lg)"/><defs><radialGradient id="lg" cx=".5" cy="1" r="1"><stop offset=".35" stop-color="#405b5f55"/><stop offset=".8" stop-color="#405b5f00"/><stop offset="1" stop-color="#3b3e4566"/></radialGradient></defs>${[...Array(8)].map((_, i) => { const [x, y] = at(i, 101), [a, b] = at(i, 122), [c, d] = at(i, 115); return `<path d="M${a} ${b}L${c} ${d}" stroke="${INK}" stroke-width="3"/>` + num(i + 1, x, y, 1.05, INK, 4.6); }).join('')}<g class="scr">${(() => { const [x, y] = at(8, 100); return num(9, x, y + 1, .95, '#9c1f3e', 3) + `<path d="M${x - 11} ${y - 13}l19 25M${x + 10} ${y - 12}l-7 9" stroke="#9c1f3e" stroke-width="1.6"/>`; })()}</g><g class="hand"><path d="M156 164L159.500 58L164 164Z" fill="#9c1f3e" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"/></g><circle cx="160" cy="164" r="15" fill="#405b5f" stroke="${INK}" stroke-width="4"/><circle cx="157" cy="160" r="4.500" fill="#fef1af"/><path d="${edge(0, 164, 320, 20, 2)}" fill="#282e34" stroke="${INK}" stroke-width="4"/></svg>`;

  const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const gate = uri(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="170" viewBox="0 0 80 170"><g stroke-linecap="round" fill="none"><path d="M0 0L80 170M80 0L0 170" stroke="#090a0b" stroke-width="12"/><path d="M0 0L80 170" stroke="#566863" stroke-width="6.500"/><path d="M80 0L0 170" stroke="#7d9086" stroke-width="6.500"/><path d="M78.500 0L-1.500 170" stroke="#c4cdb988" stroke-width="1.600"/></g><g fill="#e4d27b" stroke="#090a0b" stroke-width="3"><circle cx="40" cy="85" r="6.500"/><circle cx="0" cy="0" r="6.500"/><circle cx="80" cy="0" r="6.500"/><circle cx="0" cy="170" r="6.500"/><circle cx="80" cy="170" r="6.500"/></g></svg>`);
  const wood = uri(`<svg xmlns="http://www.w3.org/2000/svg" width="150" height="420" viewBox="0 0 150 420"><rect width="150" height="420" fill="#323a43"/><path d="${edge(6, -10, 66, 440, 1.5)}" fill="#38424c" stroke="#15171a" stroke-width="4"/><path d="${edge(80, -10, 64, 440, 1.5)}" fill="#353d47" stroke="#15171a" stroke-width="4"/><g stroke="#20242c" stroke-width="2.500" fill="none" opacity=".65"><path d="M22 0Q30 90 20 190T26 420M50 0Q42 130 54 240T46 420M100 0Q92 110 104 220T96 420M126 0Q134 150 124 260T130 420"/><ellipse cx="38" cy="300" rx="7" ry="15"/><ellipse cx="114" cy="120" rx="6" ry="13"/></g></svg>`);

  const css = `#lift{position:fixed;inset:0;z-index:999;overflow:hidden;background:#0b0c0c;direction:rtl;touch-action:manipulation;--ow:min(100vw - 34px,72vh);--th:max(24vh,150px)}
#lift .cab{position:absolute;inset:0;transform-origin:50% 58%;will-change:transform}
#lift .open{position:absolute;top:var(--th);bottom:13vh;left:50%;width:var(--ow);margin-left:calc(var(--ow)/-2);overflow:hidden;background:#050506}
#lift .fl{position:absolute;inset:0;will-change:transform}#lift .fl svg{width:100%;height:100%;display:block}
#lift .gt{position:absolute;inset:0 auto 0 0;width:50%;background:${gate} 0 0/66px 140px;transform-origin:0 0;filter:drop-shadow(-3px 5px 3px #0009)}#lift .gt.r{inset:0 0 0 auto;transform-origin:100% 0}
#lift .wall{position:absolute;top:0;bottom:0;width:calc(50% - var(--ow)/2);background:${wood} 0 0/110px 308px;box-shadow:inset 0 0 60px #000a}#lift .wall.l{left:0;border-right:7px solid #15171a;background-position:100% 0}#lift .wall.r{right:0;border-left:7px solid #15171a}
#lift .top{position:absolute;inset:0 0 auto;height:var(--th);background:${wood} 50% 0/110px 308px;border-bottom:8px solid #15171a;box-shadow:0 9px 12px #000b}
#lift .dial{position:absolute;left:50%;bottom:0;height:calc(var(--th)*.88);transform:translateX(-50%);overflow:visible}
#lift .sill{position:absolute;inset:auto 0 0;height:13vh;background:linear-gradient(#0007,#000c),${wood} 50% 0/110px 308px;border-top:8px solid #15171a;display:grid;place-items:center}
#lift .hand{transform-origin:160px 164px}#lift .scr{opacity:0;transition:opacity .25s}#lift.nine .scr{opacity:1}
#lift p{margin:0;padding:3px 24px 5px;background:${PAGE};color:#3b3e45;border:3px solid ${INK};box-shadow:-3px 5px 0 #0007;rotate:-1.2deg;clip-path:polygon(0 6%,30% 0,64% 5%,100% 0,99% 92%,60% 100%,28% 95%,1% 100%);font:400 20px/1.6 Rakkas,serif;opacity:0;transition:opacity .3s}#lift.font p{opacity:1}
#lift button{display:flex;align-items:center;gap:12px;background:none;border:0;padding:6px 14px;cursor:pointer}#lift button:focus-visible{outline:3px dashed ${GOLD};outline-offset:2px}#lift button svg{width:clamp(46px,8.5vh,66px);filter:drop-shadow(-3px 5px 0 #0008)}
#lift:not(.go) .arr{animation:larr 1.5s ease-in-out infinite}@keyframes larr{50%{fill:#f7f3b5;transform:translateY(-3px)}}#lift.go .arr{fill:#fff0a3}#lift.go button svg{transform:scale(.94)}
#lift .light{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 66% 58% at 50% 34%,#fff0a32e,#0000 62%),radial-gradient(ellipse 88% 78% at 50% 48%,#0000 48%,#060304d9)}
#lift .dark{position:absolute;inset:0;background:#040305;opacity:0;pointer-events:none}
#lift .eyes{animation:lblink 1.1s steps(1) .25s both}@keyframes lblink{0%{opacity:0}18%{opacity:1}62%{opacity:0}70%{opacity:1}}
@media (prefers-reduced-motion:reduce){#lift .arr{animation:none!important}}
@media (max-width:520px){#lift .gt{background-size:60px 128px}}`;
  const box = document.createElement('div'); box.id = 'lift'; box.setAttribute('role', 'status'); box.setAttribute('aria-label', 'اللعبة بتحمّل');
  box.innerHTML = `<style>${css}</style><div class="cab"><div class="open"><div class="fl"></div><div class="fl"></div><i class="gt"></i><i class="gt r"></i></div><i class="wall l"></i><i class="wall r"></i><div class="top">${dial}</div><div class="sill"><button type="button"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#405b5f" stroke="#15171a" stroke-width="4"/><circle cx="32" cy="32" r="21" fill="#e4d27b" stroke="#304548" stroke-width="3"/><path class="arr" d="M32 20L44 40H20Z" fill="#3b3e45" stroke="#15171a" stroke-width="2.500" stroke-linejoin="round"/><path d="M17 24A18 18 0 0 1 30 14" fill="none" stroke="#f7f3b5" stroke-width="3" stroke-linecap="round" opacity=".7"/></svg><p>دوس واطلع</p></button></div></div><i class="light"></i><i class="dark"></i>`;
  document.body.prepend(box); const $ = s => box.querySelector(s), fls = box.querySelectorAll('.fl'), hand = $('.hand'), cab = $('.cab'), dark = $('.dark');

  /* ─── التحميل ─── */
  const quick = /[?&]wahsh/.test(location.search); if (quick) back = true; // مشاهد العدّاد: من غير طلوع
  let got = 0, ready = null, ended = false, rush = quick; const total = ART.length + 2, one = () => got++; let t0 = performance.now();
  for (const n of ART) { const i = new Image(); i.onload = i.onerror = one; i.src = `art/${sharp && /^(tower|street|city$)/.test(n) ? 'hd/' : ''}${n}.webp`; }
  const fonts = () => document.fonts?.load ? Promise.all(['400 20px Rakkas', '700 18px Amiri', '600 18px Gib', '700 18px Gib', '700 18px "Gib Head"'].map(f => document.fonts.load(f, 'طالع'))).catch(() => {}) : Promise.resolve();
  addEventListener('DOMContentLoaded', () => { one(); fonts().then(() => { box.classList.add('font'); one(); }); setTimeout(() => box.classList.add('font'), 4000); });

  /* ─── الصوت: موتور واطي بيعلى وبيهدى مع السرعة، وتكّة خفيفة مع كل دور ───
     المتصفحات بتمنع أي صوت قبل أول لمسة، فأول لمسة هي زرار الأسانسير، والتحميل شغال من قبلها. LOUD: علو الشاشة دي كلها */
  const LOUD = .5, tape = {}; let ctx = null, out, eng, far;
  try { if (set.on !== false) ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: matchMedia('(pointer: coarse)').matches ? 'balanced' : 'interactive' }); } catch {}
  if (ctx) { const G = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; }; out = G(LOUD * (set.all ?? 1) * (set.fx ?? .8) / .8, ctx.destination); far = ctx.createBiquadFilter(); far.type = 'lowpass'; far.frequency.value = 1500; far.connect(out); eng = G(0, far);
    for (const n of ['motor', 'ding', 'switch', 'liftdoor']) fetch(`audio/${n}.mp3`).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b)).then(b => { tape[n] = b; if (n == 'motor' && gone) engine(); }).catch(() => {}); }
  // حتة من تسجيل الموتور، آخرها بيدوب في أولها عشان ما يتسمعش قطع
  function engine() { if (!ctx || !tape.motor || eng.src || ended) return; const b = tape.motor, R = b.sampleRate, X = R * .5 | 0, A = R * 1.4 | 0, N = Math.min(R * 3.2 | 0, b.length - A - X), o = ctx.createBuffer(1, N, R), i = b.getChannelData(0), d = o.getChannelData(0); for (let k = 0; k < N; k++) { const f = k < X ? k / X : 1; d[k] = i[A + k] * Math.sqrt(f) + (k < X ? i[A + N + k] * Math.sqrt(1 - f) : 0); }
    const n = eng.src = ctx.createBufferSource(); n.buffer = o; n.loop = true; n.connect(eng); n.start(); }
  const note = (n, v, rate = 1, dur) => { if (!ctx || !tape[n]) return; const s = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime; s.buffer = tape[n]; s.playbackRate.value = rate; g.gain.value = v; if (dur) { g.gain.setValueAtTime(v, t + dur * .6); g.gain.linearRampToValueAtTime(0, t + dur); } s.connect(g); g.connect(far); s.start(); if (dur) s.stop(t + dur); };
  const hum = (k, sec = .18) => { if (!eng?.src) return; eng.gain.setTargetAtTime(.42 * k, ctx.currentTime, sec); eng.src.playbackRate.setTargetAtTime(.72 + .28 * k, ctx.currentTime, sec); };
  const mute = () => out && (out.gain.value = document.hidden ? 0 : LOUD * (set.all ?? 1) * (set.fx ?? .8) / .8); document.addEventListener('visibilitychange', mute);

  let gone = 0; const gates = box.querySelectorAll('.gt'), AJAR = 'scaleX(.09)';
  function go() { if (gone) return; gone = t0 = last = performance.now(); box.classList.add('go'); $('p').textContent = 'طالع بيك'; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {} ctx?.resume().catch(() => {}); note('switch', .5); setTimeout(() => note('liftdoor', .3, 1.1, 1.1), 90); engine(); for (const g of gates) g.animate([{ transform: AJAR }, { transform: 'none' }], { duration: calm ? 1 : 520, easing: 'cubic-bezier(.4,0,.3,1)', fill: 'forwards' }); setTimeout(() => requestAnimationFrame(n => { last = n; step(n); }), calm ? 0 : 480); }
  for (const g of gates) g.style.transform = AJAR;
  box.addEventListener('click', e => { e.stopPropagation(); if (!gone) go(); else if (performance.now() - gone > 700) rush = true; });
  // الصوت مقفول، أو مسموح من غير لمسة: مفيش داعي نستنى
  if (!ctx) setTimeout(go, 500); else if (ctx.state == 'running') setTimeout(go, 700); else ctx.onstatechange = () => { if (ctx.state == 'running') setTimeout(go, 400); };

  /* ─── الحركة ─── */
  let p = 0, v = 0, last = t0, slow = false; const shown = [0, 0];
  const draw = q => { const n = Math.floor(q), f = q - n; [n + 1, n + 2].forEach((k, i) => { const e = fls[k % 2]; if (k > 9) return; if (shown[k % 2] != k) { shown[k % 2] = k; e.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${landing(k)}</svg>`; } e.style.transform = `translateY(${((f - i) * 100).toFixed(2)}%)`; }); hand.style.transform = `rotate(${(90 - ang(q)).toFixed(2)}deg)`; };
  const wait = ms => new Promise(r => setTimeout(r, rush ? Math.min(ms, 60) : ms));
  const blink = (on, ms) => dark.animate(on.map(o => ({ opacity: o })), { duration: ms, easing: 'steps(1, end)' });
  const ride = to => new Promise(r => { const a = p, t = performance.now(), d = rush ? 120 : 620, go = n => { const k = Math.min(1, (n - t) / d); draw(p = a + (to - a) * (1 - (1 - k) ** 3)); hum(.55 * (1 - k), .08); k < 1 ? requestAnimationFrame(go) : r(); }; requestAnimationFrame(go); });
  async function finish() { if (ended) return; ended = true; hum(0, .16); if (back || calm) note('ding', .3);
    if (!calm && !back) { await wait(260); note('ding', .28); await wait(420); blink([0, .85, .1, .9, .2, 0], 420); await wait(300); $('p').textContent = 'هو فيه تاسع؟'; box.classList.add('nine'); await ride(8); note('ding', .3, .62); await wait(820); }
    const ease = 'cubic-bezier(.5,.05,.3,1)', D = calm ? 1 : 700; note('liftdoor', .34, 1, 2.2); for (const g of gates) g.animate([{ transform: 'none' }, { transform: AJAR }], { duration: D, easing: ease, fill: 'forwards' });
    dark.animate([{ opacity: 0 }, { opacity: 1 }], { duration: calm ? 200 : 520, delay: calm ? 0 : 420, easing: 'ease-in', fill: 'forwards' }); if (!calm) cab.animate([{ transform: 'none' }, { transform: 'scale(2.6)' }], { duration: 940, delay: 120, easing: 'cubic-bezier(.6,0,.9,.6)', fill: 'forwards' });
    await new Promise(r => setTimeout(r, calm ? 220 : 980)); ready(); cab.remove(); $('.light').remove(); box.style.pointerEvents = 'none'; box.style.background = 'none'; const a = dark.animate([{ opacity: 1 }, { opacity: 0 }], { duration: calm ? 200 : 900, easing: 'ease-out', fill: 'forwards' }); a.onfinish = () => box.remove(); try { eng?.src?.stop(); } catch {} document.removeEventListener('visibilitychange', mute); if (ctx) ctx.onstatechange = null; setTimeout(() => box.remove(), 1300); }
  function step(n) { if (ended) return; const dt = Math.min(.05, (n - last) / 1000); last = n; const late = n - t0 > MAX, to = late ? 7 : got / total * 7, want = Math.min(back ? SPEED * 2 : SPEED, Math.max(0, to - p) * 5); v += (want - v) * Math.min(1, dt * 7); const was = p | 0; p = Math.min(7, p + (rush ? 4 : 1) * v * dt); hum(Math.min(1, .25 + v / SPEED) * (n - t0 > 7000 ? .5 : 1)); if ((p | 0) > was) note('switch', .16, .8);
    if (to >= 7 && p > 6.985) p = 7; draw(p); if (!calm) cab.style.transform = v > .4 ? `translateY(${(Math.sin(n / 38) * .7).toFixed(2)}px)` : ''; if (!slow && n - t0 > 9000 && p < 6) { slow = true; $('p').textContent = 'الأسانسير تقيل شوية'; }
    if (p >= 7 && ready) return void finish(); requestAnimationFrame(step); }
  draw(0); if (quick) go();
  return { back, ctx, open: f => { ready = f; }, get on() { return box.isConnected; } };
})();
