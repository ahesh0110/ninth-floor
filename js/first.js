/* ليلة سامي، بعد النهاية: اللاعب هو سامي، يوم التلات الساعة تسعة. بيفصل الكهربا، ويطلع السلم، ويفتح باب مالوش رقم.
   الكلام في C.first (cases/ninth-first.js)، والرسم tools/first.js. بتتفتح بعد النهاية ومن الأرشيف، و‎?sami في آخر اللينك بتشغّلها في أي وقت. */
window.First = K => {
  const { el, esc, wait, S, AR, buzz } = K, N = new Proxy({}, { get: (_, k) => K.N[k] }), soft = () => S.set.soft, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  async function play(T) {
    let gone = false, cut; const quit = new Promise(r => cut = r);
    N.open('first', T.title, '<div class="f1"></div>'); const root = N.root, q = s => root.querySelector(s), vis = q('.f1');
    const x = el('<button class="fskip" data-quit>تخطّي</button>'); root.append(x); x.onclick = e => { e.stopPropagation(); gone = true; S.fx('page'); cut(); setTimeout(() => root.dispatchEvent(new Event('click')), 1200); };
    const dark = async (ms = 380) => { root.classList.add('blk'); await wait(K.calm() ? 60 : ms); }, lit = async () => { await N.ready(); root.classList.remove('blk'); await wait(K.calm() ? 40 : 320); };
    const tell = (l, id) => gone ? 0 : N.tell(l, 'f' + id, 650), press = (b, f) => { b.addEventListener('click', f); b.addEventListener('keydown', e => ['Enter', ' '].includes(e.key) && (e.preventDefault(), f(e))); };

    /* ── السكينة: اسحبها لتحت، أو دوس عليها ── */
    async function box() {
      vis.innerHTML = '<div class="nroom"><img class="l1" src="art/pro-box.webp" alt=""><div class="lever" role="button" tabindex="0" aria-label="سكينة الكهربا"><img src="art/pro-lever.webp" alt="" draggable="false"></div></div>';
      await lit(); S.fx('motor', { d: 3 }); await tell(T.box, 'a'); if (gone) return; N.note(T.pull); const lv = q('.lever'); lv.classList.add('go');
      await new Promise(done => { let y0 = null, a = 0, end = 0; const H = () => lv.clientHeight, put = v => { a = clamp(v, 0, 1); lv.style.setProperty('--a', a); }, off = () => { if (end) return; end = 1; lv.classList.add('lsnap'); put(1); done(); };
        lv.addEventListener('pointerdown', e => { y0 = e.clientY; lv.classList.remove('lsnap'); try { lv.setPointerCapture(e.pointerId); } catch {} }); lv.addEventListener('pointermove', e => { if (y0 == null || end) return; put((e.clientY - y0) / H() / 1.1); if (a > .72) off(); });
        for (const n of ['pointerup', 'pointercancel']) lv.addEventListener(n, () => { if (y0 == null || end) return; y0 = null; lv.classList.add('lsnap'); a > .35 || a < .04 ? off() : put(0); }); lv.addEventListener('keydown', e => ['Enter', ' '].includes(e.key) && (e.preventDefault(), off())); });
      N.cap(''); lv.classList.remove('go'); await wait(150); S.fx('thud'); S.fx('flicker'); buzz(35); root.classList.add('cut'); S.quiet(.3, .6); await wait(900); await tell(T.cut, 'b'); if (gone) return;
      S.fx('bell'); buzz(20); await wait(1700); await tell(T.rang.slice(0, 1), 'c'); if (gone) return; const show = (src, c) => { q('.f1').querySelector('.bring')?.remove(); const i = el(`<img class="bring ${c}" src="art/${src}.webp" alt="">`); vis.append(i); void i.offsetWidth; i.classList.add('on'); }; show('key-front', 'ky'); S.fx('key'); await wait(350); await tell(T.rang.slice(1), 'c2'); if (gone) return; q('.bring').classList.remove('on'); S.fx('ringing'); await wait(700); show('pro-phone', 'phn'); await wait(1100); S.fx('pick'); q('.bring').classList.add('talk'); await tell(T.mom, 'd'); if (gone) return; await N.ask([{ t: T.promise, cls: 'pri' }]); await tell(T.bye, 'e'); S.fx('back'); q('.bring')?.classList.remove('on'); await wait(260); }

    /* ── السلم: الشاشة بتتسحب فوق أو تحت، أو كل دوسة نص دور ── */
    async function climb() {
      const n = 9, U = 560; vis.innerHTML = `<div class="well">${Array.from({ length: n }, (_, i) => `<div class="fl ${i % 2 ? 'flip' : ''}" style="--i:${i}"><img src="art/pro-stair${i > 6 ? 9 : i % 2 ? 2 : ''}.webp" alt=""><u></u>${i < 8 ? `<b>${AR(i + 1)}</b>` : ''}</div>`).join('')}<div class="me"></div></div>`;
      root.classList.remove('cut'); const well = q('.well'), me = q('.me'), fls = [...root.querySelectorAll('.fl')], d = N.actor('sami', 0, 0, 300, {}); me.append(d); const m = N.actor('mona', 84, 548, 285, {}); m.classList.add('mn9'); fls[4].append(m);
      let k = 1, W = 0, H = 0, pos = 0, to = 0, gate = 4.085, on = false, last = 0, foot = 0, face = 1, lean = 0, raf; const size = () => { W = root.clientWidth; H = root.clientHeight; k = W > H ? Math.min(W * .7 / 1000, H / 900) : W * 1.3 / 1000; well.style.setProperty('--k', k + 'px'); draw(); };
      const at = s => { const i = Math.min(n - 1, Math.floor(s)), f = s - i, r = clamp((f - .18) / .66, 0, 1), X = f < .18 ? 150 + f / .18 * 150 : f < .84 ? 300 + r * 400 : 700 + (f - .84) / .16 * 150; return [i % 2 ? 1000 - X : X, i * U + 12 + r * U]; };
      function draw() { const [X, Y] = at(pos), cam = clamp(W / 2 - X * k, W - 1000 * k, 0), low = H * (.66 + .13 * clamp(1 - pos * 1.6, 0, 1)); well.style.transform = `translate3d(${W > H ? (W - 1000 * k) / 2 : cam}px, ${low + Math.max(0, Y - 30) * k}px, 0)`; const w = Math.sin(pos * 32); me.style.transform = `translate3d(${X * k}px, ${-(Y + (to - pos > .01 ? Math.abs(w) * 9 : 0)) * k}px, 0) rotate(${to - pos > .01 ? w * 2.4 : 0}deg) scaleX(${face})`; fls.forEach((f, i) => f.classList.toggle('out', i < Math.floor(pos + .1) || i > 6)); }
      size(); addEventListener('resize', size);
      const tick = t => { if (gone || !root.isConnected) return; const dt = Math.min(.05, (t - (last || t)) / 1000); last = t; if (pos < to) { const was = pos; pos = Math.min(to, pos + dt * clamp((to - pos) * 2.2, .3, 1.15)); const i = Math.floor(was + .02); face = i % 2 ? -1 : 1; if (pos - foot > .105) { foot = pos; S.fx('step', { v: .55, d: .4 }); if (pos > 7) setTimeout(() => S.fx('step', { v: .3, d: .4, rate: .8, low: 1400 }), 190); } draw(); } raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick);
      let g = null; const go = v => { if (on) to = clamp(Math.max(to, pos) + v, 0, gate); };
      root.addEventListener('pointerdown', e => { if (on && !e.target.closest('button')) g = [e.clientY, 0]; }); root.addEventListener('pointermove', e => { if (!g) return; const v = Math.abs(e.clientY - g[0]); g[0] = e.clientY; g[1] += v; if (g[1] > 8) go(v * 1.7 / (k * U)); }); for (const ev of ['pointerup', 'pointercancel']) root.addEventListener(ev, () => { if (g && g[1] <= 8) go(.5); g = null; });
      const keys = e => { if (on && ['ArrowUp', ' ', 'Enter'].includes(e.key) && !e.target.closest?.('button')) { e.preventDefault(); go(.25); } }; addEventListener('keydown', keys); root.addEventListener('wheel', e => go(Math.abs(e.deltaY) / 900), { passive: true });
      const until = async v => { gate = v; on = true; while (!gone && pos < v - .004) await wait(60); on = false; g = null; to = pos; draw(); };
      await lit(); S.quiet(.6, 1); N.note(T.how); let hint = setTimeout(() => N.cap(''), 9000);
      await until(4.085); clearTimeout(hint); N.cap(''); if (!gone) { S.fx('creak'); m.classList.add('in'); await wait(350); await tell(T.mona, 'g'); m.classList.remove('in'); }
      await until(6.1); if (!gone) { S.fx('bell'); buzz(20); await wait(1500); await tell(T.again, 'h'); } await until(7.05);
      if (!gone) { await tell(T.last, 'i'); S.fx('knock'); await wait(1700); await tell(T.more, 'j'); } setTimeout(() => !gone && pos < 7.9 && S.fx('knock'), 1500); await until(8);
      cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('keydown', keys); }

    /* ── الباب: المفتاح يتسحب للقفل، وبعدين يتلف ── */
    async function door() {
      vis.innerHTML = '<div class="nroom"><img class="l1" src="art/pro-door.webp" alt=""><div class="leaf9"><img src="art/pro-leaf.webp" alt=""></div><button class="lock" aria-label="القفل" hidden></button><div class="key9" role="button" tabindex="0" aria-label="المفتاح" hidden><img src="art/key-front.webp" alt="" draggable="false"></div><div class="gl"></div></div>';
      await lit(); S.fx('knock'); await wait(1600); await tell(T.who, 'k'); if (gone) return; S.fx('knock'); await wait(1600); await tell(T.have, 'l'); if (gone) return;
      const key = q('.key9'), lock = q('.lock'), leaf = q('.leaf9'); key.hidden = lock.hidden = false; N.note(T.put); S.fx('pick');
      await new Promise(done => { let s = null, end = 0; const fin = () => { if (end) return; end = 1; key.style.translate = ''; key.classList.add('in'); S.fx('key'); buzz(20); done(); }; key.addEventListener('pointerdown', e => { s = [e.clientX, e.clientY, 0]; key.classList.add('held9'); try { key.setPointerCapture(e.pointerId); } catch {} }); key.addEventListener('pointermove', e => { if (!s || end) return; const X = e.clientX - s[0], Y = e.clientY - s[1]; s[2] = Math.max(s[2], Math.hypot(X, Y)); key.style.translate = `${X}px ${Y}px`; const a = key.getBoundingClientRect(), b = lock.getBoundingClientRect(); if (Math.hypot(a.left + a.width / 2 - b.left - b.width / 2, a.top + a.height / 2 - b.top - b.height / 2) < b.width * 1.1) { key.classList.remove('held9'); fin(); } });
        for (const ev of ['pointerup', 'pointercancel']) key.addEventListener(ev, () => { if (!s || end) return; const d = s[2]; s = null; key.classList.remove('held9'); if (d < 8) return fin(); key.style.translate = ''; }); lock.onclick = fin; key.addEventListener('keydown', e => ['Enter', ' '].includes(e.key) && (e.preventDefault(), fin())); });
      await wait(420); N.note(T.turn); let t = 0; key.classList.add('hot');
      await new Promise(done => { let s = null, lock2 = 0; const turn = async () => { if (lock2) return; lock2 = 1; t++; key.style.setProperty('--t', t); S.fx('jiggle'); buzz(18); await wait(360); lock2 = 0; if (t >= 2) done(); }; key.addEventListener('pointerdown', e => s = [e.clientX, e.clientY]); key.addEventListener('pointermove', e => { if (s && Math.hypot(e.clientX - s[0], e.clientY - s[1]) > 46) { s = null; turn(); } }); key.addEventListener('pointerup', () => { if (s) { s = null; turn(); } }); key.addEventListener('keydown', e => ['Enter', ' '].includes(e.key) && !e.repeat && turn()); lock.onclick = turn; });
      N.cap(''); key.classList.remove('hot'); S.fx('creak'); leaf.classList.add('ajar'); key.classList.add('bye9'); lock.hidden = true; await wait(1500); await tell(T.come, 'm'); if (gone) return;
      root.classList.add('pass'); S.fx('steps'); if (!soft()) buzz([30, 60, 30]); await wait(900); await tell(T.went, 'n'); if (gone) return; vis.firstChild.classList.add('lean'); await tell(T.look, 'o'); if (gone) return;
      root.classList.add('blk', 'now'); S.fx('slam'); buzz(soft() ? 30 : [90, 30, 120]); await wait(1300); root.classList.remove('now'); }

    /* ── من جوه: كل خبطة، فيه حد وراه بيعدّها ── */
    async function inside() {
      vis.innerHTML = '<div class="nroom in9"><div class="leaf9"><img src="art/pro-leaf.webp" alt=""></div><button class="hit9" aria-label="خبّط على الباب"></button></div><img class="r9" src="art/reach.webp" alt="">'; root.classList.remove('pass');
      await lit(); S.quiet(.15, .5); await tell(T.shut, 'p'); if (gone) return; const b = q('.hit9'); N.note(T.bang); let c = 0;
      await new Promise(done => { let hold = 0; press(b, async e => { e.stopPropagation(); if (hold || gone) return; hold = 1; c++; S.fx('thud'); buzz(40); vis.firstChild.animate([{ translate: '0 0' }, { translate: '3px -2px' }, { translate: '-2px 2px' }, { translate: '0 0' }], 150); await wait(520); S.fx('breath'); root.style.setProperty('--c', c); N.cap(`<p class="cnt">${esc(T.count[c - 1])}</p>`, 'cn'); await wait(c > 2 ? 1500 : 500); hold = 0; if (c > 2) { b.hidden = true; done(); } }); });
      N.cap(''); await tell(T.fear, 'q'); if (gone) return; root.classList.add('grab'); S.fx(soft() ? 'breath' : 'dreadhit'); buzz(soft() ? 20 : [60, 30, 160]); await wait(soft() ? 900 : 700); root.classList.add('blk', 'now'); await wait(1300); }

    async function after() { root.classList.remove('now', 'grab'); vis.innerHTML = `<div class="pcard">${T.end.map(p => `<p>${esc(p)}</p>`).join('')}</div>`; await lit(); await N.tap(700); }
    const run = async () => { vis.innerHTML = `<div class="pcard">${T.start.map(p => `<p>${esc(p)}</p>`).join('')}</div>`; for (const s of ['box', 'lever', 'stair', 'stair2', 'stair9', 'door', 'leaf', 'phone']) new Image().src = `art/pro-${s}.webp`; await N.tap(500);
      for (const f of [box, climb, door, inside, after]) { if (gone) return; await dark(); await f(); } };
    S.mix({ wind: .12, ev: ['farDoor'] }); S.quiet(.8, .5); await Promise.race([run(), quit]); gone = true; S.hush(); S.quiet(1, 1); await N.close(root);
  }
  return { play };
};
