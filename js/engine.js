/* 游戏规则（不碰页面，方便测试）。内容在 data/ 里。 */
(function (G) {
  const H = (G.HFI = G.HFI || {});
  H.ATTRS = { brain: '脑子', liver: '肝', mood: '心态', soc: '人缘', cash: '钱包' };
  H.NAMES = Object.assign({ gpa: 'GPA', sat: 'SAT', act: '活动', dorm: '宿舍分', essay: '文书' }, H.ATTRS);
  H.POINTS = 30;
  H.LAST = 34; // 毕业那个月
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  H.clamp = clamp;

  H.rng = function (seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  H.pick = (list, r) => list[Math.floor(r() * list.length)];
  H.weighted = function (list, w, r) {
    let sum = list.reduce((n, x) => n + w(x), 0) * r();
    for (const x of list) if ((sum -= w(x)) < 0) return x;
    return list[list.length - 1];
  };

  /* 十连抽：稀有度概率 普通/稀有/史诗/传说 */
  H.drawTalents = function (r, keepId) {
    const out = [];
    const keep = keepId && H.talents.find((t) => t.id === keepId);
    if (keep) out.push(keep);
    while (out.length < 10) {
      const x = r();
      const rar = x < 0.06 ? 3 : x < 0.28 ? 2 : x < 0.65 ? 1 : 0;
      const pool = H.talents.filter((t) => t.r === rar && !t.hidden && !out.includes(t));
      if (pool.length) out.push(H.pick(pool, r));
    }
    return out;
  };

  H.points = (g) => { const c = [[93, 4], [90, 3.7], [87, 3.3], [83, 3], [80, 2.7], [77, 2.3], [73, 2], [70, 1.7], [67, 1.3], [63, 1], [60, 0.7]].find((x) => g >= x[0]); return c ? c[1] : 0; };
  H.fill = (t, four) => t.replace(/\{n\}/g, four ? '四' : '三');
  H.when = (m) => ({ year: 10 + Math.floor(m / 12), month: ((((7 + m) % 12) + 12) % 12) + 1 });

  class Game {
    constructor({ talents = [], attrs, seed = 1, runs = 1, persona = null, four, recent = [], sex = 'f' }) {
      this.r = H.rng(seed);
      this.talents = talents.map((id) => H.talents.find((t) => t.id === id));
      this.persona = persona;
      this.runs = runs;
      this.sex = sex;   // m 男生，f 女生
      this.four = four === undefined ? this.r() < 0.5 : !!four;   // 四年制从 Y9 开始
      this.first = this.four ? -12 : 0;
      this.m = this.first - 1;
      this.recent = new Map();         // 前几次重开见过的，越近越不容易再出现
      recent.forEach((l, i) => l.forEach((id) => this.recent.set(id, i === recent.length - 1 ? 0.04 : 0.25)));
      this.used = [];
      this.asks = 0; this.lastAsk = -4;
      this.f = {};      // 剧情标记
      this.n = {};      // 计数器：卤肉饭、奶茶、社团……
      this.seen = new Set();
      this.courses = {};   // 每个年级上了什么课、多少分
      this.offers = [];
      this.over = false;
      this.pending = null;
      this.gpa = 0; this.sat = 0; this.act = 0; this.dorm = 12; this.essay = 0; this.luck = 0;
      this.minDorm = 12;
      Object.keys(H.ATTRS).forEach((k) => (this[k] = attrs[k] || 0));
      this.talents.forEach((t) => t.fx && this.apply(t.fx, true));
      Object.keys(H.ATTRS).forEach((k) => (this[k] = Math.max(1, this[k])));
      if (this.four && this.brain + this.r() * 6 >= 9.5) this.f.honor = 1;   // 四年制里走荣誉课程的，Y10 就能上 AP
      if (this.has('commute')) this.f.commuter = 1;
      if (this.has('coin')) this.apply(this.chance(0.5) ? { luck: 3, mood: 2 } : { luck: -2, mood: -1 }, true);
      this.gpa = clamp(this.gpaTarget() + (this.r() * 4 - 2) + this.gpa, 60, 99);
      this.start = Object.fromEntries(Object.keys(H.ATTRS).map((k) => [k, this[k]]));
    }
    has(id) { return this.talents.some((t) => t.id === id); }
    get t() { return this.m - this.first; }          // 入学第几个月
    get length() { return H.LAST - this.first + 1; }
    since(k) { return this.f[k] ? this.m + 100 - this.f[k] + 1 : -1; }
    get year() { return H.when(this.m).year; }
    get month() { return H.when(this.m).month; }
    chance(p) { return this.r() < p; }
    pick(list) { return H.pick(list, this.r); }
    count(k, d = 1) { return (this.n[k] = (this.n[k] || 0) + d); }
    /* 目标分布：大约 10% 的人 93 以上（全 A），20% 的人 90 以上，多数人 80 以上 */
    gpaTarget() { return 58.7 + Math.min(this.brain, 13) * 2.35 + Math.min(this.liver, 11) * 1.2 + Math.min(this.mood, 10) * 0.55; }

    apply(fx, quiet) {
      const shown = {};
      for (let [k, v] of Object.entries(fx || {})) {
        if (!(k in H.NAMES)) { if (k === 'luck') this.luck += v; else this.count(k, v); continue; }
        if (!quiet) for (const t of this.talents) if (t.mod) v = t.mod(k, v, this);
        if (k === 'sat' && !this.sat && !quiet) continue;
        if (k === 'dorm' && this.f.commuter) continue;
        if (!v) continue;
        const before = this[k];
        let after = before + v;
        if (k === 'gpa' && !quiet) after = clamp(after, 45, 100);
        if (k === 'sat' && !quiet) after = clamp(after, 800, 1600);
        if (k === 'dorm') after = clamp(after, 0, 12);
        // 属性越高越难再涨
        if (k in H.ATTRS && !quiet && v > 0) for (let i = 0, at = before; i < v; i++) { if (at >= 10 ? this.chance(0.7) : at >= 7 ? this.chance(0.35) : false) after--; else at++; }
        if (k in H.ATTRS) after = clamp(after, quiet ? -9 : 0, 15);
        if (k === 'act' || k === 'essay') after = Math.max(0, after);
        this[k] = k === 'gpa' ? Math.round(after * 10) / 10 : after;
        const d = Math.round((this[k] - before) * 10) / 10;
        if (d) shown[k] = d;
      }
      this.minDorm = Math.min(this.minDorm, this.dorm);
      return shown;
    }

    text(t) {
      t = H.fill(typeof t === 'function' ? t(this) : t, this.four);
      return this.f.commuter ? t.replace(/全宿舍|整个宿舍/g, '全班').replace(/隔壁宿舍/g, '隔壁班').replace(/宿舍里有人/g, '班里有人').replace(/宿舍有人/g, '教室里有人').replace(/室友/g, '同桌') : t;   // 走读生没有室友
    }
    weight(x) { return (typeof x.w === 'function' ? x.w(this) : x.w || 1) * (x.chain ? 1 : this.recent.get(x.id) || 1); }

    /* ── 课程 ── */
    takes(c) { return [].concat(c).some((id) => (this.courses[this.year] || []).some((x) => x.id === id)); }
    done(id) { return Object.values(this.courses).some((l) => l.some((x) => x.id === id)); }
    get aps() { return Object.values(this.courses).flat().filter((x) => x.ap); }
    enrol({ y, main, rest, show = main }) {
      this.courses[y] = main.concat(rest).map((id) => ({ id, g: 0, ap: 0 }));
      return { card: 'plan', title: `Y${y} 课表`, rows: show.map((id) => H.courses[id]), rest: main.filter((id) => !show.includes(id)).concat(rest).filter((id) => !H.courses[id].pf).map((id) => H.courses[id].n), pf: rest.filter((id) => H.courses[id].pf).map((id) => H.courses[id].n) };
    }
    /* 学年末：算分的课出百分制成绩，平均下来就是现在的 GPA；P/F 的课只有过或者不过 */
    mark(y) {
      const l = this.courses[y];
      if (!l) return null;
      const scored = l.filter((x) => !H.courses[x.id].pf);
      const off = scored.map((x) => (Math.min(this[H.courses[x.id].k], 11) - 6) * 0.45 + (H.courses[x.id].lv === 'ex' ? 1.5 : 0) + (this.r() - 0.5) * 9);
      const mid = off.reduce((n, v) => n + v, 0) / off.length;
      scored.forEach((x, i) => { x.g = Math.round(clamp(this.gpa + off[i] - mid, 50, 100)); });
      const camel = this.f.camel && scored.find((x) => x.id === 'preap');   // 骆驼的 20 分 extra credit，可以超过 100
      if (camel) camel.g += 20;
      l.forEach((x) => { if (H.courses[x.id].pf) x.pf = this.chance(this.liver <= 2 ? 0.05 : 0.004) ? 'F' : 'P'; });
      return { card: 'marks', title: `Y${y} 成绩单`, rows: l.map((x) => ({ n: H.courses[x.id].n + (x === camel ? '（骆驼 +20）' : ''), v: x.pf || x.g })) };
    }
    /* 成绩单上的加权 GPA：百分制换 4.0，AP、Honors、Advanced、Accelerated 加 1.0，P/F 不算 */
    get weighted() {
      const l = Object.values(this.courses).flat().filter((x) => x.g);
      if (!l.length) return 0;
      return l.reduce((n, x) => { const p = H.points(x.g); return n + p + (p && H.courses[x.id].lv !== 'ex' ? 1 : 0); }, 0) / l.length;
    }
    apOut(y) {
      const l = (this.courses[y] || []).filter((x) => H.courses[x.id].lv === 'ap');
      if (!l.length) return null;
      l.forEach((x) => { const v = (x.g - 70) / 9 + this.luck * 0.1 + (this.r() - 0.5) * 2.2; x.ap = v > 1.55 ? 5 : v > 0.65 ? 4 : v > -0.1 ? 3 : v > -0.6 ? 2 : 1; });
      return { card: 'ap', title: 'AP 出分', rows: l.map((x) => ({ n: H.courses[x.id].n.replace('AP ', ''), v: x.ap })) };
    }

    /* 把一个结果落到身上，返回一条日志 */
    land(o, extra) {
      const txt = this.text(o.txt);
      const fx = typeof o.fx === 'function' ? o.fx(this) : o.fx;
      const shown = this.apply(fx);
      [].concat(o.set || []).forEach((k) => (this.f[k] = this.f[k] || this.m + 100));
      if (o.run) o.run(this);
      return Object.assign({ txt, fx: shown, r: o.r || 0 }, extra);
    }

    odds(opt) {
      if (opt.p) return clamp(opt.p(this), 0.03, 0.97);
      return clamp(0.5 + (this[opt.k] - opt.dc) * 0.11 + this.luck * 0.02, 0.06, 0.95);
    }

    fits(e) {
      if (this.seen.has(e.id)) return false;
      if (e.at !== undefined && ![].concat(e.at).includes(this.m)) return false;
      if (e.y && !e.y.includes(this.year)) return false;
      if (e.c && !this.takes(e.c)) return false;
      if (e.mon && !e.mon.includes(this.month)) return false;
      return !e.if || !!e.if(this);
    }

    /* 过一个月 */
    next() {
      if (this.over || this.pending) return null;
      this.m++;
      const out = { m: this.m, year: this.year, month: this.month, entries: [], choice: null };
      for (const t of this.talents) for (const [i, g] of (t.trig || []).entries()) {
        const key = 'T' + t.id + i;
        if (!g.rep && this.seen.has(key)) continue;
        if (!g.if(this) || !this.chance(g.p || 1)) continue;
        this.seen.add(key);
        out.entries.push(this.land(g, { talent: t.n }));
      }
      let plan = null;
      if ([-12, 0, 24].includes(this.m)) {
        if (this.m < 24) plan = (this.enrol(Object.assign({ y: this.year }, H.fixedPlan(this, this.year))));
        else out.entries.push(this.enrol(H.weighted(H.planOpts(this, 12), (o) => 0.15 + o.near * o.near, this.r).plan));
      }
      if (this.month === 7) { const o = this.apOut(this.year); if (o) out.entries.push(o); }
      const fit = H.events.filter((e) => this.fits(e));
      const fixed = fit.filter((e) => e.at !== undefined);
      let e;
      // 有些月份什么都没发生，直接翻过去
      if (!fixed.length && !out.entries.length && !this.quiet && this.chance(0.3)) { this.quiet = true; this.endMonth(out); return out; }
      this.quiet = false;
      if (fixed.length) e = H.weighted(fixed, (x) => this.weight(x), this.r);
      else {
        const wantChoice = this.chance(this.lastChoice ? 0.12 : 0.3);
        const chain = fit.filter((x) => x.chain);   // 连续剧情优先播下一集
        const pool = fit.filter((x) => !!x.opts === wantChoice);
        const use = chain.length && this.chance(0.75) ? chain : pool.length ? pool : fit;
        e = H.weighted(use, (x) => this.weight(x), this.r);
      }
      this.lastChoice = !!(e && e.opts);
      if (e) {
        if (!e.rep || e.opts) this.seen.add(e.id);
        this.used.push(e.id);
        if (e.pre) out.entries.push(...(e.pre(this) || []));
        if (e.opts) {
          const opts = this.options(e);
          const lead = this.text(e.txt);
          if (e.run) e.run(this);
          const ask = e.ask === 'always' || (this.asks < (this.four ? 2 : 1) && this.t >= 1 && this.t - this.lastAsk >= 9 && this.chance(0.3));
          if (ask) {
            if (e.ask !== 'always') { this.asks++; this.lastAsk = this.t; }
            this.pending = { opts };
            out.choice = { txt: lead, art: e.art, opts: opts.map((o) => ({ t: this.text(o.t), sub: o.sub, k: o.k, odds: o.k || o.p ? this.odds(o) : null })) };
            return out;
          }
          const o = this.decide(opts);
          out.entries.push(this.resolve(o, { lead, pick: this.text(o.t), art: e.art }));
          if (o.plan) out.entries.push(this.enrol(o.plan));
        } else out.entries.push(this.land(e, { art: e.art }));
      }
      if (plan) out.entries.push(plan);
      this.endMonth(out);
      return out;
    }

    /* 从一堆选项里抽几个，优先抽最近没见过的 */
    options(e) {
      const all = (typeof e.opts === 'function' ? e.opts(this) : e.opts).filter((o) => (!o.if || o.if(this)) && !this.seen.has('o' + o.t));
      const left = [...all], got = new Set(), n = e.n || 3;
      while (got.size < n && left.length) {
        const o = H.weighted(left, (x) => this.recent.get('o' + x.t) || 1, this.r);
        left.splice(left.indexOf(o), 1); got.add(o);
      }
      if (e.at) got.forEach((o) => this.used.push('o' + o.t));
      return all.filter((o) => got.has(o));
    }

    /* 自动替你选：属性擅长什么，就更可能选什么 */
    decide(opts) {
      const w = (o) => o.aw || (o.k || o.p ? 0.25 + 1.7 * Math.pow(this.odds(o), 1.6) : 0.8);
      if (this.has('memory')) return opts.reduce((a, b) => (w(b) > w(a) ? b : a));
      return H.weighted(opts, w, this.r);
    }

    resolve(o, extra) {
      let res = o;
      this.seen.add('o' + o.t);
      if (o.k || o.p) res = this.chance(this.odds(o)) ? o.ok : o.bad;
      else if (o.out) res = H.weighted(o.out, (x) => (typeof x.w === 'function' ? x.w(this) : x.w || 1), this.r);
      if (o.set && res !== o) [].concat(o.set).forEach((k) => (this.f[k] = this.f[k] || this.m + 100));
      return this.land(res, extra);
    }

    choose(i) {
      const { opts } = this.pending;
      this.pending = null;
      const out = { m: this.m, year: this.year, month: this.month, entries: [this.resolve(opts[i], { result: true })], choice: null };
      if (opts[i].plan) out.entries.push(this.enrol(opts[i].plan));
      this.endMonth(out);
      return out;
    }

    /* 月底结算：GPA 慢慢向实力靠拢，某项见底时出事 */
    endMonth(out) {
      if (this.month === 6) out.entries.push(this.mark(this.year));
      if (this.m >= H.LAST) this.apOut(12);
      if (this.month !== 7) {
        const g = clamp(this.gpa + (this.gpaTarget() - this.gpa) * 0.13 + (this.r() - 0.5) * 1.2, 45, 99.9);
        this.gpa = Math.round(g * 10) / 10;
        // 上学的日常消耗
        const busy = this.year === 11 || (this.year === 12 && this.m < 31) ? 0.13 : 0;
        if (this.chance(0.2 + busy + this.mood * 0.045)) this.mood--;
        if (this.soc > 3 && this.chance(this.soc * 0.045)) this.soc--;
        if (this.liver > 2 && this.chance(0.05 + busy + this.liver * 0.01)) this.liver--;
        else if (this.liver <= 5 && this.chance(0.22)) this.liver++;
        if (this.cash < 8 && this.chance(0.3)) this.cash++;
      }
      if (this.f.ending) { this.over = true; return; }
      if (this.mood <= 0 && !this.over) {
        if (!this.f.meltdown) {
          this.f.meltdown = 1;
          out.entries.push(this.land({ txt: this.pick(['心态见底了。你去找心理老师聊了一下午，又被朋友拖去吃了顿好的。原来说出来真的会好一点。',
            '心态见底了。你在操场坐了很久，朋友找过来，什么也没问，坐下来陪你把天看黑了。', '心态见底了。你给家里打电话，说了句“没事”，声音就变了。周末，他们带着汤来了。']), fx: { mood: 3, soc: 1, gpa: -0.6 } }, { alert: true }));
        } else if (this.m < 22 && !this.f.leaving) {
          // 转学要读完这个学期才走；到了 Y12 就不会再转学了
          this.f.leaving = 1;
          out.entries.push(this.land({ txt: '心态又见底了。你和爸妈认真谈了一晚：读完这个学期，如果还是不开心，就换一所学校。', fx: { mood: 2 } }, { alert: true }));
        } else {
          out.entries.push(this.land({ txt: this.pick(this.m >= 24 ? ['心态又见底了。升学指导把你的截止日期全部重排了一遍，说：“先睡觉，学校不会跑。”', '心态又见底了。爸妈周末开车过来，没提申请，带你吃了顿早茶。', '心态又见底了。你关掉所有申请网页，和朋友在操场坐到熄灯。第二天，它们都还在，但你好一点了。']
            : ['心态又见底了。朋友二话没说，把你拉出去走了一圈又一圈。', '心态又见底了。老师让你先别交作业，回去睡一觉。']), fx: { mood: 3, gpa: -0.6 } }, { alert: true }));
        }
      }
      if (this.f.leaving === 1 && (this.month === 1 || this.month === 6)) {
        if (this.mood >= 4) {
          this.f.leaving = 2;
          out.entries.push(this.land({ txt: '学期结束了。爸妈问你还转学吗。你想了想食堂、朋友和那台打印机，说：“再待待看。”', fx: { mood: 2, soc: 1 }, r: 1 }));
        } else {
          out.entries.push({ txt: '学期结束，你办好了转学手续。朋友们帮你把箱子搬到校门口，谁也没说再见，都说“周末见”。', fx: {}, alert: true });
          this.f.ending = 'transfer'; this.over = true; return;
        }
      }
      if (this.liver <= 0) {
        this.count('sick');
        out.entries.push(this.land({ txt: this.n.sick > 1 ? '肝又报警了。校医看到你，直接说：“老位置。”' : this.pick([
          '肝发出红色警报。你在校医室睡了一整天，醒来发现世界没有因为你少交一份作业而毁灭。', '你站着排队打印时睡着了，被同桌护送到校医室。校医递来一杯热水：“喝完，躺下，别说话。”',
          '你连熬五晚，第六晚身体替你做了决定。你一觉睡到第二天下午，错过两节课，赢回一条命。', '你对着饮水机说了声“谢谢老师”。朋友当场没收了你的电脑，把你押回去睡觉。']), fx: { liver: 3, gpa: -1.2 } }, { alert: true }));
      }
      if (this.dorm <= 6 && this.dorm > 4 && !this.f.commuter && !this.f.suspended) {
        out.entries.push(this.land({ txt: `宿舍分只剩 ${this.dorm} 分，停宿一周。你每天从家里出发，终于理解了走读生的眼神。`, fx: { liver: -1, mood: -1 }, set: 'suspended' }, { alert: true }));
      }
      if (this.dorm <= 4 && !this.f.commuter) {
        out.entries.push(this.land({ txt: '宿舍分掉到 4 分。即时退宿。你拖着行李箱走出去，从今天起是走读生，每天早起一小时。', fx: { liver: -1, mood: -1 }, set: ['commuter', 'evicted'] }, { alert: true }));
      }
      if (this.m >= H.LAST) this.over = true;
    }

    /* 申请实力，大约 0–110 */
    power() {
      return clamp((this.gpa - 73) * 1.6, 0, 38) + clamp(((this.sat || 1200) - 1200) / 400, 0, 1) * 28 +
        Math.min(this.act, 13) * 1.9 + Math.min(this.aps.filter((x) => x.ap >= 4).length, 6) * 0.8 + Math.min(this.essay, 10) * 1.2 + this.luck * 1.5;
    }
    applyTo(tier, bonus = 0) {
      const thr = [0, 15, 42, 59, 75, 89][tier];
      const p = 1 / (1 + Math.exp(-(this.power() + bonus - thr) / 5.5));
      const x = this.r();
      return x < p * 0.96 ? 'in' : x < p * 0.96 + 0.16 ? 'wl' : 'no';
    }
    school(tier, early) {
      const used = new Set(this.offers.map((o) => o.name));
      return this.pick((early ? H.edSchools : H.schools)[tier].filter((n) => !used.has(n)));
    }
    send(tier, round, bonus, name) {
      const o = { name: name || this.school(tier, round !== 'RD'), tier, round, res: this.applyTo(tier, bonus) };
      if (H.uk.includes(o.name)) o.round = 'UCAS'; else if (H.other.includes(o.name)) o.round = '';
      if (o.res === 'wl' && (H.uk.includes(o.name) || H.other.includes(o.name))) o.res = 'no';   // waitlist 是美国大学的事
      this.offers.push(o);
      return o;
    }
    get best() { return this.offers.filter((o) => o.res === 'in').sort((a, b) => b.tier - a.tier)[0] || null; }

    finish() {
      const got = H.endings.filter((e) => e.if(this)).map((e) => Object.assign({}, e, { d: this.text(e.d) }));
      got.sort((a, b) => b.pri - a.pri);
      const lv = (x, cuts) => ['F', 'D', 'C', 'B', 'A', 'A+'][cuts.filter((c) => x >= c).length];
      const best = this.best;
      const rubric = [
        ['申请', this.f.ending === 'transfer' ? 'N/A' : lv(best ? best.tier : 0, [1, 1.5, 2, 3, 5])],
        ['快乐', lv(this.mood, [1, 3, 5, 7, 10])],
        ['朋友', lv(this.soc + (this.n.buddy || 0), [1, 3, 6, 9, 12])],
        ['还活着', lv(this.liver, [1, 2, 4, 6, 9])],
      ];
      const val = { F: 0, D: 1, C: 2, B: 3, A: 4, 'A+': 4.6, 'N/A': 2 };
      const avg = rubric.reduce((n, x) => n + val[x[1]], 0) / 4;
      const total = avg >= 4.2 ? 'A+' : avg >= 3.5 ? 'A' : avg >= 2.7 ? 'B' : avg >= 1.8 ? 'C' : 'D';
      return { main: got[0], also: got.slice(1).filter((e) => e.pri > 1).slice(0, 4), all: got, rubric, total, best };
    }
  }
  H.Game = Game;
})(typeof window === 'undefined' ? globalThis : window);
