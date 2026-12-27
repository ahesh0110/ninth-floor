/* قواعد التقدم: مشتركة بين اللعبة وأداة الفحص. كل حاجة بتحصل بتبقى "علامة" في مجموعة واحدة. */
(function (root) {
  const ok = (need, F) => (need || []).every(n => n[0] == '!' ? !F.has(n.slice(1)) : F.has(n));
  // هدف خلص؟ done كلهم، أو any: أي n منهم
  const goal = (g, F) => ok(g.done, F) && (!g.any || g.any.filter(x => F.has(x)).length >= (g.n || 1));
  // C.talks (سؤال لكل مكان) وC.pairs (اتنين مع بعض) بيتحولوا لمشاهد عادية. cast: لازم يكونوا واقفين في نفس المكان
  const expand = C => { if (C.expanded) return C; C.expanded = 1; const who = s => line(C, s).who;
    for (const p of C.pairs || []) C.scenes.push({ ...p, who: p.who[0], with: p.who[1], at: '*', pair: 1, need: [...(p.need || []), '!theory'], card: '' });
    for (const [at, t] of Object.entries(C.talks || {})) for (const [k, a] of Object.entries(t.a)) { const o = Array.isArray(a) ? { lines: a } : a, q = t.q[C.characters[k].f ? 1 : 0]; C.scenes.push({ ...o, id: `t_${at}_${k}`, who: k, at, topic: 1, ch: Math.max(o.ch || 1, C.places[at].ch || 1), need: [...(o.need || []), '!theory'], card: q, cast: [...new Set([t.host, ...o.lines.map(who)])].filter(x => C.characters[x] && x != k), lines: ['أنت: ' + q, ...o.lines] }); } return C; };
  const actions = C => [ // كل فعل ممكن اللاعب يعمله
    ...C.scenes.map(s => ({ ...s, kind: 'scene' })),
    ...Object.entries(C.floors).flatMap(([f, x]) => [...(x.items || []), ...(x.inner?.items || []).map(i => ({ ...i, need: [...x.inner.need, ...(i.need || [])] })), ...Object.values(x.rooms || {}).flatMap(r => r.items.map(i => ({ ...i, need: [...r.need, ...(i.need || [])] })))].map(i => ({ ...i, kind: 'item', floor: +f }))),
    ...(C.peeks || []).map(p => ({ ...p, kind: 'peek' })),
    ...C.links.map(l => ({ ...l, kind: 'link', need: [l.a, l.b, ...(l.need || [])] })),
    ...(C.secret || []).map(s => ({ ...s, kind: 'secret' })),
    ...(C.self?.asks || []).map(m => ({ id: m.id, ch: m.ch, need: m.after, lines: m.lines, pick: { q: m.q, o: m.o }, kind: 'self' })),
    ...Object.entries(C.puzzles).map(([id, p]) => ({ id, ...p, kind: 'puzzle' })),
    ...(C.theory ? [{ id: 'theory', kind: 'theory', ch: C.theory.ch, need: C.theory.need, gives: C.theory.gives }] : [])];
  const fire = (a, F) => { F.add(a.id); (a.gives || []).forEach(g => F.add(g)); (a.ask || []).forEach?.(q => (q.gives || []).forEach(g => F.add(g))); if (a.pick && !a.pick.o.some(o => F.has(o.set))) { F.add(a.pick.o[0].set); (a.pick.o[0].gives || []).forEach(g => F.add(g)); } };
  const here = (C, k, ch, F) => C.characters[k] && (C.characters[k].from || 1) <= ch && (!F || ok(C.characters[k].need, F));
  const can = (C, a, F, ch) => (a.ch || 1) <= ch && ok(a.need, F) && (!a.who || here(C, a.who, ch, F)) && (!a.with || here(C, a.with, ch, F));
  // يلعب كل المتاح لحد فصل معيّن. بيستخدمه الفحص ووضع الكاتب
  const solve = (C, upTo) => { const F = new Set, log = []; for (let ch = 1; ch <= upTo; ch++) { F.add('ch' + ch); let go = true; while (go) { go = false; for (const a of actions(C)) if (!F.has(a.id) && can(C, a, F, ch)) { fire(a, F); log.push([ch, a.id]); go = true; } } } return { F, log }; };
  const MOODS = { 'هادي': 'calm', 'هادية': 'calm', 'متوتر': 'nervous', 'متوترة': 'nervous', 'مفاجأة': 'shock', 'باصص': 'side', 'باصة': 'side', 'غضبان': 'angry', 'غضبانة': 'angry', 'بيزعق': 'shout', 'بتزعق': 'shout', 'مبسوط': 'smile', 'مبسوطة': 'smile', 'حزين': 'sad', 'حزينة': 'sad', 'مغمض': 'shut', 'مغمضة': 'shut' };
  const MOVES = { 'يقرب': 'lean', 'يرجع': 'back', 'يهز راسه': 'no', 'يومي': 'nod', 'يترعش': 'shiver', 'يشاور': 'point', 'يضحك': 'laugh', 'ينحني': 'bow', 'يرفع كتافه': 'shrug', 'يلف': 'turn' };
  const move = s => MOVES[s.replace(/[\u064b-\u0652]/g, '').replace(/^ت/, 'ي').replace('راسها', 'راسه').replace('كتافها', 'كتافه')];
  // ~موج~ *رعشة* _خبطة_  ->  [{w:'كلمة', k:'wv'|'sk'|'hit'|''}]
  const words = s => { const o = []; let k = ''; for (const part of s.split(/([~*_^#%@])/)) { const n = { '~': 'wv', '*': 'sk', '_': 'hit', '^': 'joy', '#': 'rage', '%': 'sad', '@': 'laugh' }[part]; if (n) { k = k == n ? '' : n; continue; } part.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) o.gap = 1; else { const glue = o.length && !o.gap; o.push({ w, k, glue }); o.gap = 0; } }); } return o; };
  const small = (c, ch) => Array.isArray(c.small) ? c.small : Object.entries(c.small || {}).filter(([n]) => +n <= ch).at(-1)?.[1] || [];
  const plain = s => s.replace(/[~*_^#%@]/g, '');
  const CUES = { 'جرس': 'bell', 'جرس غلط': 'bell!', 'موتور': 'motor', 'باب': 'door', 'صرير': 'creak', 'خبط': 'knock', 'لمبة': 'flicker', 'قلب': 'heart', 'سلاسل': 'chain', 'نقر': 'taps', 'صرخة': 'scream', 'ورق': 'page', 'مفاتيح': 'key', 'ختم': 'stamp', 'زغرودة': 'zagh', 'سكوت': 'hush', 'موسيقى خوف': 'dread', 'خطوات': 'steps', 'نفس': 'gasp', 'همس': 'whisper', 'زمجرة': 'growl', 'أنين': 'moan', 'خضة': 'sting', 'قفل': 'jiggle', 'رزع': 'slam', 'خشب': 'wood', 'رعد': 'thunder', 'قطر': 'train' };
  // "رجب (متوتر): الكلام" | "الراوي: ..." | "أنت: ..." | "[صوت: جرس]"
  const tags = s => { const o = { mood: 'calm' }; for (const x of (s || '').split('،').map(x => x.trim()).filter(Boolean)) MOODS[x] ? o.mood = MOODS[x] : move(x) ? o.move = move(x) : o.bad = x; return o; };
  const line = (C, s) => { const c = s.match(/^\[لو ([^\]]+)\]\s*/); if (c) return { ...line(C, s.slice(c[0].length)), iff: c[1].trim().split(/\s+/) }; let m = s.match(/^\[صوت:\s*(.+?)\]$/); if (m) return { cue: CUES[m[1]], raw: m[1] }; m = s.match(/^([^:(«]{1,24}?)\s*(?:\(([^)]*)\))?\s*:\s*([\s\S]+)$/); if (!m) return { who: 'narrator', text: s };
    const n = m[1].trim(), k = n == 'الراوي' ? 'narrator' : n == 'أنت' ? 'you' : Object.keys(C.characters).find(k => [C.characters[k].short, C.characters[k].name].includes(n)); return { who: k, name: n, ...tags(m[2]), text: m[3].trim() }; };
  // اختيارات بتسيب علامة: ردود اللاعب (pick) والصفحة اللي بتتقطع
  const picks = C => [...(C.self?.asks || []).flatMap(m => m.o.map(o => ({ ...o, id: m.id }))), ...(C.secret || []).filter(s => s.pick).flatMap(s => s.pick.o.map(o => ({ ...o, who: s.who, id: s.id }))), ...(C.omens || []).filter(o => o.folk).flatMap(o => Object.entries(o.folk).map(([k, x]) => ({ t: 'mask', set: 'hurt_' + k, who: k, id: o.id, mem: x.mem }))), ...C.scenes.filter(s => s.pick).flatMap(s => s.pick.o.map(o => ({ ...o, who: s.who, id: s.id }))), ...(C.omens || []).flatMap(o => (o.o || []).map(x => ({ ...x, id: o.id })))];
  const api = { expand, goal, picks, small, words, plain, ok, actions, fire, can, here, solve, line, MOODS, CUES };
  if (typeof module != 'undefined') module.exports = api; else root.Logic = api;
})(this);
