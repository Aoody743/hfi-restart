/* 跑几千局，检查选课规则和常识：node test/check.js [局数] [起始种子] */
const path = require('path'), root = path.join(__dirname, '..');
for (const f of ['js/engine.js', 'data/talents.js', 'data/endings.js', 'data/courses.js', 'data/moments.js', 'data/events.js']) require(path.join(root, f));
const H = globalThis.HFI, N = +process.argv[2] || 3000, from = +process.argv[3] || 0, bad = {}, seen = {}, gpas = [];
const fail = (k, x) => { (bad[k] = bad[k] || { n: 0, eg: x }).n++; };
const STAR = ['calcbc', 'phy2', 'hug', 'macro', 'micro', 'sem'];
for (let i = from; i < from + N; i++) {
  // 和真人一样开局：三分之一选人设，其余抽天赋、用完全部点数
  const r = H.rng(i * 7919 + 1), four = r() < 0.5, attrs = {}, keys = Object.keys(H.ATTRS);
  let talents = [], pts = H.POINTS;
  if (i % 3 === 0) { const p = H.pick(H.personas, r); talents = p.talents; Object.assign(attrs, p.attrs); } else {
    const d = H.drawTalents(r); let n = 0;
    while (talents.length < 3 && n++ < 99) { const t = H.pick(d, r); if (!talents.includes(t.id) && t.c <= pts) { talents.push(t.id); pts -= t.c; } }
    keys.forEach((k) => (attrs[k] = 0));
    n = 0; while (pts > 0 && n++ < 999) { const k = H.pick(keys, r); if (attrs[k] < 10) { attrs[k]++; pts--; } }
  }
  const g = new H.Game({ talents, attrs, seed: i + 1, runs: i % 7, four, sex: i % 4 < 2 ? 'm' : 'f' });
  const all = [];
  let guard = 0;
  while (!g.over && guard++ < 200) {
    const com = !!g.f.commuter, o = g.next();
    const take = (e) => { (e && e.entries || []).forEach((x) => all.push({ m: g.m, com, card: x.card, rows: x.rows, txt: x.txt || '' })); };
    take(o);
    if (o.choice) { all.push({ m: g.m, txt: o.choice.txt || '' }); take(g.choose(Math.floor(r() * o.choice.opts.length))); }
  }
  if (guard >= 200) fail('never ends', i);
  const C = (y) => (g.courses[y] || []).map((c) => c.id), h = !!g.f.early;
  const y9 = C(9), y10 = C(10), y11 = C(11), y12 = C(12);
  if (!four && y9.length) fail('3-year has Y9', i);
  // Y9、Y10 的必上课一门不多、一门不少（照课程地图）
  const core = (l, want, extra, k) => { if (!l.length) return; want.forEach((id) => l.includes(id) || fail(`${k} without ${id}`, i)); l.forEach((id) => want.includes(id) || extra.includes(id) || fail(`${k} takes ${id}`, i)); };
  const LANG = ['fr', 'de', 'es', 'jp'], TAIL = ['cook', 'tidy', 'badm', 'pp', 'foot', 'bask', 'fence', 'fris', 'rug', 'fit'];
  if (LANG.filter((id) => y10.includes(id)).length > 1) fail('two second languages', i);
  if (!four) core(y10, ['mathh', 'physh', 'chemh', 'bioh', 'eslh', 'ecch', 'preap', 'cn9', 'geo', 'pe'], LANG, '3-year Y10');
  else {
    core(y9, ['math1', 'phys1', 'chem1', 'bio1', 'esl1', 'eap1', 'lit1', 'cn9', 'pe'], ['pot', 'mus', 'cook', 'tidy'], '4-year Y9');
    core(y10, [y10.includes('calcbc') ? 'calcbc' : 'math2', y10.includes('phy2') ? 'phy2' : 'phys2', 'chem2', 'bio2', 'esl2', 'eap2', 'lit2', 'hist0', 'cn10', 'geo'], [...LANG, ...TAIL, 'sem', 'hug', 'macro', 'micro'], '4-year Y10');
    if (y10.length) { seen.four = (seen.four || 0) + 1; if (STAR.some((id) => y10.includes(id))) seen.early = (seen.early || 0) + 1; }
  }
  const Y910 = ['math1', 'math2', 'mathh', 'phys1', 'phys2', 'physh', 'chem1', 'chem2', 'chemh', 'bio1', 'bio2', 'bioh', 'esl1', 'esl2', 'eslh', 'eap1', 'eap2', 'ecch', 'lit1', 'lit2', 'preap', 'hist0', 'cn9', 'cn10', 'geo'];
  [...y11, ...y12].forEach((id) => Y910.includes(id) && fail('Y9/Y10 course later: ' + id, i));
  // 骆驼彩蛋：只有三年制，30%，真的加 20 分
  const met = all.some((e) => /带一只骆驼进教室/.test(e.txt)); if (met && four) fail('camel for a 4-year student', i);
  if (!four) { seen.three = (seen.three || 0) + 1; if (met) seen.camel = (seen.camel || 0) + 1; }
  if (g.f.camel) { seen.rode = (seen.rode || 0) + 1; const mk = g.courses[10].find((c) => c.id === 'preap').g; if (y11.length && mk < 70) fail('camel gave no credit', mk); if (!all.some((e) => e.card === 'marks' && e.rows.some((r) => /骆驼 \+20/.test(r.n))) && y11.length) fail('no camel on the report card', i); }
  [y9, y11, y12].forEach((l) => ['preap', 'hist0'].forEach((id) => l.includes(id) && fail(id + ' outside Y10', i)));
  if (!h) STAR.forEach((id) => y10.includes(id) && fail('Y10 AP without early flag:  ' + id, i));
  if (y11.includes('sem') && !h) fail('Seminar without early flag', i);
  if ([...y11, ...y12].includes('res') && ![...y10, ...y11].includes('sem')) fail('Research without Seminar', i);
  [[11, [y9, y10], y11], [12, [y9, y10, y11], y12]].forEach(([y, before, now]) => {
    if (!now.length) return; const got = (id) => now.includes(id) || before.flat().includes(id);
    if (now.includes('pcm') && !got('calcab') && !got('calcbc')) fail('Physics C without Calculus', i);
    if (now.includes('pce') && !got('pcm')) fail('E&M without Mechanics', i);
    if (now.includes('mult') && !before.flat().includes('calcbc')) fail('Multivariable without BC', i);
    if (now.includes('calcab') && got('calcbc')) fail('AB with or after BC', i);
    const en = now.filter((id) => ['ela', 'ela2', 'elaa', 'lang', 'lit'].includes(id)); if (!en.length || en.length > (y === 11 ? 2 : 1)) fail(en.length + ' English courses in Y' + y, i + ' ' + en);
    if (now.includes('lang') && now.includes('lit')) fail('two AP English courses in one year', i);
    ['math', 'sci', 'soc'].forEach((a) => now.some((id) => H.AREA[a].includes(id)) || fail(`Y${y} has no ${a}`, i + ' ' + now));
    if (y === 11 && now.includes('ela2')) fail('English 12 in Y11', i); if (y === 12 && (now.includes('ela') || now.includes('elaa'))) fail('English 11 in Y12', i);
  });
  const ap = [...y10, ...y11, ...y12].filter((id) => H.courses[id].lv === 'ap'); if (new Set(ap).size !== ap.length) fail('same AP twice', i);
  if (y12.length && ![...y9, ...y10, ...y11, ...y12].some((id) => H.AREA.art.includes(id))) fail('graduates without Arts', i);
  Object.values(g.courses).flat().forEach((c) => { if (H.courses[c.id].pf ? c.g : c.pf) fail('P/F course with a score', c.id); if (g.f.ending !== 'transfer' && y12.length && g.m >= 34 && !c.g && !c.pf) fail('no mark', c.id); });
  if (g.f.ending === 'transfer') { seen.transfer = (seen.transfer || 0) + 1; if (g.m >= 24) fail('transfer in Y12', i); if (![1, 6].includes(g.month)) fail('transfer mid-semester', i); }
  if (g.f.ending !== 'transfer') gpas.push(g.gpa);
  const f = g.finish(); if (!f.main) fail('no ending', i);
  f.all.forEach((e) => /\{n\}|undefined/.test(e.d) && fail('bad ending text', e.id));
  g.offers.forEach((o) => o.res === 'wl' && (H.uk.includes(o.name) || H.other.includes(o.name)) && fail('waitlist outside the US', o.name));
  if (g.offers.some((o) => o.res === 'df')) fail('unresolved deferred at graduation', i);
  if (g.offers.some((o) => o.res === 'wd' && (o.round !== 'ED' || !g.f.edin))) fail('withdrawn offer without ED binding admit', i);
  if (f.main.id === 'edcar' && !g.f.ed1in) fail('edcar without ED1 admit', i);
  all.forEach((e) => {
    seen[e.txt] = 1;
    if (/早读|\{n\}|undefined|NaN|\[object/.test(e.txt)) fail('bad text', e.txt.slice(0, 40));
    if (e.m < 12 && /卤肉饭|奥翔楼/.test(e.txt) && !/去石牌/.test(e.txt)) fail('石牌 thing at 知识城', e.m + ' ' + e.txt.slice(0, 50));
    if (e.m >= 12 && /东北门|知识城食堂|505|图书馆五楼|二十八个/.test(e.txt) && !/告别知识城/.test(e.txt)) fail('知识城 thing at 石牌', e.m + ' ' + e.txt.slice(0, 50));
    if (e.com && /室友|全宿舍/.test(e.txt)) fail('commuter has a dorm', e.txt.slice(0, 50));
  });
}
const pct = (f) => Math.round(gpas.filter(f).length / gpas.length * 100);
console.log(`GPA 93+ ${pct((x) => x >= 93)}%  90+ ${pct((x) => x >= 90)}%  80+ ${pct((x) => x >= 80)}%`);
console.log(N, 'lives,', Object.keys(seen).length, 'different entries,', seen.transfer || 0, 'transfers');
console.log(`四年制 Y10 有 ${(seen.early / seen.four * 100).toFixed(0)}% 的人选了 AP`);
console.log(`骆驼：三年制 ${seen.three} 人里 ${(seen.camel / seen.three * 100).toFixed(1)}% 遇到，${seen.rode} 人真的带了`);
Object.keys(bad).length ? (console.log(bad), process.exitCode = 1) : console.log('all rules hold');
