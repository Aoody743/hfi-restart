/* 页面：首页 → 天赋 → 点数（或人设）→ 三年 → 成绩单 */
(function () {
  const H = window.HFI, app = document.getElementById('app'), over = document.getElementById('over');
  const $ = (q, el = app) => el.querySelector(q), $$ = (q, el = app) => [...el.querySelectorAll(q)];
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const RAR = ['', '稀有', '史诗', '传说'], AK = Object.keys(H.ATTRS);
  const ABOUT = { brain: '学得快，考得好', liver: '能熬夜，能赶车', mood: '见底两次就退场', soc: '求情、组队、串寝', cash: '羊驼、奶茶、冲刺班' };

  const KEY = 'hfi-restart';
  let save = { runs: 0, ends: {}, keep: null, recent: [], speed: 1, sex: Math.random() < 0.5 ? 'm' : 'f' };
  try { save = Object.assign(save, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* 无痕模式也能玩 */ }
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* 忽略 */ } };

  let stop = () => {}; // 离开游玩页时关掉自动播放
  function show(html, fn) { stop(); stop = () => {}; app.innerHTML = html; fn && fn(); const f = $('h1,h2'); if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); f.style.outline = 'none'; } }
  function wipe(fn) {
    if (calm) return fn();
    const d = document.createElement('div'); d.className = 'wipe'; over.append(d);
    setTimeout(() => { fn(); d.classList.add('out'); setTimeout(() => d.remove(), 230); }, 560);
  }

  /* ── 首页 ── */
  function matrix() {
    const F = { H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'], F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'], I: ['111', '010', '010', '010', '010', '010', '111'] };
    const rows = F.H.map((_, y) => F.H[y] + '0' + F.F[y] + '0' + F.I[y]);
    let s = '', n = 0;
    rows.forEach((r, y) => [...r].forEach((c, x) => {
      const X = 14 + x * 26, Y = 12 + y * 24;
      s += c === '1' ? `<ellipse class="f" style="animation-delay:${(x * 7 + y) * 7}ms" cx="${X}" cy="${Y}" rx="12.5" ry="9.6" fill="#2a2c33" transform="rotate(${((n++ * 37) % 16) - 8} ${X} ${Y})"/>`
        : `<ellipse cx="${X}" cy="${Y}" rx="10.5" ry="7.6" fill="none" stroke="#e8506f" stroke-width="1.4"/><text x="${X}" y="${Y + 3.4}" text-anchor="middle" font-size="9" fill="#e8506f">${'ABCDE'[x % 5]}</text>`;
    }));
    return `<svg class="matrix" viewBox="0 0 ${rows[0].length * 26 + 2} 168" role="img" aria-label="HFI">${s}</svg>`;
  }
  function home() {
    const got = Object.keys(save.ends).length;
    show(`<div class="home">${matrix()}<h1>重开模拟器</h1><p class="say">三年，或者四年。这次一定不熬夜。</p>
      <div class="menu"><button class="go" id="a">${save.runs ? '再重开一次' : '立即重开'}</button><button class="alt" id="b">直接选个人设</button>
      <div class="row"><button class="link" id="c">结局图鉴 ${got}/${H.endings.length}</button><span>${save.runs ? `已重开 ${save.runs} 次` : ''}</span></div><nav class="games" aria-label="另外两个游戏"><a href="https://hbti.hfi.one/">HBTI 人格测试</a><a href="https://neigui.hfi.one/">Group Project 有内鬼</a></nav></div></div>`, () => {
      $('#a').onclick = () => wipe(talents); $('#b').onclick = personas; $('#c').onclick = book;
    });
  }

  /* ── 抽天赋 ── */
  function talents() {
    const r = H.rng(Date.now() ^ (Math.random() * 1e9));
    let list = H.drawTalents(r, save.keep), left = 2;
    const on = new Set();
    const pts = () => H.POINTS - [...on].reduce((n, id) => n + H.talents.find((t) => t.id === id).c, 0);
    show(`<div class="head"><div style="flex:1"><h2>选天赋</h2><p>最多三个，花点数买，坏天赋倒贴</p></div><div class="pts"><b></b>点数</div></div>
      <div class="scroll"><ul id="l"></ul></div><div class="foot"><button class="alt" id="re"></button><button class="go" id="ok"></button></div>`, () => {
      const paint = () => {
        const p = pts();
        $('.pts b').textContent = p;
        $('#l').innerHTML = list.map((t) => { const me = on.has(t.id), no = !me && (on.size >= 3 || t.c > p); return `<li><button class="tal r${t.r}${me ? ' on' : ''}" data-id="${t.id}" aria-pressed="${me}" aria-disabled="${no}"><span class="bub"></span><span class="t"><b>${esc(t.n)}</b>${t.r ? `<em>${RAR[t.r]}</em>` : ''}${t.id === save.keep ? '<em>上辈子带来的</em>' : ''}<span class="d">${esc(t.d)}</span></span><span class="c${t.c < 0 ? ' free' : ''}">${t.c < 0 ? '+' + -t.c : t.c ? '−' + t.c : '0'}</span></button></li>`; }).join('');
        $('#re').textContent = `重抽 ${left}`; $('#re').disabled = !left;
        $('#ok').textContent = on.size ? `带着 ${on.size} 个天赋继续` : '裸考，继续';
      };
      $('#l').onclick = (e) => { const b = e.target.closest('.tal'); if (!b || b.getAttribute('aria-disabled') === 'true') return; const id = b.dataset.id; on.has(id) ? on.delete(id) : on.add(id); paint(); const n = $(`[data-id="${id}"]`); n && n.focus({ preventScroll: true }); };
      $('#re').onclick = () => { left--; on.clear(); list = H.drawTalents(r, save.keep); paint(); $('.scroll').scrollTop = 0; };
      $('#ok').onclick = () => points([...on], pts());
      paint();
    });
  }

  /* ── 涂点数 ── */
  function points(tal, total) {
    const v = Object.fromEntries(AK.map((k) => [k, 0]));
    const bonus = (k) => tal.reduce((n, id) => n + ((H.talents.find((t) => t.id === id).fx || {})[k] || 0), 0);
    const used = () => AK.reduce((n, k) => n + v[k], 0);
    const hair = { m: Math.floor(Math.random() * H.HAIRS), f: Math.floor(Math.random() * H.HAIRS) };
    show(`<div class="head"><div style="flex:1"><h2>涂点数</h2><p>每项最多 10，涂几格就是几点</p></div><div class="pts"><b></b>剩余</div></div>
      <div class="scroll"><div class="sex" role="group" aria-label="你是">${['m', 'f'].map((x) => `<button data-x="${x}">${H.avatar({ sex: x, hair: hair[x] }, 'smile')}<span class="bub"></span>${x === 'm' ? '男生' : '女生'}</button>`).join('')}</div>${AK.map((k) => `<div class="attr" data-k="${k}"><div class="l"><b>${H.ATTRS[k]}</b><span>${ABOUT[k]}</span>${bonus(k) ? `<u>天赋 ${bonus(k) > 0 ? '+' : '−'}${Math.abs(bonus(k))}</u>` : ''}<i></i></div><div class="b" role="group" aria-label="${H.ATTRS[k]}">${Array.from({ length: 10 }, (_, i) => `<button data-i="${i + 1}" aria-label="${H.ATTRS[k]} ${i + 1}"><span class="bub"><i>${i + 1}</i></span></button>`).join('')}</div></div>`).join('')}</div>
      <div class="foot"><button class="alt" id="rnd">随机涂</button><button class="go" id="ok">开学</button></div>`, () => {
      const paint = () => {
        $$('.sex button').forEach((b) => { const y = b.dataset.x === save.sex; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); });
        const rest = total - used();
        $('.pts b').textContent = rest;
        $$('.attr').forEach((d) => { const k = d.dataset.k; $('.l i', d).textContent = v[k]; $$('.b button', d).forEach((b) => { const f = +b.dataset.i <= v[k]; $('.bub', b).classList.toggle('on', f); b.setAttribute('aria-pressed', f); }); });
        $('#ok').textContent = rest ? `开学（${rest} 点没涂）` : '开学';
      };
      $('.sex').onclick = (e) => { const b = e.target.closest('button'); if (b) { save.sex = b.dataset.x; store(); paint(); } };
      $('.scroll').onclick = (e) => { const b = e.target.closest('.b button'); if (!b) return; const k = b.closest('.attr').dataset.k, i = +b.dataset.i; v[k] = i === v[k] ? i - 1 : Math.min(i, v[k] + total - used()); paint(); };
      $('#rnd').onclick = () => { AK.forEach((k) => (v[k] = 0)); let n = Math.min(total, 50); while (n) { const k = AK[Math.floor(Math.random() * 5)]; if (v[k] < 10) { v[k]++; n--; } } paint(); };
      $('#ok').onclick = () => play({ talents: tal, attrs: v, look: { sex: save.sex, hair: hair[save.sex], glasses: Math.random() < 0.35 ? 1 : 0 } });
      paint();
    });
  }

  function personas() {
    const tn = (p) => p.talents.map((t) => H.talents.find((q) => q.id === t).n).join('、');
    show(`<div class="head"><div style="flex:1"><h2>选个人设</h2><p>点男生或女生，直接开学</p></div><button class="link" id="x">返回</button></div>
      <div class="scroll"><ul class="who">${H.personas.map((p, i) => `<li><div class="pair">${['m', 'f'].map((x) => `<button data-i="${i}" data-x="${x}" aria-label="${p.n}，${x === 'm' ? '男生' : '女生'}">${H.avatar(Object.assign({}, p.look, { sex: x }))}<span>${x === 'm' ? '男生' : '女生'}</span></button>`).join('')}</div><b>${p.n}</b><p>${p.d}</p><p class="tg">${tn(p)}</p></li>`).join('')}</ul></div>`, () => {
      $('#x').onclick = home;
      $('.who').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const p = H.personas[b.dataset.i]; save.sex = b.dataset.x; store(); play({ talents: p.talents, attrs: p.attrs, look: Object.assign({}, p.look, { sex: save.sex }), name: p.n }); };
    });
  }

  /* ── 三年 ── */
  const RES = { in: '录取', no: '拒', wl: 'Waitlist', df: 'Deferred', wd: '撤回' };
  const offerHTML = (o) => `<div class="of ${o.res}"><b>${esc(o.name)}</b><small>${o.round}${o.wl ? ' 候补转正' : ''}</small><span class="s">${RES[o.res]}</span></div>`;
  const fxHTML = (fx) => { const a = Object.entries(fx || {}); return a.length ? `<span class="fx">${a.map(([k, d]) => `<span${d < 0 ? ' class="n"' : ''}>${H.NAMES[k]}${d > 0 ? '+' : '−'}${Math.abs(d)}</span>`).join('')}</span>` : ''; };
  const chip = (r, ap) => `<li class="${ap ? (r.v >= 4 ? 'hi' : r.v < 3 ? 'lo' : '') : r.v === 'P' ? 'pf' : r.v >= 93 ? 'hi' : r.v === 'F' || r.v < 73 ? 'lo' : ''}">${esc(r.n)}<b>${r.v}</b></li>`;
  const lvl = (c) => (c.lv === 'ap' ? '' : `<em>${H.LV[c.lv]}</em>`) + (c.pf ? '<em>P/F</em>' : '') + (c.only ? `<em class="only">${c.only}</em>` : '');
  const cardHTML = (e) => e.card === 'plan'
    ? `<div class="card"><h4>${e.title}</h4><ul class="plan">${e.rows.map((c) => `<li><b>${esc(c.n)}</b>${lvl(c)}<span>${esc(c.d)}</span></li>`).join('')}</ul><p>还有：${e.rest.map(esc).join('、')}</p>${e.pf.length ? `<p>只看 Pass / Fail：${e.pf.map(esc).join('、')}</p>` : ''}</div>`
    : `<div class="card"><h4>${e.title}</h4><ul class="chips">${e.rows.map((r) => chip(r, e.card === 'ap')).join('')}</ul></div>`;
  const entryHTML = (e) => e.offer ? offerHTML(e.offer) : e.card ? cardHTML(e) : `<div class="e r${e.r || 0}${e.alert ? ' alert' : ''}">${e.lead ? `<p class="ld">${esc(e.lead)}</p><p class="pk"><span class="bub on"></span>${esc(e.pick)}</p>` : ''}${e.talent ? `<span class="via">天赋【${esc(e.talent)}】发动：</span>` : ''}<span class="x">${esc(e.txt)}</span>${e.r >= 3 ? ' <span class="star">★ 罕见</span>' : ''}${fxHTML(e.fx)}</div>`;
  const mood = (g) => g.mood >= 10 ? 'grin' : g.liver <= 1 ? 'tired' : g.mood >= 7 ? 'smile' : g.mood >= 3 ? 'blank' : g.mood >= 1 ? 'sad' : 'cry';

  const SPEEDS = [1, 2, 4];
  function play(setup) {
    const g = new H.Game({ talents: setup.talents, attrs: setup.attrs, seed: setup.seed || (Date.now() ^ (Math.random() * 1e9)) >>> 0, runs: save.runs + 1, four: setup.four, recent: save.recent, sex: setup.look.sex });
    let auto = true, timer = 0, last = {};
    show(`<h2 hidden>${g.four ? '四' : '三'}年</h2><div class="hud"><div id="face"></div><div><div class="top"><div class="g">GPA<b data-v="gpa"></b></div><div>SAT<b data-v="sat"></b></div><div>活动<b data-v="act"></b></div><div>宿舍分<b data-v="dorm"></b></div></div>
      <div class="five">${AK.map((k) => `<div data-a="${k}">${H.ATTRS[k]}<b data-v="${k}"></b><s><i></i></s></div>`).join('')}</div></div></div>
      <div class="body"><div class="marks" aria-hidden="true">${Array.from({ length: g.length }, (_, i) => `<i${i % 12 === 0 ? ' class="y"' : ''}></i>`).join('')}</div><div class="scroll log" aria-live="polite"></div></div>
      <div class="foot"><button class="alt" id="speed"></button><button class="go" id="next"></button></div>`, () => {
      const log = $('.log'), next = $('#next'), speed = $('#speed');
      const hud = () => {
        const val = { gpa: g.gpa.toFixed(1), sat: g.sat || '—', act: g.act, dorm: g.f.commuter ? '走读' : g.dorm };
        AK.forEach((k) => (val[k] = g[k]));
        for (const k in val) { const b = $(`[data-v="${k}"]`), was = last[k], now = +val[k]; b.textContent = val[k]; b.classList.remove('up', 'dn'); if (was !== undefined && now !== was && !isNaN(now) && !isNaN(was)) { void b.offsetWidth; b.classList.add(now > was ? 'up' : 'dn'); } last[k] = now; }
        AK.forEach((k) => { const d = $(`[data-a="${k}"]`); $('s i', d).style.width = Math.min(100, g[k] * 10) + '%'; d.classList.toggle('low', g[k] <= 2); });
        $('#face').innerHTML = H.avatar(Object.assign({}, setup.look, { prop: 'none', cap: g.m >= H.LAST && !g.f.ending }), mood(g));
        $$('.marks i').forEach((d, i) => d.classList.toggle('d', i <= g.t));
      };
      const label = () => {
        next.disabled = !!g.pending;
        next.textContent = g.pending ? '先选一个' : g.over ? '领成绩单' : auto ? '暂停' : '继续';
        speed.textContent = `${save.speed} 倍速`; speed.hidden = g.over;
      };
      const down = () => log.scrollTo({ top: log.scrollHeight, behavior: calm || save.speed > 1 ? 'auto' : 'smooth' });
      /* n 是这一步的字数：字多停久一点，什么都没发生就马上翻过去 */
      const after = (n) => {
        hud(); label(); if (n) down(); clearTimeout(timer);
        if (auto && !g.pending && !g.over) timer = setTimeout(step, (n ? 450 + Math.min(n, 150) * 20 : 90) / save.speed);
      };
      const step = () => {
        clearTimeout(timer);
        if (g.pending || g.over) return;
        const o = g.next(), box = document.createElement('div');
        if (!o.entries.length && !o.choice) return after(0);
        box.className = 'mon' + (o.m % 12 === 0 ? ' first' : '');
        box.innerHTML = `<time data-y="Y${o.year}">${o.month} 月</time><div class="c">${o.entries.map(entryHTML).join('')}</div>`;
        log.append(box);
        if (o.choice) {
          const q = document.createElement('div'); q.className = 'q';
          q.innerHTML = `<div class="p"><p>${esc(o.choice.txt)}</p>${H.icon(o.choice.art)}</div>` + o.choice.opts.map((p, i) => `<button data-i="${i}"><span class="bub"><i>${'ABCDE'[i]}</i></span><span class="o">${esc(p.t)}</span>${p.k ? `<span class="k">考验${H.ATTRS[p.k] || H.NAMES[p.k]}${g.has('memory') ? ` ${Math.round(p.odds * 100)}%` : ''}</span>` : p.odds !== null && g.has('memory') ? `<span class="k">${Math.round(p.odds * 100)}%</span>` : ''}${p.sub ? `<small>${p.sub.split('、').map((n) => `<span>${esc(n)}</span>`).join('')}</small>` : ''}</button>`).join('');
          $('.c', box).append(q);
          q.onclick = (e) => { const b = e.target.closest('button'); if (b && g.pending) { e.stopPropagation(); pick(q, +b.dataset.i); } };
        }
        after(box.textContent.length);
      };
      const pick = (q, i) => {
        $$('button', q).forEach((b, j) => { b.classList.toggle('on', j === i); b.disabled = true; });
        q.classList.add('done');
        const h = g.choose(i).entries; q.insertAdjacentHTML('afterend', h.map(entryHTML).join(''));
        after(120); next.focus({ preventScroll: true });
      };
      const pause = (on) => { if (g.over || g.pending) return; auto = !on; label(); if (auto) step(); else clearTimeout(timer); };
      next.onclick = () => (g.over ? wipe(() => ending(g, setup)) : pause(auto));
      speed.onclick = () => { save.speed = SPEEDS[(SPEEDS.indexOf(save.speed) + 1) % 3]; store(); label(); if (auto && !g.pending && !g.over) { clearTimeout(timer); timer = setTimeout(step, 300 / save.speed); } };
      log.onclick = () => { if (!String(getSelection())) step(); };          // 点一下马上到下个月
      log.addEventListener('wheel', (e) => { if (e.deltaY < 0 && auto) pause(true); }, { passive: true }); // 往回翻就暂停
      let y0 = 0;
      log.addEventListener('touchstart', (e) => { y0 = e.touches[0].clientY; }, { passive: true });
      log.addEventListener('touchmove', (e) => { if (e.touches[0].clientY - y0 > 24 && auto) pause(true); }, { passive: true });
      const keys = (e) => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const n = 'abcde'.indexOf(e.key.toLowerCase()), i = n >= 0 ? n : '12345'.indexOf(e.key);
        if (g.pending && i >= 0 && e.key.length === 1) { const q = $$('.q').pop(); if (i < $$('button', q).length) pick(q, i); }
        else if (e.key === ' ' && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); pause(auto); }
      };
      addEventListener('keydown', keys);
      stop = () => { removeEventListener('keydown', keys); clearTimeout(timer); };
      step();
    });
  }

  /* ── 成绩单 ── */
  function ending(g, setup) {
    const f = g.finish(), fresh = f.all.filter((e) => !save.ends[e.id]);
    save.runs++; f.all.forEach((e) => (save.ends[e.id] = (save.ends[e.id] || 0) + 1)); save.keep = null; save.recent = [...save.recent, g.used].slice(-3); store();
    const face = f.main.id === 'transfer' ? 'blank' : g.mood >= 7 ? 'grin' : g.mood >= 3 ? 'smile' : 'tired';
    const look = Object.assign({}, setup.look, { prop: 'none', cap: f.main.id !== 'transfer' });
    const order = { in: 0, wl: 1, df: 2, no: 3, wd: 4 }, offs = [...g.offers].sort((a, b) => order[a.res] - order[b.res] || b.tier - a.tier);
    show(`<div class="scroll end"><div class="top"><div><p class="what">第 ${save.runs} 次重开的结局</p><h2>${esc(f.main.n)}</h2></div>${H.avatar(look, face)}</div>
      <p class="desc">${esc(f.main.d)}</p>
      <table class="rub"><tr>${f.rubric.map((r) => `<th scope="col">${r[0]}</th>`).join('')}<th scope="col">总评</th></tr><tr>${f.rubric.map((r) => `<td>${r[1]}</td>`).join('')}<td class="all">${f.total}</td></tr></table>
      ${offs.length ? `<h3>${f.best ? `最后去了 ${esc(f.best.name)}` : '申请结果'}</h3><div class="offs">${offs.map(offerHTML).join('')}</div>` : ''}
      ${f.also.length ? `<h3>同时达成</h3><ul class="also">${f.also.map((e) => `<li><b>${esc(e.n)}</b>${esc(e.d)}</li>`).join('')}</ul>` : ''}
      <h3>你的成绩单</h3><div class="yrs">${Object.keys(g.courses).filter((y) => g.courses[y][0].g).map((y) => `<details><summary>Y${y}<span>${g.courses[y].filter((c) => c.ap).length ? `AP ${g.courses[y].filter((c) => c.ap).map((c) => c.ap).sort((a, b) => b - a).join('、')} 分` : `${g.courses[y].length} 门课`}</span></summary><ul class="plan">${g.courses[y].map((c) => { const k = H.courses[c.id]; return `<li><b>${esc(k.n)}</b>${lvl(k)}<i>${c.pf || c.g}</i><span>${esc(k.d)}</span></li>`; }).join('')}</ul></details>`).join('')}</div>
      <h3>毕业时的你</h3><div class="nums"><div>GPA<b>${g.gpa.toFixed(1)}</b></div><div>Weighted<b>${g.weighted ? g.weighted.toFixed(2) : '—'}</b></div><div>SAT<b>${g.sat || '—'}</b></div><div>TOEFL<b>${g.toefl || '—'}</b></div><div>活动<b>${g.act}</b></div><div>宿舍分<b>${g.f.commuter ? '走读' : g.dorm}</b></div></div>
      ${g.talents.length ? `<h3>带一个天赋去下辈子</h3><div class="keep">${g.talents.map((t) => `<button data-id="${t.id}" aria-pressed="false"><span class="bub"></span>${esc(t.n)}</button>`).join('')}</div>` : ''}
      ${fresh.length ? `<h3>图鉴新增 ${fresh.length} 个</h3><p>${fresh.map((e) => esc(e.n)).join('、')}</p>` : ''}
      <h3>还可以玩</h3><nav class="games" aria-label="另外两个游戏"><a href="https://hbti.hfi.one/">HBTI 人格测试</a><a href="https://neigui.hfi.one/">Group Project 有内鬼</a></nav><button class="link" id="home" style="margin-top:14px">回首页</button></div>
      <div class="foot"><button class="alt" id="pic">存图分享</button><button class="go" id="again">再重开一次</button></div>`, () => {
      const kp = $('.keep');
      if (kp) kp.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; save.keep = save.keep === b.dataset.id ? null : b.dataset.id; store(); $$('button', kp).forEach((x) => { const y = x.dataset.id === save.keep; x.classList.toggle('on', y); x.setAttribute('aria-pressed', y); }); };
      $('#again').onclick = () => wipe(talents); $('#home').onclick = home;
      $('#pic').onclick = () => picture(g, f, look, face, offs);
    });
  }

  function book() {
    show(`<div class="head"><div style="flex:1"><h2>结局图鉴</h2><p>已解锁 ${Object.keys(save.ends).length}/${H.endings.length}</p></div><button class="link" id="x">返回</button></div><div class="scroll"><ul class="book">${H.endings.map((e) => save.ends[e.id] ? `<li><b>${esc(e.n)}</b><p>${esc(e.d.replace('{n}', '几'))}</p></li>` : `<li class="no"><b>？？？</b><p>${['常见', '稀有', '史诗', '传说'][e.r]}结局，还没遇到</p></li>`).join('')}</ul></div>`, () => { $('#x').onclick = home; });
  }

  /* ── 分享图 ── */
  function picture(g, f, look, face, offs) {
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1080; c.height = 1440;
    const song = '"Songti SC","STSong","Noto Serif SC","SimSun",serif', hei = '"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif';
    const T = (t, X, Y, font, col = '#2a2c33', al = 'left') => { x.font = font; x.fillStyle = col; x.textAlign = al; x.fillText(t, X, Y); };
    const wrap = (t, X, Y, w, lh, font, col) => { x.font = font; let l = ''; for (const ch of t) { if (x.measureText(l + ch).width > (Y > 1175 ? Math.min(w, 840 - X) : w) && !'，。！？：”、'.includes(ch)) { T(l, X, Y, font, col); Y += lh; l = ''; } l += ch; } T(l, X, Y, font, col); return Y + lh; };
    x.fillStyle = '#fdfdfb'; x.fillRect(0, 0, 1080, 1440);
    for (let i = 0; i < g.length; i++) { x.fillStyle = i <= g.t ? '#2a2c33' : '#f3b9c5'; x.fillRect(28, 60 + i * (1330 / g.length), i % 12 ? 26 : 38, 12); }
    T(`HFI重开模拟器`, 100, 108, `600 34px ${hei}`, '#b92f4e'); T(`第 ${save.runs} 次重开`, 1020, 108, `400 30px ${hei}`, '#62656f', 'right');
    x.fillStyle = '#e8506f'; x.fillRect(100, 136, 920, 4);
    const img = new Image();
    img.onload = () => {
      x.drawImage(img, 720, 170, 300, 315);
      let size = 104; x.font = `900 ${size}px ${song}`; const n = f.main.n, two = n.length > 6; const parts = two ? [n.slice(0, Math.ceil(n.length / 2)), n.slice(Math.ceil(n.length / 2))] : [n];
      while (Math.max(...parts.map((p) => x.measureText(p).width)) > 600) { size -= 4; x.font = `900 ${size}px ${song}`; }
      parts.forEach((p, i) => T(p, 100, (two ? 300 : 370) + i * (size + 14), `900 ${size}px ${song}`));
      let y = wrap(f.main.d, 100, 570, 920, 58, `400 38px ${hei}`, '#2a2c33') + 14;
      const cells = [...f.rubric, ['总评', f.total]], w = 184;
      cells.forEach((r, i) => { const X = 100 + i * w; x.fillStyle = i === 4 ? '#ffe678' : '#fdeef1'; x.fillRect(X, y, w, 170); x.strokeStyle = '#f3b9c5'; x.lineWidth = 3; x.strokeRect(X, y, w, 170); T(r[0], X + w / 2, y + 48, `600 30px ${hei}`, '#2a2c33', 'center'); T(r[1], X + w / 2, y + 130, `900 68px ${song}`, '#2a2c33', 'center'); });
      y += 240;
      const st = [['GPA', g.gpa.toFixed(1)], ['SAT', g.sat || '—'], ['TOEFL', g.toefl || '—'], ['活动', g.act], ['AP 5 分', g.aps.filter((c) => c.ap === 5).length + ' 门']];
      st.forEach((r, i) => { T(r[0], 100 + i * 188, y, `400 28px ${hei}`, '#62656f'); T(String(r[1]), 100 + i * 188, y + 54, `700 50px ${hei}`); });
      y += 130;
      const inn = offs.filter((o) => o.res === 'in').slice(0, 5).map((o) => o.name);
      if (offs.length) { T(inn.length ? '录取' : '申请', 100, y, `600 30px ${hei}`, '#2456a8'); y = wrap(inn.length ? inn.join('、') : `${offs.length} 所，全聚德`, 200, y, 820, 48, `600 34px ${hei}`, '#2a2c33') + 18; }
      if (f.also.length && y < 1290) { T('还有', 100, y, `600 30px ${hei}`, '#b92f4e'); wrap(f.also.map((e) => e.n).join('、'), 200, y, 820, 46, `400 32px ${hei}`, '#2a2c33'); }
      { const [N, hex] = QR, bits = [...hex].map((h) => parseInt(h, 16).toString(2).padStart(4, '0')).join(''), u = Math.floor(160 / N), S = N * u; x.fillStyle = '#2a2c33'; for (let i = 0; i < N * N; i++) if (bits[i] === '1') x.fillRect(1020 - S + (i % N) * u, 1355 - S + (i / N | 0) * u, u, u); }
      T('restart.hfi.one', 1020, 1395, `600 24px ${hei}`, '#2a2c33', 'right'); T('非官方', 100, 1395, `400 24px ${hei}`, '#62656f');
      const url = c.toDataURL('image/png'), d = document.createElement('div'); d.className = 'pic'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', '分享图');
      d.innerHTML = `<img src="${url}" alt="成绩单：${esc(f.main.n)}"><p>手机长按图片保存</p><div><a class="go" href="${url}" download="HFI重开-${esc(f.main.n)}.png">下载图片</a><button class="alt">关闭</button></div>`;
      const shut = () => { d.remove(); removeEventListener('keydown', k); const b = $('#pic'); b && b.focus(); }, k = (e) => e.key === 'Escape' && shut();
      addEventListener('keydown', k); d.querySelector('button').onclick = shut; d.onclick = (e) => e.target === d && shut(); over.append(d); d.querySelector('button').focus();
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(H.avatar(look, face).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="504" '));
  }

  window.__play = play; // 测试用
  home();
})();
