/* مشاهد العدّاد لوحدها: افتح اللعبة وفي آخر اللينك ‎?wahsh
   بتلعب على حفظ لوحده، فتقدّمك في اللعبة ما بيتلمسش. عايز تزوّد مشهد؟ سطر في LIST: [الفصل، الاسم، الوصف، الدالة] */
window.Wahsh = K => {
  const { el, esc, wait, S } = K, $ = q => document.querySelector(q);
  const until = async (f, ms) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await wait(120); return f(); };
  // لحظة صغيرة من js/dread.js: تظهر، وتمشي، وبعدها سطرها
  const small = (n, q) => async () => { await K.enter(n); if (await until(() => $(q), 9000)) await until(() => !$(q), 12000); await wait(4200); };
  const night = id => () => K.omen(id), inRoom = (n, id) => async () => { await K.enter(n); await wait(700); await K.omen(id); };
  const LIST = [
    [1, 'خيال في شباك السابع', 'أول مرة تلمحه', night('om1'), 'om1'],
    [1, 'إيد من صندوق البريد', 'في المدخل', small(1, '.dr-mail'), 'dr1'],
    [2, 'واقف ووشه للحيطة', 'جنب باب أم السيد', small(4, '.dr-man'), 'dr2'],
    [2, 'واقف على السطح', 'من بعيد', night('om2'), 'om2'],
    [2, 'مين بيخبط على توحة؟', 'تبص من العين', night('eye1'), 'eye1'],
    [2, 'الدور اللي بيضلم', 'بيلف في العمارة', () => K.dark(7)],
    [2, 'بيعد على صوابعه', 'عند عزت', small(6, '.dr-man'), 'dr7'],
    [3, 'واقف على السقف', 'عند أم السيد', small(4, '.dr-man'), 'dr8'],
    [3, 'المطاردة', 'تستخبى وتكتم نفَسك', async () => { await K.enter(5); await wait(900); await K.hunt(); }],
    [3, 'خيال بيعدي على السلم', 'ورا كريم', inRoom(3, 'om3'), 'om3'],
    [3, 'وش ورا كريم', 'وهو بيتكلم', async () => { await K.enter(3); await wait(700); await K.scene('s_kfoto'); }, 'dr3'],
    [3, 'شقة ٣١ بالكشاف', 'اللي تنوّر عليه ما بيتحركش', night('torch1'), 'torch1'],
    [4, 'السلم في الضلمة', 'بيمشي وراك، وبعدها بياخد صفحة', night('om4'), 'om4'],
    [4, 'واقف مكان البواب', 'في المدخل', small(1, '.dr-man'), 'dr5'],
    [4, 'أطول من السقف', 'في الدور التالت', small(3, '.dr-man'), 'dr9'],
    [5, 'بيسلّم بأدب', 'عند لبيب', small(2, '.dr-man'), 'dr10'],
    [5, 'جنبك في الطرقة', 'أقرب مرة', small(3, '.dr-man'), 'dr6'],
    [5, 'قدام الفرن، وبعدها فوق راسك', 'نزلته من فوق', night('om5'), 'om5'],
    [5, 'مين فيهم مش بني آدم؟', 'لابس وش واحد من السكان', night('mask1'), 'mask1'],
    [6, 'كتم النفس جنب سامي', 'في الدور التاسع', () => K.haunt(1, 2)],
    [6, 'الإيدين وصوت الأب', 'من اليمين والشمال', () => K.haunt(2, 3)],
    [6, 'وشه بيلف', 'النور بيطفي، ويبصلك', () => K.haunt(3, 6)],
    [6, 'المواجهة كلها', 'من أول ما تقعد قدام سامي للنهاية', () => K.haunt(0)],
    [0, 'التحذير', 'بعد تالت غلطة', () => K.warn()],
    [0, 'المسكة', 'لما الغلطات تخلص', () => K.grab()]];
  const NAMES = ['لما تغلط كتير', 'الفصل الأول', 'الفصل التاني', 'الفصل التالت', 'الفصل الرابع', 'الفصل الخامس', 'الفصل السادس'];
  const seen = new Set(JSON.parse(sessionStorage.wahsh || '[]')); let at = +sessionStorage.wahshAt || 0;
  function list() {
    $('#wahx')?.remove(); K.rest(); S.tune(null); const e = el(`<section id="wah"><header><h1>مشاهد العدّاد</h1><p>دوس على أي مشهد. تقدّمك في اللعبة مش هيتغير.</p></header>${[1, 2, 3, 4, 5, 6, 0].map(c => `<h2>${NAMES[c]}</h2>` + LIST.map((x, i) => x[0] == c ? `<button class="paper btn ${seen.has(i) ? 'was' : ''}" data-w="${i}"><b>${esc(x[1])}</b><small>${esc(x[2])}</small></button>` : '').join('')).join('')}<a href="${location.pathname}">افتح اللعبة نفسها</a></section>`);
    e.addEventListener('click', ev => { const b = ev.target.closest('[data-w]'); ev.stopPropagation(); if (b) { at = e.scrollTop; run(+b.dataset.w, e); } }); $('#app').append(e); e.scrollTop = at; }
  async function run(i, e) { const x = LIST[i]; seen.add(i); sessionStorage.wahsh = JSON.stringify([...seen]); sessionStorage.wahshAt = at; K.stage(x[0] || 4, x[4]); e.remove();
    const out = el('<button id="wahx" class="paper btn">المشاهد</button>'); out.addEventListener('click', ev => { ev.stopPropagation(); location.reload(); }); $('#app').append(out);
    await wait(500); await x[3](); await wait(700); list(); }
  return { list };
};
