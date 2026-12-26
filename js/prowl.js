/* العدّاد جوه العمارة: بيلف دور دور، والدور اللي هو فيه بيضلم. لو دخل عليك، تستخبى وتكتم نفَسك وهو قريب. لو مسكك، بينسّيك ساكن.
   وفيه كمان: مواعيد السكان، والاسم اللي بيتكتب في المحضر، وألعاب الفصول (count, fuse, p79, race).
   الكلام كله في cases/ninth-hunt.js. الوقت هنا بالخطوة مش بالثانية: كل حاجة جديدة بتعرفها = ٢، وكل دخول أوضة = ١ */
window.Prowl = K => {
  const { $, $$, el, esc, wait, S, L, AR, toast, talk, choose, dlg } = K, C = () => K.C(), F = () => K.F(), G = () => K.G(), rnd = n => Math.random() * n | 0, mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const P = () => G().pw ||= { b: 0, fl: 8, to: 5, rest: 5, hunts: 0, heard: {}, miss: {} }, soft = () => S.set.soft || K.tale();
  const name = k => C().characters[k].short, she = k => C().characters[k].f ? 1 : 0;
  const gone = k => F().has('gone_' + k), held = k => F().has('held_' + k), away = k => !!F() && (gone(k) || held(k));
  const on = () => !!C()?.hunt && !!G() && F().has(C().hunt.on) && !C().hunt.off.some(x => F().has(x)) && G().ch < 6 && !F().has('ninth_open');
  const him = () => on() && !P().rest ? P().fl : 0, setAny = () => { [...F()].some(x => x.startsWith('gone_')) ? F().add('any_gone') : F().delete('any_gone'); };
  // إنت واقف فين: الأوضة اللي دخلتها، أو الدور اللي لسه مكلّم فيه حد من بره
  const spot = () => K.view() == 'town' ? P().at || 0 : K.view(), visit = f => { if (C()?.hunt && G()) P().at = +f || 0; };
  const flName = n => C().floors[n].name.replace(/^الدور /, 'الدور ');

  /* ─── خطوات الليلة ─── */
  function beat(n = 1) { if (!C()?.hunt || !G()) return; const p = P(); p.b += n; meets(); if (!on()) return;
    if (p.rest) { p.rest = Math.max(0, p.rest - n); if (!p.rest) { const far = C().hunt.floors.filter(f => Math.abs(f - spot()) > 2); p.fl = far.length ? far[rnd(far.length)] : 8; aim(); } return; }
    // لو الفصل طوّل وهو ما قربش، يدوّر عليك في الدور اللي إنت فيه: يسمع خطوته الأول، وبعدها بحركة يدخل
    const me = spot(), max = K.tale() || G().ch < 4 ? 1 : 2; if (p.b > 17 && !p.hunts && C().hunt.floors.includes(me)) { p.fl = p.to = me; return near(true); }
    if (p.b > 7 && p.hunts < max && C().hunt.floors.includes(me) && Math.abs(p.fl - me) > 1 && p.b > (p.next || 0)) { p.next = p.b + 6; p.to = me; p.fl = me == 8 ? 7 : me + 1; p.t = 0; return near(true); }
    p.t = (p.t || 0) + n; while (p.t >= 3) { p.t -= 3; step(); } }
  const aim = () => { const p = P(), me = spot(), fs = C().hunt.floors; p.to = fs.includes(me) && Math.random() < .55 ? me : fs[rnd(fs.length)]; };
  function step() { const p = P(); if (p.fl == p.to) aim(); const was = p.fl; p.fl += Math.sign(p.to - p.fl); if (p.fl == was) return; const me = spot(); if (!C().hunt.floors.includes(me)) return; const d = Math.abs(p.fl - me); if (d == 1) near(p.to == me || Math.sign(p.to - p.fl) == Math.sign(me - p.fl)); }
  function near(coming) { const H = C().hunt, p = P(); S.fx('taps', { v: .45, n: 3 }); S.fx('flicker'); $('#set')?.animate?.([1, .35, .9, .5, 1].map(o => ({ opacity: o })), 620); if (coming && F().has('ham_watch') && !gone('hamada')) return toast(H.ham); toast(H.near[(p.nr = (p.nr ?? -1) + 1) % H.near.length]); }
  // صوت عالي في أوضة بيجيبه: الجرامافون، البيانو، التليفزيون. وده ينفع عليك، وينفع ليك
  function noise(f) { if (!on() || P().rest || !C().hunt.floors.includes(+f)) return; const p = P(); if (p.to == f) return; p.to = +f; toast(C().hunt.noise); }

  function chapter() { const o = G().pw; if (!C()?.hunt) return; const m = live(); if (m && o) o.miss[m.id] = K.clock(); back(); G().pw = { b: 0, fl: 8, to: 5, rest: G().ch == 1 ? 0 : 4, hunts: 0, heard: o?.heard || {}, miss: o?.miss || {}, asked: o?.asked, seen: o?.seen }; }
  // جزء من وقت الفصل عدّى قد إيه، عشان ساعة اليد تمشي مع اللاعب
  const pass = cap => C()?.hunt && G()?.pw ? Math.round(cap * .7 * Math.min(1, P().b / 56)) : 0;

  /* ─── المواعيد ─── */
  const live = () => { const id = G()?.pw?.ev; return id && C().meets.find(m => m.id == id); };
  function back() { const e = G()?.pw?.evBack; if (!e) return; for (const k in e) if (G().pos[k] == e[k][1]) G().pos[k] = e[k][0]; delete P().evBack; }
  function meets() { const p = P(), m = live(); if (m && p.b > (p.evEnd ?? m.at[1])) { p.miss[m.id] = K.clock(); delete p.ev; back(); }
    if (p.ev) return; const n = (C().meets || []).find(m => m.ch == G().ch && p.b >= m.at[0] && p.b <= m.at[1] && !p.heard[m.id] && !p.miss[m.id] && L.ok(m.need, F()) && m.who.every(k => K.alive(k) && !away(k) && !F().has('lose_' + k) && G().pos[k] != 'ninth'));
    if (!n) return; p.ev = n.id; p.evNew = 1; p.evEnd = p.b + (K.tale() ? 14 : 10); p.evBack = {}; for (const k of n.who) { p.evBack[k] = [G().pos[k], n.place]; G().pos[k] = n.place; } }
  // اللي نازل في معاد، كلامه المستني في مكانه الأصلي يفضل شغال
  const posOf = k => { const e = G().pw?.evBack?.[k]; return e && G().pos[k] == e[1] ? e[0] : G().pos[k]; };
  const here = m => { const q = C().places[m.place]; return q.room ? K.view() == q.floor && !K.into() : K.view() == 'town' || K.view() == q.floor; };
  const btn = () => { const m = G() && live(); return m && here(m) ? `<div class="row crewrow"><button class="paper btn pri" data-hear="${m.id}">قرّب واسمع</button></div>` : ''; };
  async function hear() { const m = live(), p = P(); if (!m) return; delete p.ev; p.heard[m.id] = K.clock(); await talk(m.lines, m.id); back(); K.back(1); S.fx('pencil'); toast(`لحقتهم. ${m.got}. كسبت دقيقة.`); K.save(); K.idle(); }
  const timeTab = () => { if (!C()?.meets || !G()) return ''; const p = P(), l = C().meets.filter(m => p.heard[m.id] || p.miss[m.id]); return l.length ? '<h3>مواعيد الليلة</h3>' + l.map(m => p.heard[m.id] ? `<div class="paper ord on mt"><i>${esc(p.heard[m.id].split(' ')[0])}</i>${esc(m.got)}</div>` : `<div class="mt off">${esc(m.hear)} <b>ما لحقتش.</b></div>`).join('') : ''; };

  /* ─── شكله في العمارة ─── */
  function town(host, floorTop) { $$('.hedark', host).forEach(x => x.remove()); const f = him(); if (!f) return; const U = n => `calc(var(--u) * ${n})`, d = el(`<div class="hedark" style="left:${U(100)};top:${U(floorTop(f))};width:${U(790)};height:${U(152)}"><i style="left:${26 + (f * 37 + P().b) % 48}%"></i></div>`); host.append(d); if (P().shown != f) { P().shown = f; S.fx('flicker', { v: .4 }); } }

  /* ─── بيتنادى بعد كل حركة ─── */
  let hunting = 0;
  async function idle() { if (!C()?.hunt || !G() || K.busyNow()) return; const p = P(); if (G().ch == C().blame.ch && !F().has('blamed') && K.view() == 'town') return accuse();
    if (on() && !p.seen && him() && K.view() == 'town') { p.seen = 1; K.save(); K.look(him()); await wait(700); if (K.busyNow()) return; await talk(C().hunt.first, 'hunt-first'); return K.idle(); }
    if (p.evNew && live()) { delete p.evNew; K.save(); S.fx('knock', { v: .4 }); toast(live().hear, 4600); K.redraw(); return; }
    if (him() && him() == spot() && !K.into() && !hunting) return hunt(); p.at = 0; }
  async function hunt(auto) { const max = K.tale() ? 1 : G().ch == 4 ? 3 : 2, p = P(); if (!auto && p.hunts >= max) { p.rest = 12; p.at = 0; return; } hunting = 1; p.hunts++; K.busy(1); K.hush(1); const r = await hide(); if (r) await safe(); else await caught(); p.rest = 16; p.t = 0; p.at = 0; K.hush(0); K.busy(-1); hunting = 0; K.save(); K.idle(); }
  async function safe() { const H = C().hunt, n = P().ok = (G().pwok = (G().pwok ?? -1) + 1) % H.safe.length; await talk([H.safe[n]], 'hunt-safe'); K.back(1); toast('عدّى وما خدش باله. كسبت دقيقة.'); }
  function victim() { const can = k => C().recall[k] && K.alive(k) && !away(k) && !F().has('lose_' + k) && C().scenes.some(s => s.who == k && !s.topic && F().has(s.id)); if (F().has('ham_watch') && can('hamada')) return 'hamada'; const now = Object.keys(C().recall).filter(can), near = now.filter(k => C().places[G().pos[k]]?.floor == spot()); return near.length ? near[rnd(near.length)] : now[rnd(now.length)]; }
  function take(k) { if (!k || !C().recall[k]) return; F().add('gone_' + k); setAny(); K.save(); }
  async function caught() { const H = C().hunt, k = victim(); await K.lunge(); if (!k) { await talk([H.empty], 'hunt-0'); return toast(K.lose(3)); } await talk([H.caught.replace('{مين}', name(k)), H.after], 'hunt-got'); take(k); K.redraw(); toast(`${name(k)} ${H.gone[she(k)].split('،')[0]}. ${she(k) ? 'روحلها وافتكر حكايتها' : 'روحله وافتكر حكايته'}.`, 5200); }

  /* ─── اللي واقف ووشه للحيطة، واللي واقف جنب حسام ─── */
  function card(k) { const c = C().characters[k], B = C().blame, H = C().hunt, h = held(k), host = K.host(); S.fx(h ? 'open' : 'taps', { v: .5, n: 3 });
    host.innerHTML = `<div class="paper curl slip who">${K.mug(k, h ? 'sad' : 'shut', h ? '' : 'facing')}<div><h3>${esc(h ? c.name : '...')}</h3><p>${esc(h ? B.hold[0] : H.gone[she(k)])}</p></div><div class="row m"><button class="paper btn pri" data-${h ? 'free' : 'recall'}="${k}">${h ? B.hold[1] : she(k) ? 'رجّعها' : 'رجّعه'}</button><button class="paper btn" data-do="idle">${she(k) ? 'سيبها' : 'سيبه'}</button></div></div>`; }
  async function recall(k) { const R = C().recall[k], p = P(), n = (p.q ||= {})[k] = (p.q[k] ?? rnd(R.q.length) - 1) + 1, q = R.q[n % R.q.length], o = mix(q.slice(1)); K.busy(1); const i = await choose(o, `${q[0]}`); K.busy(-1);
    if (o[i] == q[1]) { F().delete('gone_' + k); setAny(); S.fx('heart'); K.redraw(); await talk([R.back], 'back-' + k); S.fx('clue'); toast(`${name(k)} ${she(k) ? 'رجعت' : 'رجع'}.`); K.save(); return K.idle(); }
    S.fx('thud'); await talk([C().hunt.no], 'recall-no'); toast(K.bad(2)); K.hud(); K.save(); K.idle(); }

  /* ─── المحضر ─── */
  async function accuse() { const B = C().blame; if (F().has('blame_wait') && (P().b || 0) < (G().bw || 0)) return; K.busy(1); await talk(B.open, 'blame'); await naming(); K.busy(-1); K.save(); K.idle(); }
  async function naming() { const B = C().blame; for (;;) { const o = mix(B.o), i = await choose([...o.map(x => x.t), B.later], B.q); if (i == o.length) { F().add('blame_wait'); G().bw = P().b + 8; await talk(B.wait, 'blame-w'); toast(K.lose(2)); return; }
      const x = o[i], c = await K.pick(B.prove[0], B.prove[1], 'استنى، هغيّر الاسم'); if (!c) continue; if (x.ok && !x.ok.includes(c)) { await talk(x.no, 'blame-no'); continue; }
      F().add('blamed'); S.fx('stamp'); if (x.k == 'all') { F().add('blame_all'); await talk(x.lines, 'blame-all'); K.back(x.back); toast(`كسبت ${AR(x.back)} دقايق.`); return; }
      await talk(x.lines, 'blame-' + x.k); F().add('held_' + x.k); (G().heldAt ||= {})[x.k] = G().pos[x.k]; G().pos[x.k] = 'kiosk'; F().delete('gone_' + x.k); setAny(); toast(B.said, 5200); return; } }
  async function free(k) { const B = C().blame; K.busy(1); const c = await K.pick(B.btn, B.ask, 'رجوع'); if (!c) { K.busy(-1); return K.idle(); } if (!B.free.includes(c)) { await talk(B.nofree, 'free-no'); toast(K.bad(1)); K.busy(-1); K.hud(); return K.idle(); }
    await talk(B.freed, 'freed'); F().delete('held_' + k); G().pos[k] = G().heldAt?.[k] || C().characters[k].home; if (G().pos[k] == 'kiosk') G().pos[k] = C().characters[k].home; K.redraw(); await talk([B.back[k]], 'freed-' + k); toast(K.bad(4)); K.busy(-1); K.hud(); K.save(); K.idle(); }

  /* ─── الاستخباية ───
     هو بيعدّي قدامك كذا مرة. اكتم نفَسك وهو قريب، وخد نفَس وهو بعيد. لو خلص الهوا أو اتنفست وهو جنبك، بيسمعك */
  const FORE = {
    door: '<path d="M0 0H38L34 140H0Z"/><path d="M78 0H100V140H82Z"/><path class="ln" d="M36 0L32 140M80 0L84 140"/>',
    low: '<path d="M0 140V96Q14 84 30 91T62 88T100 94V140Z"/><path class="ln" d="M0 97Q14 85 30 92T62 89T100 95"/>',
    slats: '<path d="M0 0H100V6H0ZM0 20H100V27H0ZM0 42H100V49H0ZM0 64H100V71H0ZM0 86H100V93H0ZM0 108H100V140H0Z"/><path d="M0 0H8V140H0ZM92 0H100V140H92Z"/>',
    beads: [...Array(11)].map((_, i) => `<path class="bd" d="M${3 + i * 9.5} 0Q${1 + i * 9.5} 60 ${4 + i * 9.5} 122"/>`).join('') + '<path d="M0 0H100V9H0Z"/>',
    stairs: '<path d="M0 0H100V12L74 14V30L50 32V48L26 50V66L0 68Z"/><path d="M0 140V112L100 122V140Z"/>' };
  let cur = null;
  function hide() { return new Promise(async done => { const H = C().hunt, set = C().floors[spot()]?.set || 'landing', spots = H.rooms[set] || H.rooms.landing, badI = rnd(spots.length), first = !G().hid, easy = soft(), calm = K.calm(); G().hid = 1;
    const root = el(`<section id="hide" aria-label="استخبى"><div class="hroom"><img src="art/${set}-1.webp" alt=""><img src="art/${set}-2.webp" alt=""></div><div class="hdark"></div><div class="hfore"></div><p class="hcap" aria-live="polite"></p><div class="hctl"></div></section>`), cap = $('.hcap', root), ctl = $('.hctl', root), say = t => cap.textContent = t || ''; $('#app').append(root); requestAnimationFrame(() => root.classList.add('on')); S.quiet(0, .5); S.fx('flicker'); setTimeout(() => S.fx('creak'), 500);
    say(H.come[set]); await wait(1500); say(spots[badI][2]); ctl.innerHTML = `<div class="hbar"><i></i></div>${spots.map((s, i) => `<button class="paper btn" data-s="${i}">${esc(s[0])}</button>`).join('')}`; const T = (easy ? 14 : first ? 11 : 8) * 1000, bar = $('.hbar i', ctl); bar.animate([{ transform: 'none' }, { transform: 'scaleX(0)' }], { duration: T, fill: 'forwards' }); cur = { ok: (badI + 1) % spots.length };
    const got = await new Promise(r => { const t = setTimeout(() => r(-1), T); ctl.onclick = e => { const b = e.target.closest('[data-s]'); if (b) { clearTimeout(t); r(+b.dataset.s); } }; }); ctl.onclick = null; ctl.innerHTML = ''; const hard = got < 0 || got == badI, sp = spots[got < 0 ? badI : got]; S.fx('drawer');
    $('.hfore', root).innerHTML = `<svg viewBox="0 0 100 140" preserveAspectRatio="none">${FORE[sp[1]]}</svg>`; root.classList.add('hid'); const b = Beast.make({ cls: 'hhim search', act: 'search', wide: 1, sharp: .7, sfx: S }), box = el('<div class="hwalk"></div>'); box.append(b); $('.hdark', root).after(box);
    say(got < 0 ? 'ما لحقتش تختار. استخبيت في أقرب حتة، وهو باصص عليها.' : hard ? 'ده المكان اللي هو كان بيبص عليه. هيقف قدامك كتير.' : 'هو في الأوضة. دوس واكتم نفَسك لما يقرب، وسيب لما يبعد.');
    ctl.innerHTML = '<div class="hair"><i></i></div><button class="paper btn hold"><span>دوس مطوّل واكتم نفَسك</span></button>'; const h = $('.hold', ctl), txt = $('span', h), airBar = $('.hair i', ctl); let hold = false, air = 1, choke = 0, sus = 0, last = 0, x = -1.7, i = 0, t0 = 0, x0 = x, beatAt = 0, over = 0, said = 0; const slow = easy ? 1.25 : 1, dir = Math.random() < .5 ? 1 : -1;
    const down = e => { if (e.repeat) return; e.preventDefault(); hold = true; h.classList.add('on'); S.fx('gasp', { v: .25 }); }, up = () => { hold = false; h.classList.remove('on'); }; h.addEventListener('pointerdown', e => { down(e); try { h.setPointerCapture(e.pointerId); } catch {} }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) h.addEventListener(n, up); h.addEventListener('contextmenu', e => e.preventDefault()); h.addEventListener('keydown', e => ['Enter', ' '].includes(e.key) && down(e)); h.addEventListener('keyup', e => ['Enter', ' '].includes(e.key) && up()); h.focus({ preventScroll: true });
    // [المكان، وقت المشي، وقت الوقوف]. القريب بين -٠.٤٢ و٠.٤٢
    const W = hard ? [[-.9, 1.5, .5], [.1, 1.3, 2.2], [.95, 1.2, 1.5], [-.1, 1.2, 2.3], [-1, 1.2, 1.4], [.05, 1.1, 1.9], [1.8, 1.7, 0]] : [[-.9, 1.6, .9], [.1, 1.4, 1.5], [.95, 1.3, 1.6], [-.05, 1.3, 1.9], [-1.9, 1.7, 0]];
    cur = { near: () => Math.abs(x) < .62 }; const end = async ok => { over = 1; cur = null; up(); if (ok) { say(''); S.fx('steps', { v: .3 }); } S.quiet(1, 2); root.classList.remove('on'); if (!ok) root.classList.add('cut'); await wait(ok && !calm ? 480 : 40); root.remove(); done(ok); };
    const f = t => { if (over || !root.isConnected) return; const dt = Math.min(.05, (t - (last || t)) / 1000); last = t; if (document.hidden) return requestAnimationFrame(f); t0 += dt; const [to, go, stay] = W[i], g = go * slow; if (t0 < g) { const k = t0 / g; x = x0 + (to - x0) * k * k * (3 - 2 * k); } else { x = to; if (t0 > g + stay) { if (++i >= W.length) return end(true); x0 = to; t0 = 0; } }
      const close = Math.abs(x) < .42, k = Math.max(0, 1 - Math.abs(x) / 1.1); box.style.transform = `translate3d(${x * dir * 58}%,0,0) scale(${(1 + k * .5).toFixed(3)})`; choke = Math.max(0, choke - dt); const quiet = hold && !choke;
      if (quiet) { air -= dt / (easy ? 6.2 : K.own('mint') ? 5.6 : 4.7); if (air <= 0) { air = 0; choke = 1; S.fx('gasp'); if (close) sus += .55; } } else air = Math.min(1, air + dt / 1.5);
      if (close && !quiet) { sus += dt / (easy ? 1.5 : .85); if (!said) { said = 1; say('سامعك. اكتم!'); K.buzz(50); } } else { sus = Math.max(0, sus - dt / 4); if (said && !close) { said = 0; say('بِعد. خد نفَسك.'); } else if (easy || first) { const m = Math.abs(x) < .72 && i > 0 && Math.abs(to) < .5 ? 'بيقرب. اكتم نفَسك.' : close ? '' : i ? 'بِعد. خد نفَسك.' : ''; if (m && cap.textContent != m) say(m); } }
      airBar.style.transform = `scaleX(${air})`; root.style.setProperty('--sus', Math.min(1, sus).toFixed(2)); h.classList.toggle('choke', !!choke); txt.textContent = choke ? 'خلص نفَسك!' : quiet ? 'ما تتنفسش' : 'دوس مطوّل واكتم نفَسك'; if (t > beatAt) { beatAt = t + 950 - k * 480; S.fx('heart', { v: .4 + k * .6 }); } if (sus >= 1) return end(false); requestAnimationFrame(f); }; requestAnimationFrame(f); }); }

  /* ─── ألعاب الفصول ─── */
  const GAMES = {
    async count() { const Z = C().count; let clean = 1; K.look(5); for (let r = 0; r < Z.rounds.length; r++) { const n = Z.rounds[r]; await talk([Z.ready[r]], 'count-' + r); K.look(n == 9 ? 7 : 5, n == 9); await wait(900); const fl = n == 9 ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : mix([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, n), host = $('#dolls'); K.host().innerHTML = '<div class="paper slip"><p>عدّ معاه...</p></div>';
        for (const f of fl) { const w = K.glow(f); host.append(w); S.fx('switch', { v: .5 }); if (f == 9) S.fx('bell', { wrong: 1, v: .4 }); await wait(r == 0 ? 640 : r == 1 ? 380 : 430); if (r < 2) w.classList.add('bye'); setTimeout(() => w.remove(), r < 2 ? 260 : f == 9 ? 900 : 2600); if (r < 2) await wait(120); } await wait(500);
        const opts = mix([n, n - 1, n == 9 ? 7 : n + 1]).sort((a, b) => a - b); cur = { ok: opts.indexOf(n) }; const i = await choose(opts.map(AR), Z.ask); cur = null; if (opts[i] != n) { clean = 0; S.fx('thud'); await talk([Z.no], 'count-no'); r--; continue; } S.fx('clue'); await talk([Z.ok[r]], 'count-ok' + r); }
      if (clean) { K.back(1); toast(Z.perfect); } },

    async fuse() { const Z = C().fuse, top = mix([1, 2, 3, 4, 5, 6, 7, 8, 9]), X = i => 26 + i * 43.5, y0 = 66, y1 = 336, col = ['#98273f', '#1d4a6b', '#547568'], ORD = K.ord; let miss = 0; const bot = mix([0, 1, 2, 3, 4, 5, 6, 7, 8]); // bot[i]: السكينة اللي واصل ليها سلك المكان i
      const wires = top.map((f, i) => { const a = X(i), b = X(bot[i]), m = (y0 + y1) / 2, w = (i % 2 ? 1 : -1) * (30 + i * 5), d = `M${a} ${y0}C${a + w} ${m - 40} ${b - w} ${m + 30} ${b} ${y1}`; return `<path d="${d}" stroke="#14181c" stroke-width="9"/><path d="${d}" stroke="${col[(i * 2 + (f == 9 ? 1 : 0)) % 3]}" stroke-width="5.500"/>`; }).join('');
      await new Promise(r => { const g = overlay(Z.title, Z.text, `<svg class="fz" viewBox="0 0 400 440"><path class="bd" d="M4 8L396 3L398 434L2 438Z"/>${wires}${top.map((f, i) => `<g class="soc" data-f="${f}"><path d="M${X(i) - 18} 26L${X(i) + 17} 24L${X(i) + 18} 65L${X(i) - 17} 66Z"/><text x="${X(i)}" y="55">${f == 9 ? '؟' : AR(f)}</text></g>`).join('')}${bot.map((_, i) => `<g class="sw" data-sw="${i}" tabindex="0" role="button" aria-label="سكينة ${AR(i + 1)}"><rect class="hit" x="${X(i) - 21}" y="${y1 - 4}" width="42" height="104"/><path class="bs" d="M${X(i) - 15} ${y1}L${X(i) + 14} ${y1 - 2}L${X(i) + 15} ${y1 + 88}L${X(i) - 14} ${y1 + 90}Z"/><path class="lv" d="M${X(i) - 5} ${y1 + 44}L${X(i) - 7} ${y1 + 8}L${X(i) + 7} ${y1 + 8}L${X(i) + 5} ${y1 + 44}Z"/></g>`).join('')}</svg>`); cur = { ok: bot[top.indexOf(9)] };
        const pull = async e => { const s = e.target.closest?.('[data-sw]'); if (!s || s.classList.contains('off') || e.type == 'keydown' && !['Enter', ' '].includes(e.key)) return; const i = +s.dataset.sw, f = top[bot.indexOf(i)]; s.classList.add('off'); S.fx('switch'); S.fx('thud', { v: .5 }); $(`.soc[data-f="${f}"]`, g).classList.add('dead'); if (f == 9) { S.fx('flicker'); await wait(900); g.remove(); cur = null; return r(); } note(g, Z.yell[miss++ % Z.yell.length].replace('{ن}', ORD[f - 1].replace(/^ال/, '')) + ' ' + K.bad(1)); K.hud(); }; g.addEventListener('click', pull); g.addEventListener('keydown', pull); });
      if (!miss) { K.back(2); toast(Z.first); } await talk(Z.done, 'fuse-done'); },

    async p79() { const Z = C().p79, at = {}; let sel = null; await new Promise(r => { const g = overlay(Z.title, Z.text, `<div class="b79">${Z.spots.map(s => `<button class="r79" data-r="${s[0]}"><b>${esc(s[1])}</b><span></span></button>`).join('')}</div><div class="t79"></div><button class="paper btn pri" data-ok79 disabled>${esc(Z.ok)}</button>`); cur = { p79: Z.who.map(w => [w[0], w[3]]) };
        const draw = () => { for (const s of Z.spots) $(`[data-r="${s[0]}"] span`, g).innerHTML = Z.who.filter(w => at[w[0]] == s[0]).map(tok).join(''); $('.t79', g).innerHTML = Z.who.filter(w => !at[w[0]]).map(tok).join('') || '<p>كل واحد في مكان. متأكد؟</p>'; $('[data-ok79]', g).disabled = Z.who.some(w => !at[w[0]]); $$('.tk', g).forEach(t => t.classList.toggle('sel', t.dataset.t == sel)); }, tok = w => `<i class="tk" data-t="${w[0]}">${K.mugOf(w[2])}<em>${esc(w[1])}</em></i>`, put = (k, s) => { if (s) at[k] = s; else delete at[k]; sel = null; S.fx('drop'); draw(); }; draw();
        let d = null; g.addEventListener('pointerdown', e => { const t = e.target.closest('.tk'); if (t) d = { t, x: e.clientX, y: e.clientY, k: t.dataset.t }; }); g.addEventListener('pointermove', e => { if (!d) return; if (!d.g && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) { d.g = d.t.cloneNode(true); d.g.classList.add('fly'); g.append(d.g); d.t.style.opacity = .25; d.o = g.getBoundingClientRect(); S.fx('drag'); } if (d.g) d.g.style.transform = `translate(${e.clientX - d.o.left - 28}px,${e.clientY - d.o.top - 60}px)`; });
        const drop = e => { const o = d; d = null; if (!o) return; if (o.g) { o.g.remove(); const r = document.elementFromPoint(e.clientX, e.clientY - 16)?.closest?.('.r79') || document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.r79'); put(o.k, e.type == 'pointerup' ? r?.dataset.r : at[o.k]); g.eat = performance.now(); } }; g.addEventListener('pointerup', drop); g.addEventListener('pointercancel', drop);
        g.addEventListener('click', e => { if (performance.now() - (g.eat || -999) < 60) return; const t = e.target.closest('.tk'), s = e.target.closest('.r79'); if (t && (!sel || sel == t.dataset.t || !s)) { sel = sel == t.dataset.t ? null : t.dataset.t; S.fx('tick'); return draw(); } if (s && sel) return put(sel, s.dataset.r); if (e.target.closest('[data-ok79]')) { const n = Z.who.filter(w => at[w[0]] == w[3]).length; if (n == Z.who.length) { S.fx('bell', { wrong: 1 }); g.classList.add('won'); cur = null; setTimeout(() => { g.remove(); r(); }, K.calm() ? 300 : 1500); return; } S.fx('thud'); note(g, (n ? Z.no[0].replace('{ن}', AR(n)) : Z.no[1]) + ' ' + K.bad(3)); K.hud(); } }); }); await talk(Z.done, 'p79-done'); },

    // سباق السلم: الضلمة نازلة دور دور، وكل باب بيتفتح بحاجة ما يعرفهاش غير صاحبه
    async race() { const Z = C().race, order = [['murad', 8], ['touha', 7], ['ezzat', 6], ['mona', 5], ['omsayed', 4], ['labib', 2]].filter(([k]) => !away(k) && !F().has('lose_' + k)), T = K.tale() || S.set.soft ? 13 : 8.5, dark = [], host = $('#dolls'); if (K.view() != 'town') { $('#panel').innerHTML = ''; await K.leave(); } await talk(Z.open, 'race'); S.quiet(.3, 1); let lost = 0, bars = 0; const cover = f => { if (dark.includes(f)) return; dark.push(f); const w = K.shade(f); host.append(w); S.fx('thud'); }; K.look(8);
      for (const [k, f] of order) { K.look(f); const R = C().recall[k], q = R.q[rnd(R.q.length)], o = mix(q.slice(1)), box = K.host(); let left = T; box.innerHTML = `<div class="paper slip race"><h3>${esc((she(k) ? Z.askf : Z.ask).replace('{مين}', name(k)))}</h3><p>${esc(q[0])}</p><div class="hbar"><i></i></div></div><div class="opts">${o.map((x, i) => `<button class="paper btn" data-i="${i}">${esc(x)}</button>`).join('')}</div>`; const bar = $('.hbar i', box); cur = { ok: o.indexOf(q[1]) };
        const ok = await new Promise(r => { let last = performance.now(), end = 0; box.onclick = e => { const b = e.target.closest('[data-i]'); if (!b || b.disabled || end) return; e.stopPropagation(); S.fx('knock'); if (o[+b.dataset.i] == q[1]) { end = 1; r(1); } else { b.disabled = true; left -= T * .34; S.fx('thud'); toast(Z.no, 1600); } }; const tick = t => { if (end) return; if (!document.hidden) left -= Math.min(.1, (t - last) / 1000); last = t; bar.style.transform = `scaleX(${Math.max(0, left / T)})`; if (left <= 0) { end = 1; return r(0); } requestAnimationFrame(tick); }; requestAnimationFrame(tick); }); box.onclick = null; cur = null; box.innerHTML = '';
        if (ok) { S.fx('door'); G().pos[k] = 'entry'; toast(`${name(k)}: ${Z.ok[she(k)]}`, 1500); K.redraw(1); dark.slice().forEach(f => host.append(K.shade(f))); await wait(650); } else { lost++; take(k); toast(Z.late.replace('{مين}', name(k)), 1700); await wait(500); } cover(f); if (f == 4) cover(3); await wait(380); }
      $$('.shade0').forEach(x => x.remove()); S.quiet(1, 1); K.redraw(); K.look(1); await wait(500); await talk(lost ? Z.some : Z.all, 'race-end'); } };
  const overlay = (t, p, h) => { const g = el(`<section class="gm"><div class="paper page"><h2>${esc(t)}</h2><p>${esc(p)}</p>${h}<p class="gmno" aria-live="polite"></p></div></section>`); g.addEventListener('click', e => e.stopPropagation()); $('#app').append(g); S.fx('page'); return g; }, note = (g, t) => { const n = $('.gmno', g); n.textContent = t; n.scrollIntoView({ block: 'nearest' }); if (!K.calm()) n.animate([{ translate: '6px' }, { translate: '-5px' }, { translate: '0' }], 200); };
  async function game(id) { K.busy(1); await GAMES[id](); K.busy(-1); K.save(); }

  // اللي واقف ووشه للحيطة ما ينفعش يشطب إمضته. اللي عند حسام ينفع، بس المحضر هيتقفل باسمه
  const missing = () => ['fekreya', 'labib', 'murad', 'ragab', 'nawal', 'sayed', 'ezzat'].filter(gone).map(name);
  return { away, gone, held, beat, noise, chapter, pass, btn, hear, timeTab, town, idle, take, card, recall, free, game, hunt: () => hunt(1), missing, posOf, visit, get now() { return cur; }, get state() { return G()?.pw; }, blamed: () => [...F()].some(x => x.startsWith('held_')) };
};
