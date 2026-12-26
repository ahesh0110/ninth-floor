/* الجراب وساعة الجيب: الحاجتين اللي مع يحيى طول الليل.
   الجراب فيها كل اللي اتجمع (أدلة، ناس، نوتة، هدايا). الساعة بتوري وقت الليلة، ولما دقايق تضيع عقاربها بتجري قدامك. */
window.Kit = K => {
  const { S, AR } = K, wait = ms => new Promise(r => setTimeout(r, ms));
  const at = (a, r) => { const t = (a - 90) * Math.PI / 180; return `${(200 + Math.cos(t) * r).toFixed(1)} ${(290 + Math.sin(t) * r).toFixed(1)}`; };
  // حتة الوقت اللي ضاعت، من دقيقة لدقيقة
  const slice = (a, b) => b - a >= 60 ? '' : `M200 290L${at(a * 6, 119)}A119 119 0 ${b - a > 30 ? 1 : 0} 1 ${at(b * 6, 119)}Z`;
  const face = '<svg viewBox="0 0 400 480" aria-hidden="true"><path class="slice"/><path class="sec" d="M200 376V340" /><path class="hr" d="M194 302L192 262Q178 242 200 206Q222 242 208 262L206 302Z"/><path class="mnt" d="M195.5 306L195 226Q184 212 200 168Q216 212 205 226L204.500 306Z"/><circle cx="200" cy="290" r="9.500"/><circle class="dot" cx="200" cy="290" r="3.600"/><path class="shine" d="M88 246Q112 170 188 158Q132 190 112 262Q96 268 88 246Z"/></svg>';
  const make = tag => { const e = document.createElement(tag); e.className = 'watch'; e.innerHTML = `<span class="case">${face}</span><b class="nm"></b>`; return e; };
  const turn = (e, t) => { e.style.setProperty('--m', t * 6 + 'deg'); e.style.setProperty('--h', t * .5 + 'deg'); };

  /* ساعة واحدة: t بالدقايق من نص النهار */
  function Watch(e) {
    let now = null, run = 0;
    const name = (n, o) => { const b = e.querySelector('.nm'); b.textContent = n || ''; b.hidden = !n; b.style.opacity = o; };
    const near = ms => { e.classList.add('swell'); clearTimeout(near.t); near.t = setTimeout(() => e.classList.remove('swell'), ms); };
    async function to(t, lostNow) {
      if (now == null || K.calm() || t == now) { now = t; run++; turn(e, t); return; }
      const from = now, d = t - from, me = ++run, gone = e.querySelector('.slice'); now = t;
      if (!lostNow || d < 0 || d > 30) { e.classList.remove('jerk'); return turn(e, t); }
      // دقيقة ورا دقيقة، والعقرب بينط
      e.classList.add('jerk'); near(1500 + d * 230); await wait(380); gone.style.opacity = 1;
      for (let i = 1; i <= d; i++) { if (me != run) break; turn(e, from + i); gone.setAttribute('d', slice(from, from + i)); S.fx('tick', { v: .7 }); await wait(230); }
      if (me != run) return; turn(e, t); await wait(1300); if (me == run) { gone.style.opacity = 0; e.classList.remove('jerk'); }
    }
    return { to, name, near, reset: () => { now = null; } };
  }
  return { make, Watch };
};
