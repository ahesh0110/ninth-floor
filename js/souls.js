/* روح الشخصيات: حكاية كل واحد في الجراب، والقعدة الخاصة معاه، والحاجة اللي بيديهالك. الكلام كله في cases/ninth-souls.js.
   القرب من حد = المشاهد اللي سمعتها منه + كلامه العادي (كل كلام مرة). في G: near اللي اتقال عليه جديد، read اللي قريته، sat قعدت معاه في أنهي فصل */
window.Souls = K => {
  const { esc, S, L, AR, mug } = K, C = () => K.C(), F = () => K.F(), G = () => K.G(), X = k => C()?.souls?.[k], she = k => K.isF(k) ? 1 : 0, STEPS = [1, 3, 5];
  const chats = k => { let n = 0; for (let ch = 1; ch <= G().ch; ch++) n += Math.min(G().idle?.[k + ch] || 0, L.small(C().characters[k], ch).length); return n; };
  const sat = k => !!F()?.has('sit_' + k), near = k => K.heard(k).length + chats(k), lost = k => F().has('lose_' + k);
  const life = k => { const x = X(k); if (!x) return []; const n = near(k); return x.life.map((l, i) => ({ t: l.t || l, on: L.ok(l.need, F()) && (i == x.life.length - 1 ? sat(k) : n >= STEPS[i]) })); };
  const open = k => life(k).filter(l => l.on).length, ready = k => { const s = X(k)?.sit; return !!s && !sat(k) && !lost(k) && !K.away(k) && G().ch >= s.ch && K.view() != 9 && !F().has('theory') && L.ok(s.need, F()) && near(k) >= 2; };
  const unread = k => !lost(k) && open(k) > (G().read?.[k] || 0);
  // سطر جديد في صفحة حد؟ يتقال مرة، ومن غير ما يغطي على رسالة تانية
  function news() { if (!C()?.souls || !G() || !F() || document.querySelector('#toast .paper')) return; const m = G().near ||= {}; for (const k in C().souls) { if (lost(k)) continue; const n = open(k), was = m[k] || 0; if (n <= was) continue; const first = !Object.keys(m).length; m[k] = n; if (first) K.toast(C().near.first.replace('{مين}', C().characters[k].short), 4600); else if (was) K.toast(C().near.more.replace('{مين}', C().characters[k].short)); else continue; S.fx('pencil', { v: .5 }); break; } }
  const btn = k => ready(k) ? `<button class="paper btn" data-near="${k}">${C().near.sit[she(k)]}</button>` : '', card = k => ready(k) ? X(k).sit.card : '';
  async function sit(k) { if (!ready(k)) return; const s = X(k).sit, q = C().places[G().pos[k]]; K.visit(q.floor); K.unpick(); if (K.view() == 'town' && q.room) { await K.enter(q.floor); await K.wait(120); }
    const id = 'sit-' + k; S.quiet(.45); try { if (await K.talk(s.lines, id, 1)) return K.idle(); K.busy(1); try { const o = s.o[await K.choose(s.o.map(o => o.t), s.q)]; S.fx('heart'); await K.talk(o.lines, id + '-o'); F().add(o.set); await K.talk(s.end, id + '-end'); F().add('sit_' + k); (G().sat ||= {})[k] = G().ch; if (Object.keys(G().sat).length >= 5) F().add('sit_5'); (G().near ||= {})[k] = open(k); K.save(); } finally { K.busy(-1); } } finally { S.quiet(1); }
    S.fx('envelope'); K.buzz(20); K.idle(); K.toast(C().near.keep[she(k)].replace('{مين}', C().characters[k].short).replace('{حاجة}', s.keep[0]), 4600); }
  // أول كلام بعد القعدة، في فصل بعدها
  async function after(k) { const a = X(k)?.after, g = G(); if (!a || lost(k) || !g.sat?.[k] || g.sat[k] >= g.ch || F().has('sit_back_' + k)) return 0; F().add('sit_back_' + k); await K.talk(a, 'back-' + k); K.save(); return 1; }
  const taken = k => sat(k) ? C().near.taken[she(k)].replace('{مين}', C().characters[k].short) : '';
  const sheet = (ls, tail = '') => `<div class="paper diary">${ls.map(t => `<p>${esc(t)}</p>`).join('')}${tail}</div>`;
  function page(k) { const x = X(k); if (!x) return ''; (G().read ||= {})[k] = open(k); const ls = life(k), on = ls.filter(l => l.on), more = ls.length - on.length, s = she(k), N = C().near;
    return `${sat(k) ? `<h3 class="lifeh">${s ? N.gotf : N.got}</h3><div class="paper kept">${ART[k] ? `<svg viewBox="0 0 80 80" aria-hidden="true">${ART[k]}</svg>` : ''}<div><b>${esc(x.sit.keep[0])}</b><p>${esc(x.sit.keep[1])}</p></div></div>` : ''}${on.length ? `<h3 class="lifeh">${s ? 'حكايتها' : 'حكايته'}</h3>${sheet(on.map(l => l.t), more ? `<p class="rest">${more == 1 || ls.slice(0, -1).every(l => l.on) ? N.last[s] : N.left[s]}</p>` : '')}` : ''}`; }
  // صفحات بتتجمّع من كلام الناس: سامي، ويحيى نفسه
  const lines = k => C().traces[k].life.filter(l => L.ok(l.need, F())), face = k => k == 'sami' && !F().has('s_sami') ? '<span class="mug0"></span>' : mug(k, 'calm');
  const traces = () => !C().traces ? '' : `<div class="grid ppl trs">${Object.keys(C().traces).filter(k => lines(k).length).map(k => `<button class="paper clue ${lines(k).length > (G().read?.['_' + k] || 0) ? 'unread' : ''}" data-trace="${k}">${face(k)}<b>${esc(C().characters[k].short)}</b><small>${esc(C().traces[k].role)}</small></button>`).join('')}</div>`;
  function trace(k) { const t = C().traces[k], ls = lines(k); (G().read ||= {})['_' + k] = ls.length; const f = t.fade, dim = f && G().ch >= f[1] && !F().has(f[2]), more = t.life.length - ls.length; S.fx('page');
    K.frame('الجراب', `<div class="paper big who">${face(k)}<div><h3>${esc(C().characters[k].name)}</h3><p class="role">${esc(t.role)}</p></div></div>${F().has('s_' + k) ? '' : `<p class="lnote">${esc(t.about)}</p>`}${sheet(ls.map(l => l.t), dim ? `<p class="rest">${esc(f[0])}</p>` : '')}<button class="paper btn" style="width:100%;margin-top:16px" data-tab="pe">رجوع</button>`); }

  // الحاجات الصغيرة، مقصوصة من ورق
  const P = (d, f, x = '') => `<path d="${d}" fill="${f}" stroke="#1d2126" stroke-width="2" stroke-linejoin="round" ${x}/>`, W = (d, c = '#1d2126', w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ART = {
    ragab: P('M14 40Q12 28 26 27L56 25Q69 28 67 42L64 60Q40 68 17 61Z', '#e6e8c7') + P('M27 28L17 11L35 20L40 27L48 18L64 10L55 27Z', '#d3dbc6') + W('M20 53Q40 60 63 52', '#98273f', 3) + W('M46 40q-6 0-5 5M56 38v8', '#1d4a6b', 2.5),
    mona: P('M8 48L58 14L72 33L22 67Z', '#d9b98f') + P('M29 34L45 23L58 42L42 53Z', '#f1f0de') + W('M37 33l-2-6 6 3 5-4 1 6M38 37v2M46 34v2M40 43q4 2 6-2') + W('M17 49v1M22 56v1M60 24v1M64 30v1', '#1d2126', 3),
    hamada: P('M15 9L63 12L66 68L12 71Z', '#f1f0de') + W('M20 9L18 70', '#98273f', 1.5) + P('M29 24H46V59H29Z', '#547568') + W('M33 31h3M40 31h3M33 39h3M40 39h3M33 47h3M40 47h3', '#e9dc9a', 3) + W('M56 28v18M56 34l-6 7M56 34l6 7M56 46l-5 13M56 46l5 13') + '<circle cx="56" cy="23" r="5" fill="#f1f0de" stroke="#1d2126" stroke-width="2"/>',
    nawal: P('M7 43L30 38L42 13L49 14L47 37L64 34L70 24L75 25L73 45L47 49L55 67L48 69L31 51L10 51Z', '#e9dc9a') + W('M36 44h4M44 43h4M52 42h4', '#253440', 3),
    sayed: P('M21 6L59 6L61 74L19 74Z', '#f1f0de') + W('M20 40H60') + [15, 23, 31, 49, 57, 65].flatMap(y => [31, 49].map(x => `<circle cx="${x}" cy="${y}" r="3.2" fill="#1d2126"/>`)).join(''),
    hossam: P('M40 7L49 30L73 31L54 46L61 70L40 56L19 70L26 46L7 31L31 30Z', '#f6dc4e') + W('M34 26L40 13', '#fff', 3),
    gomaa: P('M9 45Q9 24 33 20Q52 17 63 30L72 32L69 41Q66 62 41 64Q15 65 9 45Z', '#e4d24c') + P('M52 18Q58 4 75 9Q70 23 56 22Z', '#547568') + W('M22 36h1M32 30h1M29 46h1M43 38h1M42 52h1M54 46h1', '#8c7f1e', 3),
    karim: P('M9 25L56 18L52 25L57 31L52 38L57 45L52 51L55 58L14 63Z', '#a9c0b4') + W('M17 34L43 30M18 42L44 39') + W('M20 52l20-3', '#98273f', 4),
    labib: '<circle cx="40" cy="40" r="30" fill="#7d8583" stroke="#1d2126" stroke-width="2"/><circle cx="40" cy="40" r="22" fill="#9aa29d" stroke="#1d2126" stroke-width="1.500"/>' + W('M31 31L49 49M49 31L31 49', '#98273f', 5),
    omsayed: P('M22 40L58 40L54 73L26 73Z', '#cfe0dc') + W('M40 66Q38 40 41 14', '#3f6352', 3) + P('M40 34Q22 34 18 21Q35 18 40 34Z', '#547568') + P('M41 27Q57 27 62 14Q46 11 41 27Z', '#6b9080') + P('M41 17Q33 9 39 2Q48 8 41 17Z', '#547568') + W('M24 50H56', '#1d4a6b', 2),
    ezzat: P('M6 19L74 17L75 62L7 64Z', '#253440') + P('M13 24L67 23L67 41L13 42Z', '#e6e8c7') + W('M19 30h40M19 36h26', '#98273f', 2) + '<circle cx="27" cy="51" r="6" fill="#e6e8c7"/><circle cx="54" cy="50" r="6" fill="#e6e8c7"/>',
    touha: P('M14 8L66 6L68 73L12 74Z', '#f1f0de') + P('M20 14L60 13L61 55L20 56Z', '#547568') + P('M29 55Q29 43 40 42Q52 43 52 55Z', '#a82a47') + P('M28 38Q24 19 41 18Q57 19 53 38Q50 45 41 45Q32 45 28 38Z', '#253440') + '<ellipse cx="41" cy="33" rx="8" ry="10" fill="#d9b98f"/>' + W('M26 66q6-7 9 0t9-1 12-2', '#1d4a6b', 2.500),
    murad: P('M25 7H32V34Q32 43 40 43Q48 43 48 34V7H55V35Q55 49 44 50V74H36V50Q25 49 25 35Z', '#aab4b2') + W('M17 12q-6 9 0 18M63 12q6 9 0 18', '#1d4a6b', 2.500),
    fekreya: P('M27 8L53 7L54 37Q56 45 67 50Q76 57 68 66Q60 72 45 67Q28 62 27 46Z', '#1d4a6b') + W('M27 16L53 15M27 21L53 20', '#e6e8c7', 2) + P('M29 48L42 45L46 57L35 60Z', '#98273f') + W('M33 50l9 6M41 48l-6 9', '#e6e8c7', 1.500)
  };
  return { news, btn, card, sit, after, taken, page, trace, traces, sat, unread, near, ready, life, ART };
};
