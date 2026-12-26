/* نزول السلم في الضلمة (الفصل الرابع). دوس مطوّل تنزل، ولما اللي وراك يقف، سيب الزرار وما تتحركش.
   الكلام كله في ملف القضية: omens، النوع stairs. بيرجّع عدد المرات اللي اتمسك فيها. */
window.Stalk = K => {
  const { el, esc, wait, S, AR, buzz } = K, TOP = 8;
  async function play(o, pay) {
    const soft = S.set.soft, calm = K.calm(), pan = () => Math.random() * 1.2 - .6;
    const root = el(`<section id="stalk" aria-label="السلم في الضلمة"><div class="strip">${Array.from({ length: TOP }, (_, i) => `<div class="fl"><img src="art/landing-1.webp" alt=""><img src="art/landing-2.webp" alt=""><b>${AR(TOP - i)}</b></div>`).join('')}</div><div class="gloom"></div><div class="cap" aria-live="polite"></div><div class="ctl"></div></section>`);
    root.querySelector('.strip').after(Beast.make({ cls: 'him', act: 'walk', sfx: S })); const q = s => root.querySelector(s), strip = q('.strip'), him = q('.him'), cap = q('.cap'), ctl = q('.ctl'); document.querySelector('#app').append(root);
    const say = (t, cls = '') => { cap.className = 'cap ' + cls; cap.innerHTML = t ? `<p>${esc(t)}</p>` : ''; };
    const read = t => new Promise(r => { say(t); ctl.innerHTML = '<button class="paper btn pri">كمّل</button>'; setTimeout(() => ctl.firstChild.onclick = e => { e.stopPropagation(); S.fx('tick'); r(); }, 250); });
    let pos = 0, held = false, mode = 'talk', until = 0, last = 0, stepAt = 0, heartAt = 0, idle = 0, miss = 0, told = {}, stops = (soft ? [1.1, 3.4, 5.5] : [.8, 2.2, 3.1, 4.5, 5.7]), done, near = 0;
    const at = m => { mode = m; root.dataset.m = m; }, put = () => { strip.style.transform = `translateY(${-pos * 100 / TOP}%)`; him.style.setProperty('--n', near); };
    at('talk'); put(); S.mix({ fast: 1, ghost: .5, drip: .5, wind: .15, ev: ['wood', 'breath'] }); S.quiet(1, 1); requestAnimationFrame(() => root.classList.add('on'));
    for (const l of o.before) await read(l.replace(/^الراوي:\s*/, ''));
    say('دوس مطوّل عشان تنزل. ولما هو يقف، سيب الزرار وما تتحركش.', 'how');
    ctl.innerHTML = '<button class="paper btn hold"><span>دوس مطوّل وانزل</span></button>'; const h = ctl.firstChild, txt = h.firstChild;
    const down = e => { if (e.repeat) return; e.preventDefault(); held = true; h.classList.add('on'); }, up = () => { held = false; h.classList.remove('on'); };
    h.addEventListener('pointerdown', e => { down(e); try { h.setPointerCapture(e.pointerId); } catch {} }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) h.addEventListener(n, up); h.addEventListener('contextmenu', e => e.preventDefault());
    h.addEventListener('keydown', e => ['Enter', ' '].includes(e.key) && down(e)); h.addEventListener('keyup', e => ['Enter', ' '].includes(e.key) && up()); h.addEventListener('blur', up); h.focus({ preventScroll: true });
    at('walk');
    const walk = () => { at('walk'); txt.textContent = 'دوس مطوّل وانزل'; };
    async function caught() { at('caught'); up(); near = 1; put(); S.fx('boo'); if (!soft) buzz([80, 40, 200]); const cost = pay(); say(`${o.caught[miss % o.caught.length]} ${cost}`, 'bad'); miss++; txt.textContent = 'سيب الزرار'; await wait(2600); pos = Math.max(0, pos - .6); near = .25; put(); say('كمّل نزول.'); walk();
      if (miss > 1 && !ctl.children[1]) { const b = el('<button class="paper btn dark">غمّض واجري لتحت</button>'); b.onclick = e => { e.stopPropagation(); if (mode != 'caught') { pos = TOP - 1; stops = []; } }; ctl.append(b); } }
    await new Promise(r => { done = r; const f = t => { if (!root.isConnected) return; const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
      if (t > heartAt) { S.fx('heart'); heartAt = t + 6200; }
      if (mode == 'walk') {
        if (held) { idle = 0; pos += dt / (soft ? 1.7 : 2.1); if (t > stepAt) { stepAt = t + 480; S.fx('step', { v: 1, d: .42 }); setTimeout(() => S.fx('step', { v: .4 + near * .5, d: .42, rate: .8, low: 1500, pan: pan() }), 210); } }
        else if ((idle += dt) > 5) { idle = 0; near = Math.min(.8, near + .15); S.fx('step', { v: .9, rate: .78, low: 1800, pan: pan() }); say('انزل. هو كمان مستني.'); }
        const fl = TOP - Math.floor(pos); if (o.steps[fl] && !told[fl] && pos % 1 > .12) { told[fl] = 1; say(o.steps[fl]); }
        if (pos >= TOP - 1) { pos = TOP - 1; put(); return done(); }
        if (stops.length && pos >= stops[0]) { stops.shift(); at('warn'); until = t + (soft ? 1500 : 950) + miss * 350 + (window.perk?.('bread') ? 380 : 0); near = Math.min(.8, near + .16); say('هو وقف. سيب الزرار!', 'bad'); txt.textContent = 'سيب الزرار!'; S.fx('flicker'); S.fx('gasp'); if (!soft) buzz(60); }
      } else if (mode == 'warn') { if (held) pos += dt / 5; if (t > until) { if (held) caught(); else { at('listen'); until = t + (soft ? 1300 : 1900); say('ما تتحركش. بيسمع.', 'bad'); txt.textContent = 'ما تتحركش'; S.fx('taps', { v: .7, n: 3 }); } } }
      else if (mode == 'listen') { if (held) caught(); else if (t > until) { say('كمّل نزول.'); walk(); } }
      put(); requestAnimationFrame(f); }; requestAnimationFrame(f); });
    at('end'); say(''); ctl.innerHTML = ''; S.fx('slam'); near = 0; put(); await wait(900); S.quiet(0, .3); root.classList.remove('on'); await wait(calm ? 60 : 450); root.remove(); return miss;
  }
  return { play };
};
