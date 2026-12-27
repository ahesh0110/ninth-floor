/* الجزء التاني: الفصلين الأولانيين مجانا، والباقي بدفعة واحدة. الكلام في ملف القضية: part.
   Store هي الوصلة مع المتجر. من غيرها كل الفصول مفتوحة، زي لينك التجربة دلوقتي.
   نسخة المتجر تحط قبل js/game.js:
     window.StorePlugin = { price: async () => 'السعر زي ما المتجر رجّعه', owned: async () => true لو اشترى قبل كده, buy: async () => 'ok' أو 'no' (رجع في كلامه) أو 'err' }
   ‎?part2 في آخر اللينك بتوريك اللحظة نفسها على حفظ لوحده، ومن غير دفع */
window.Store = (() => {
  const P = window.StorePlugin, demo = /[?&]part2/.test(location.search); let have = null;
  return { demo, on: !!P || demo,
    price: async () => { try { return await P?.price(); } catch { return null; } },
    owned: async () => { if (!P) return !demo || !!have; if (have) return true; try { have = await P.owned(); } catch {} return !!have || localStorage['paper-part2'] == 1; },
    buy: async () => { if (demo) { have = true; return 'ok'; } try { const r = await P.buy(); if (r == 'ok') { have = true; localStorage['paper-part2'] = 1; } return r; } catch { return 'err'; } } };
})();
window.Part = K => {
  const { el, esc, wait, S } = K;
  // بترجع true لو كمّل، وfalse لو رجع للعمارة
  async function show() {
    const c = K.C(), t = c.part, price = await Store.price() || t.price, title = c.chapters[t.after].title;
    const e = el(`<section id="p2" role="dialog" aria-label="${esc(t.name)}"><div class="p2b" style="--strip:${t.strip}"><span class="p2pg"></span><span class="p2in"><small>الفصل ${esc(t.ch)}</small>${esc(title)}</span><div class="p2f"><img src="art/${t.art}.webp" alt=""><span class="p2t"><b>${esc(window.SERIES?.name || '')}</b><small>${esc(t.name)}</small></span><strong>${esc(title).replace(/ (?=\S+ \S+$)/, '<br>')}</strong><span class="p2c"><b>${esc(t.by)}</b><i>${esc(price)}</i></span></div></div><p>${esc(t.line)}</p><div class="row"><button class="paper btn pri" data-y>${esc(t.yes)}</button><button class="paper btn" data-n>${esc(t.no)}</button></div></section>`);
    const line = e.querySelector('p'), [y, n] = [e.querySelector('[data-y]'), e.querySelector('[data-n]')]; S.quiet(.35, 1.5); K.app.append(e); S.fx('page'); setTimeout(() => e.isConnected && S.fx('knock', { v: .5 }), 1500);
    return new Promise(done => {
      const out = async ok => { y.disabled = n.disabled = true; if (ok) { S.fx('open'); e.classList.add('go'); await wait(K.calm() ? 100 : 1250); } else S.fx('page'); S.quiet(1, 1.5); done(ok); e.classList.add('bye'); await wait(500); e.remove(); };
      e.onclick = async ev => { ev.stopPropagation(); if (y.disabled) return; if (ev.target.closest('[data-n]')) return out(false); if (!ev.target.closest('[data-y], .p2b')) return; y.disabled = true; const r = await Store.buy(); if (r == 'ok') return out(true); y.disabled = false; line.textContent = r == 'no' ? t.line : t.err; };
      y.focus({ preventScroll: true });
    });
  }
  return { show };
};
