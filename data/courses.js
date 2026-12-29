/* 课程。名字、年级、级别照学校官网的“课程地图”和 School Profile。
   lv 级别；k 这门课主要靠什么；d 一句话介绍。AP 考试满分 5，3 分及格。
   毕业要求（School Profile）：English 和 Math 每年都要上，Social Science、Science、Arts 至少各一门。 */
(function (G) {
  const H = (G.HFI = G.HFI || {});
  H.LV = { js: 'Accelerated', hn: 'Honor', ad: 'Advanced', ap: 'AP', ex: 'Regular' };
  const C = (n, lv, k, d) => ({ n, lv, k, d });
  H.courses = {
    // 九、十年级
    math1: C('Math 9', 'js', 'brain', '普高教材，进度快，但不会学得很深'), math2: C('Math 10', 'js', 'brain', '后半年开始讲一点 Calculus，给 Y11 打底'), mathh: C('Math', 'hn', 'brain', '一年学完，考点全在课堂笔记里'),
    phys1: C('Physics 9', 'js', 'brain', '和三年制同一本教材，两年慢慢讲'), phys2: C('Physics 10', 'js', 'brain', '从电场讲到波粒二象性'), physh: C('Physics', 'hn', 'brain', '有时候一节课就是一个单元'),
    chem1: C('Chemistry 9', 'js', 'brain', '氧化还原、离子反应，从头开始'), chem2: C('Chemistry 10', 'js', 'brain', '有机化学登场，六边形变多'), chemh: C('Chemistry', 'hn', 'brain', '必修加选必，一年讲完'),
    bio1: C('Biology 9', 'js', 'liver', '细胞，和做不完的手抄报'), bio2: C('Biology 10', 'js', 'liver', '孟德尔的豌豆，和你的头发'), bioh: C('Biology', 'hn', 'liver', '记忆型理科，project 很多'),
    esl1: C('General English 9', 'ad', 'liver', '背词、阅读、写作，为托福铺路'), esl2: C('General English 10', 'ad', 'liver', '托福听说读写轮着来'), eslh: C('General English 10', 'hn', 'liver', '托福词汇几乎每周考一次'),
    eap1: C('EAP 9', 'ad', 'soc', '主题是自然科学，会写第一篇论文'), eap2: C('EAP 10', 'ad', 'soc', '学术文章越来越长，参考文献也是'), ecch: C('ECC', 'hn', 'soc', '演讲、辩论、论文、答辩，全是小组活'),
    lit1: C('Year 9 English Literature', 'ad', 'mood', '读诗和小说，project 占分很重'), lit2: C('Year 10 English Literature', 'ad', 'mood', '接着读，这次要写出作者没说的话'), preap: C('Pre-AP English', 'hn', 'mood', '连小测都算进 GPA，虽然占比小'),
    cn9: C('Intro to Chinese Literature', 'ad', 'mood', '老师自编教材，听课像听故事'), cn10: C('Classical Chinese Literature', 'ad', 'mood', '背诗，然后把古人魔改一遍'), hist0: C('Introduction to History', 'ad', 'brain', '上 AP History 之前的热身'), geo: C('会考 Geography', 'ex', 'brain', '分得清洋流，分不清东南西北'),
    // 主课
    ela: C('English 11', 'ad', 'soc', '读、写、讲，一样都躲不掉'), ela2: C('English 12', 'ad', 'soc', '写到最后，开始喜欢删字'), elaa: C('General English 11', 'ad', 'brain', '把一段话拆成零件'),
    cn11: C('Modern Chinese Literature', 'ad', 'mood', '鲁迅又一次说中了你'), cn12: C('Comparative and World Literature', 'ad', 'mood', '全世界的人原来都在写同一种难过'), hk11: C('会考 History', 'ex', 'brain', '年份会忘，考试不会'), hk12: C('会考 Politics', 'ex', 'brain', '大题写满，心里才踏实'),
    // AP 与高阶
    calcab: C('AP Calculus AB', 'ap', 'brain', '求导、积分，和忘了写的 +C'), calcbc: C('AP Calculus BC', 'ap', 'brain', 'AB 的全部，再加级数'), stat: C('AP Statistics', 'ap', 'brain', '计算不难，难在把话说严谨'), mult: C('Multivariable, Linear Algebra & Discrete Math', 'hn', 'brain', '比 AP 还难，得先通过学术评估'),
    bio: C('AP Biology', 'ap', 'liver', '一本书，很厚，都要背'), phy2: C('AP Physics 2', 'ap', 'brain', '流体、热、光、电路，样样来一点'), pcm: C('AP Physics C: Mechanics', 'ap', 'brain', '用 Calculus 推箱子'), pce: C('AP Physics C: E&M', 'ap', 'brain', '右手定则，考场上全是手势'), chem: C('AP Chemistry', 'ap', 'brain', '平衡、动力学，和有效数字'),
    env: C('AP Environmental Science', 'ap', 'liver', '学完会忍不住看垃圾桶'), cyber: C('AP Cybersecurity', 'ap', 'brain', '第一课：把你的密码改掉'), csa: C('AP Computer Science A', 'ap', 'brain', 'Java，和找不到的分号'),
    lang: C('AP English Language', 'ap', 'soc', '分析别人怎么说服你'), lit: C('AP English Literature', 'ap', 'mood', '窗帘为什么是蓝色的'), sem: C('AP Seminar', 'ap', 'soc', '小组报告加个人论文，AP Capstone 第一步'), res: C('AP Research', 'ap', 'liver', '一年写一篇论文，修过 Seminar 才能选'),
    world: C('AP World History', 'ap', 'liver', '八百年，一年讲完'), ush: C('AP US History', 'ap', 'liver', '两百多年，讲得比八百年还细'), euro: C('AP European History', 'ap', 'liver', '国王的名字都差不多'), hug: C('AP Human Geography', 'ap', 'brain', '人为什么住在这里'),
    macro: C('AP Macroeconomics', 'ap', 'brain', '画曲线，然后移动曲线'), micro: C('AP Microeconomics', 'ap', 'brain', '从此点奶茶都在想边际效用'), biz: C('AP Business with Personal Finance', 'ap', 'soc', '学会记账，发现已经晚了'), psych: C('AP Psychology', 'ap', 'mood', '第二周开始诊断室友'),
    soci: C('Sociology', 'ad', 'soc', '学完再也没法正常坐地铁'), phil: C('Philosophy', 'ad', 'mood', '这门课存在吗'), logic: C('Logic', 'ex', 'brain', '从此吵架要先定义概念'),
    arth: C('AP Art History', 'ap', 'mood', '两百五十件作品，全要认得'), music: C('AP Music Theory', 'ap', 'mood', '听写和弦，真的靠耳朵'), film: C('Film Studies', 'ad', 'mood', '看电影，但是要写论文'),
    // 选修
    pot: C('Pottery', 'ex', 'mood', '做什么最后都像烟灰缸'), mus: C('Music', 'ex', 'mood', '全班合奏，各奏各的'), cook: C('Cooking', 'ex', 'soc', '作业可以吃'), tidy: C('收纳', 'ex', 'liver', '叠被子的理论基础'), drama: C('Drama', 'ex', 'soc', '哭戏不用准备，想想 GPA'), dance: C('Dance', 'ex', 'liver', '左脚和右脚第一次认识'), musc: C('Musical', 'ex', 'soc', '台词、唱歌、跳舞，三样一起忘'), cw: C('Creative Writing', 'ex', 'mood', '终于可以不写 Works Cited'),
    fr: C('French', 'ex', 'brain', '数字九十要做一道算术题'), de: C('German', 'ex', 'brain', '单词长得需要换行'), es: C('Spanish', 'ex', 'brain', '大舌音，练到室友搬走'), jp: C('Japanese', 'ex', 'brain', '看番看了十年，发现不算学过'),
    pe: C('PE', 'ex', 'liver', '全年级统一上，跑得都很统一'), badm: C('Badminton', 'ex', 'liver', '球总在屋顶上'), pp: C('Table Tennis', 'ex', 'liver', '对面的人说自己只是随便打打'), foot: C('Soccer', 'ex', 'liver', '二十二个人追一个球'), bask: C('Basketball', 'ex', 'liver', '投篮姿势满分'), fence: C('Fencing', 'ex', 'liver', '合法地拿剑指着同学'), fris: C('Frisbee', 'ex', 'liver', '朋友圈出片率第一'), rug: C('Rugby', 'ex', 'liver', '抱着球跑，被人抱着跑'), fit: C('Conditioning', 'ex', 'liver', '第二天下楼梯会想起它'),
  };
  /* 不是人人都能选的课，在课表上标出来 */
  const only = { preap: '三年制', lit1: '四年制', lit2: '四年制', hist0: '四年制', sem: '四年制', res: '四年制' };
  Object.keys(only).forEach((k) => (H.courses[k].only = only[k]));
  /* 只有 Pass / Fail、不算进 GPA 的课。要增减，改这一行就行。 */
  H.PF = ['geo', 'hk11', 'hk12', 'fr', 'de', 'es', 'jp', 'pot', 'mus', 'drama', 'dance', 'musc', 'cook', 'tidy', 'pe', 'badm', 'pp', 'foot', 'bask', 'fence', 'fris', 'rug', 'fit'];
  H.PF.forEach((k) => (H.courses[k].pf = 1));
  /* 毕业要求的几个方向 */
  H.AREA = {
    math: ['calcab', 'calcbc', 'stat', 'mult'],
    sci: ['bio', 'chem', 'phy2', 'pcm', 'pce', 'env'],
    soc: ['world', 'ush', 'euro', 'hug', 'macro', 'micro', 'biz', 'psych', 'soci', 'phil'],
    art: ['arth', 'music', 'film', 'pot', 'mus', 'drama', 'dance', 'musc'],
  };
  const LANG = ['fr', 'de', 'es', 'jp'], SPORT = ['badm', 'pp', 'foot', 'bask', 'fence', 'fris', 'rug', 'fit'];

  const some = (s, list, n) => { const a = [...list], o = []; while (o.length < n && a.length) o.push(a.splice(Math.floor(s.r() * a.length), 1)[0]); return o; };
  H.some = some;
  /* 自己选的课以外，每年还要上的：英语、中文、会考、体育；到毕业至少要有一门艺术；第二外语接着上。
     Y11 就算选了 AP 英语，也还要上 General English 11。 */
  const rest = (s, y, main) => {
    const o = y === 11 ? ['cn11', 'hk11'] : ['cn12', 'hk12'], apEng = main.some((id) => id === 'lang' || id === 'lit');
    if (y === 11) o.unshift(!apEng && s.chance(0.7) ? 'ela' : 'elaa'); else if (!apEng) o.unshift('ela2');
    if (!H.AREA.art.some((id) => s.done(id) || main.includes(id)) && (y === 12 || s.chance(0.5))) o.push(s.pick(['pot', 'drama', 'dance', 'musc']));
    const l = LANG.find((id) => s.done(id));
    if (l ? s.chance(0.7) : y === 11 && s.chance(0.2)) o.push(l || s.pick(LANG)); else if (s.chance(0.1) && !s.done('cw')) o.push('cw');
    return o.concat(some(s, SPORT, 1));
  };
  /* Y9、Y10 的课学校排好，三年制和四年制是两套课：
     Y9：大家都一样。英语是 General English、EAP、Year 9 English Literature。
     三年制 Y10：大家都一样，理科一年学完，英语是 General English、ECC、Pre-AP English；第二外语可选。
     四年制 Y10：接着 Y9 的课，加 Introduction to History；第二外语可选；少数人（s.f.early）选一到三门 AP。
     AP Calculus BC 代替 Math 10，AP Physics 2 代替 Physics 10，其他 AP 是多上的。 */
  H.EARLY = ['calcbc', 'phy2', 'sem', 'hug', 'macro', 'micro'];
  H.fixedPlan = (s, y) => {
    if (y === 9) return { main: ['math1', 'phys1', 'chem1', 'bio1', 'esl1', 'eap1', 'lit1'], rest: ['cn9', ...some(s, ['pot', 'mus'], 1), ...some(s, ['cook', 'tidy'], 1), 'pe'] };
    const lang = s.chance(0.5) ? [s.pick(LANG)] : [];
    if (!s.four) return { main: ['mathh', 'physh', 'chemh', 'bioh', 'eslh', 'ecch', 'preap'], rest: ['cn9', 'geo', ...lang, 'pe'], show: ['preap', 'ecch', ...some(s, ['mathh', 'physh', 'chemh', 'bioh'], 1)] };
    const ap = s.f.early ? some(s, H.EARLY, 1 + Math.floor(s.r() * 3)) : [], has = (id) => ap.includes(id);
    const core = [...(has('calcbc') ? [] : ['math2']), ...(has('phy2') ? [] : ['phys2']), 'chem2', 'bio2', 'esl2', 'eap2'];
    return { main: [...ap, ...core, 'lit2', 'hist0'], rest: ['cn10', 'geo', ...lang, ...(s.chance(0.3) ? some(s, ['cook', 'tidy'], 1) : []), ...some(s, SPORT, 1)], show: [...ap, 'lit2', 'hist0', ...some(s, core, ap.length ? 0 : 1)] };
  };

  /* 选课方案：must 必有，再从 from 里抽，凑到 n 门。不管哪个方向，数学、理科、社科都得有（见 build）。上过的课不会再出现。 */
  const P = (t, must, from, n, k, dc, ok, bad, x) => Object.assign({ t, must, from, n, k, dc, ok, bad }, x);
  H.plans = [
    P('理科硬核', ['calcbc', 'pcm'], ['pce', 'chem', 'csa', 'stat', 'phy2', 'macro', 'phil'], 5, 'brain', 7, '第一个月你在挣扎，第二个月你开始给别人讲题。', '你开始在梦里受力分析，受力的是你。'),
    P('数学星人', ['mult'], ['csa', 'pcm', 'pce', 'logic', 'micro', 'phil'], 4, 'brain', 8, '教室里只有几个人，黑板上没有一个数字。你感到平静。', '你举手问了一个问题。老师说：“好问题。”然后也没人会了。', { if: (s) => s.done('calcbc'), r: 1 }),
    P('生化环全家桶', ['bio', 'chem'], ['env', 'stat', 'psych', 'calcab'], 4, 'liver', 6, '你的笔记本里画满了细胞和烧杯，成了年级流通货币。', 'Bio 要背，Chem 要算，APES 要环保。你需要休息。'),
    P('未来商科精英', ['micro', 'macro'], ['stat', 'calcbc', 'biz', 'psych', 'calcab', 'env', 'csa'], 5, 'soc', 5, '你用供需曲线分析后门哪家值得排队，结论被全班采纳。', '两条曲线画反了，你的经济体当场崩溃。'),
    P('文科长征', ['world', 'lang'], ['psych', 'hug', 'euro', 'ush', 'stat', 'env'], 5, 'liver', 6, '你写论述题越来越快，手腕越来越粗。', '一周四百页阅读。你翻到第十页，天亮了。'),
    P('码农预备役', ['csa', 'cyber'], ['calcbc', 'stat', 'pcm', 'logic', 'calcab', 'psych', 'biz'], 5, 'brain', 6, '程序第一次跑通，你站起来鼓掌，旁边没有人。', '一个分号，你找了四个小时。它在第三行。'),
    P('工程师的手', ['pcm', 'calcbc'], ['csa', 'chem', 'stat', 'env', 'logic', 'macro'], 5, 'brain', 6, '你给宿舍做了一个自动关灯器。它现在比宿管准时。', '你设计的纸桥承重三本书。你放了第四本。'),
    P('思考人生', ['phil', 'psych'], ['soci', 'lit', 'logic', 'arth', 'film', 'stat', 'env'], 5, 'mood', 5, '你开始用“这取决于你怎么定义”回答一切问题，包括吃什么。', '你问自己为什么要选这门课，发现这就是考题。'),
    P('文艺复兴', ['arth', 'film'], ['music', 'lit', 'drama', 'euro', 'stat', 'env'], 5, 'mood', 5, '你在走廊看到一道光，停下来看了五分钟。迟到了，但是很美。', '你以为会很轻松。两百五十件作品和一叠影评不这么认为。'),
    P('懂一点美国', ['ush', 'lang'], ['macro', 'psych', 'soci', 'calcab', 'stat', 'env'], 5, 'liver', 6, '你连独立宣言是谁交的初稿都知道，只是不知道今天星期几。', '你把两位姓罗斯福的总统写成了一个人。'),
    P('科研预备', ['sem', 'stat'], ['bio', 'psych', 'world', 'calcbc', 'env'], 4, 'soc', 6, '小组四个人都干活。你怀疑这是实验的一部分。', '你的研究问题被打回来五次。第六次，老师说：“接近了。”', { if: (s) => s.f.early && !s.done('sem') }),
    P('论文人', ['res'], ['stat', 'psych', 'lang', 'bio', 'lit'], 3, 'liver', 6, '你为一个小问题写了五千词。答辩时你是全场最懂它的人。', '问卷发了三百份，回来十二份，其中四份是妈妈的朋友。', { if: (s) => s.done('sem'), r: 1 }),
    P('六门全开', [], ['calcbc', 'chem', 'pcm', 'bio', 'world', 'lang', 'csa', 'micro', 'psych', 'stat'], 6, 'liver', 8, '老师问你确定吗，你说确定。你确实是神，黑眼圈也是。', '第三周分不清 Calc 和 Micro，第五周分不清周三和周四。', { r: 2 }),
    P('活着就好', [], ['calcab', 'stat', 'env', 'psych', 'film', 'hug', 'biz', 'soci'], 3, 'mood', 3, '你在日历上给午睡建了一个重复日程。', '你以为留出来的时间会变成休息，它变成了手机。', { fx: { mood: 1, liver: 1 } }),
    P('饭搭子选什么我选什么', [], ['calcbc', 'stat', 'psych', 'micro', 'env', 'world', 'csa', 'lang', 'bio'], 4, 'soc', 4, '你们每节课都在一起，再也没有一个人吃过午饭。', '你们没分到同一个班。你独自坐在 TA 最爱的那门课里。', { fx: { buddy: 1, soc: 1 } }),
    P('扔骰子决定', [], ['music', 'cyber', 'phil', 'euro', 'env', 'drama', 'phy2', 'hug', 'biz', 'arth', 'csa', 'stat'], 5, 'luck', 0, '这几门课毫无关系，但你居然全都喜欢。', '骰子显然不认识你。', { p: (s) => 0.55 + s.luck * 0.05, fx: { mood: 1 }, r: 1 }),
  ];
  /* 选课要讲道理：Physics C 得先学或同时学 Calculus，E&M 得先学 Mechanics，学过 BC 不会回头学 AB，AP 英语一年一门 */
  const CALC = ['calcab', 'calcbc'];
  const build = (s, p, y) => {
    const ids = [], got = (id) => ids.includes(id) || s.done(id);
    const ok = (id) => !got(id) && !(id === 'calcab' && got('calcbc')) && !(id === 'calcbc' && ids.includes('calcab')) && !(id === 'mult' && !s.done('calcbc'))
      && !(id === 'lang' && ids.includes('lit')) && !(id === 'lit' && ids.includes('lang')) && !(id === 'pce' && !got('pcm')) && !(id === 'pcm' && !CALC.some(got))
      && !(y === 11 && s.done('calcbc') && ((id === 'stat' && ids.includes('mult')) || (id === 'mult' && ids.includes('stat'))));   // 给 Y12 留一门数学
    const add = (id) => { if (id && ok(id)) ids.push(id); };
    const need = (area) => {
      if (ids.some((id) => H.AREA[area].includes(id))) return;
      const all = H.AREA[area].filter((id) => ok(id) && (id !== 'mult' || s.f.early || s.brain >= 9 || s.done('stat'))), mine = all.filter((id) => p.from.includes(id));
      add(s.pick(mine.length && s.chance(area === 'sci' ? 0.35 : 0.8) ? mine : all));
    };
    const phys = p.must.includes('pcm') && !CALC.some((id) => s.done(id));
    if (phys) add('calcbc');
    p.must.forEach(add); need('math'); need('sci'); need('soc');
    let g = 0; while (ids.length < p.n && g++ < 20) add(s.pick(p.from));
    return ids;
  };
  H.planOpts = (s, y) => H.plans.filter((p) => !p.if || p.if(s)).map((p) => {
    const ids = build(s, p, y);
    const n = ids.filter((id) => H.courses[id].lv === 'ap' || id === 'mult').length, load = Math.max(0, n - 3);
    const near = p.must.concat(p.from).filter((id) => (s.courses[y - 1] || []).some((x) => x.id === id)).length;   // 和去年的方向有多近
    return { t: p.t, near, sub: ids.map((id) => H.courses[id].n).join('、'), plan: { y, main: ids, rest: rest(s, y, ids) }, k: p.p ? undefined : p.k, p: p.p, dc: p.dc,
      ok: { txt: p.ok, r: p.r || 0, fx: Object.assign({ act: 1 + (n > 4 ? 1 : 0), gpa: 1, liver: -load }, p.fx) }, bad: { txt: p.bad, fx: { gpa: -1 - load * 0.6, liver: -load, mood: -1 } } };
  }).filter((o) => o.plan.main.length >= 3);

  /* 只有上了这门课才会遇到的事。c 写课程编号。 */
  const E = (c, txt, fx, x) => Object.assign({ id: 'c_' + [].concat(c)[0] + H.courseEvents.length, c, txt, fx, w: 5 }, x);
  H.courseEvents = [];
  [
    [['math1', 'math2', 'mathh'], 'Math Sum 的题型全在复习卷里，只换了数字。你把数字也背了。', { gpa: -0.5, mood: 1 }],
    [['math1', 'math2', 'mathh'], '三角函数公式二十多条。你在草稿纸上全推了一遍，推完铃响了。', { brain: 1, gpa: 0.3 }],
    [['phys1', 'phys2', 'physh'], 'Physics 一个学期考四次 Sum，取最好的三次。你人生第一次爱上了“四选三”。', { gpa: 1, mood: 2 }],
    [['phys1', 'phys2', 'physh'], 'Physics project，你没买现成材料包，自己做了三周。它动了一下，老师给了满分。', { gpa: 1.5, liver: -1, mood: 2 }, { r: 1 }],
    [['physh', 'phys2'], '一节课讲完一个单元。你低头捡了支笔，抬头已经是电磁感应。', { gpa: -0.6, mood: 1 }],
    [['chem1', 'chem2', 'chemh'], 'Chemistry 实验报告，你的误差分析写了三百字，其中两百字在怪温度计。', { gpa: 0.6, mood: 1 }],
    [['chem1', 'chem2', 'chemh'], 'Chemistry 课介绍一位诺贝尔奖得主。你讲得太投入，全班以为你们认识。', { gpa: 1, soc: 1 }],
    [['bio1', 'bio2', 'bioh'], 'Bio project 做细胞模型。你用果冻做细胞质，交上去之前室友吃掉了线粒体。', { gpa: 0.4, buddy: 1, mood: 1 }, { r: 1 }],
    [['bio1', 'bio2', 'bioh'], '你画 Bio 海报画到深夜，叶绿体画得过于可爱，被老师贴在了走廊。', { gpa: 1, act: 1 }],
    [['esl1', 'esl2', 'eslh'], 'General English 口语课转盘抽人。它转了三圈，慢慢停在你的名字上，像命运。', { soc: 1, mood: -1 }],
    [['esl1', 'esl2', 'eslh'], '你在阳台练托福口语，对面楼有人回答了你的问题。', { soc: 2, mood: 1 }, { r: 1 }],
    ['eap1', '第一次按 APA 格式写参考文献，正文写了一小时，参考文献写了两小时。', { gpa: 0.6, liver: -1 }],
    ['eap2', 'EAP 听学术讲座做笔记。你记了满满一页，最后发现记的全是“um”。', { gpa: -0.4, mood: 1 }],
    ['lit1', 'English Lit 的 Movie Project，你们把《奥德赛》拍成了短片。海上风暴由一台电风扇出演。', { gpa: 1.2, soc: 1, mood: 1 }, { r: 1 }],
    ['lit2', 'English Lit 课讨论主角为什么不回家。你说可能是地铁太久了，全班点头。', { gpa: 0.6, mood: 1 }],
    [['lit1', 'lit2'], 'English Lit 要分析 character archetype。你分析了室友，结论是“导师型”，因为 TA 总在睡觉。', { gpa: 0.8, buddy: 1, mood: 1 }],
    ['ecch', 'ECC 的 oral defense，老师问：“Why?” 你答了。老师又问：“Why?” 你开始怀疑人生。', { brain: 1, gpa: 0.5 }],
    ['ecch', 'ECC 小组辩论，你抽到了自己完全不同意的那一方，然后说服了自己。', { soc: 1, gpa: 1 }],
    ['preap', 'Pre-AP 随堂小测，考书里的情节。你看了电影版。电影改了结局。', { gpa: -0.8, mood: 1 }],
    ['preap', '老师让你们分析一首诗的语气。你写“很累”。老师在旁边写：“Valid.”', { gpa: 0.8, mood: 1 }],
    [['cn9', 'cn10'], 'Chinese Lit project：魔改古人。你让李白和杜甫开了一档播客，满分。', { gpa: 1, soc: 1, mood: 1 }, { r: 1 }],
    [['cn9', 'cn10'], '古诗默写，你把两首诗的下半句互换了。读起来居然也通。', { gpa: -0.4, mood: 1 }],
    ['hist0', 'Introduction to History，你终于明白，历史就是一群人在 DDL 前做决定。', { brain: 1, mood: 1 }],
    [['calcab', 'calcbc'], 'Calculus 作业，你算了两页，答案是对的，只少了一个 +C。', { gpa: -0.4, mood: -1 }],
    ['calcbc', '泰勒级数那天，教室里有人笑了一声。没有人知道 TA 在笑什么。', { brain: 1 }],
    ['stat', 'Stats 课做调查：“你昨晚睡了几小时？”数据严重右偏，样本严重睡着。', { gpa: 0.6, mood: 1 }],
    ['mult', 'Discrete Math 证明题，你写了四页，最后一行是“显然”。', { brain: 1, gpa: 0.5 }],
    ['bio', 'AP Bio，你给克雷布斯循环编了一段舞。考场上，你的肩膀在动。', { gpa: 1, mood: 1 }, { r: 1 }],
    [['pcm', 'pce'], 'Physics C，全班同时伸出右手比划。路过的老师以为你们在加入什么组织。', { brain: 1, mood: 2 }],
    ['pcm', 'Physics C 有一道题，忽略摩擦力、忽略空气、忽略质量。你也想被忽略一天。', { mood: 1, gpa: 0.3 }],
    ['chem', 'AP Chem 滴定，一滴之前是无色，一滴之后是深红。你看着那瓶红色，心也凉了。', { gpa: -0.6, brain: 1 }],
    ['env', 'APES 课后，你站在垃圾桶前想了三分钟，奶茶杯到底该拆成几份。', { mood: 1, act: 1 }],
    ['cyber', 'Cybersecurity 第一课，老师演示弱密码。屏幕上出现了你的生日。', { brain: 1, mood: -1 }],
    ['csa', '你的 Java 程序报错 47 个。改了一行，报错 112 个。你把电脑合上了。', { liver: -1, brain: 1 }],
    ['csa', '你写了个程序预测食堂排队时间。它的预测是：很久。准确率百分之百。', { act: 1, soc: 1, mood: 1 }, { r: 1 }],
    ['lang', '学完修辞分析，你开始逐句分析妈妈的微信。结论：全是 pathos。', { brain: 1, mood: 1 }],
    ['lit', '你为一扇窗户写了八百词。老师批注：“I never noticed that window.”', { gpa: 1, essay: 1 }, { r: 1 }],
    ['sem', 'AP Seminar 小组报告，你们为“谁来说第一句”讨论的时间，比报告还长。', { soc: 1, act: 1 }],
    ['res', 'AP Research 答辩，你讲完，老师说：“我有一个小问题。”那个小问题有五个部分。', { act: 2, liver: -1, brain: 1 }],
    ['world', 'World History 论述题，你四十分钟写完一个帝国的兴衰，手比帝国先倒下。', { gpa: 0.6, liver: -1 }],
    ['ush', 'US History 老师问还有谁没看完那一章。全班一起低头，场面很民主。', { gpa: -0.3, soc: 1 }],
    ['euro', 'Euro 卷子上有六个路易。你用编号称呼他们，像在点奶茶。', { gpa: 0.4, mood: 1 }],
    ['hug', 'Human Geo 作业：分析一个地方为什么人多。你分析了后门卤肉饭。', { gpa: 1, lrf: 1 }, { if: (s) => s.m >= 12 }],
    [['macro', 'micro'], 'Econ 课讲沉没成本。你看了看自己排了二十五分钟的队，决定继续排。', { mood: 1, brain: 1 }],
    ['micro', '你用边际效用算出，第三杯奶茶是不理性的。你喝了第三杯。', { milk: 1, mood: 1 }],
    ['macro', 'Macro 模拟，你当央行行长。五分钟后，全班的饭卡理论上都不值钱了。', { gpa: 0.5, soc: 1 }],
    ['biz', 'Business 课要记一个月的账。第二十天，你开始给账本写道歉信。', { cash: 1, mood: -1 }],
    ['psych', '学了 AP Psych，你诊断了全宿舍。他们一致诊断你：该睡觉了。', { soc: 1, buddy: 1, mood: 1 }],
    ['psych', 'Psych 课讲巴甫洛夫。下课铃一响，全班同时饿了。', { mood: 2 }],
    ['soci', 'Sociology 作业是违反一条社会规范。你在走廊倒着走，没有人觉得奇怪。', { gpa: 0.8, mood: 2 }, { r: 1 }],
    ['phil', 'Philosophy 考试只有一题：“为什么？”有人写了三页，有人写“为什么不”。', { brain: 1, mood: 1 }],
    ['logic', '你用逻辑证明了作业可以不交。老师用分数证明了不可以。', { gpa: -0.6, brain: 1 }],
    ['arth', 'Art History 速认图片，一秒一张。第 87 张是同学上周的自拍，全班答“巴洛克”。', { gpa: 0.6, soc: 2 }, { r: 1 }],
    ['music', 'Music Theory 听写，全班安静听和弦。隔壁打了个喷嚏，有人写成了降 E。', { mood: 1, gpa: 0.4 }],
    ['film', 'Film Studies 课，灯一关，三分之一的人在记笔记，三分之二的人在补觉。', { liver: 1, mood: 1 }],
    ['pot', '你在 Pottery 课做了一个花瓶。所有人都夸：“好漂亮的碗。”', { mood: 1 }],
    ['cook', 'Cooking 课，你的番茄炒蛋受到好评，除了番茄和蛋。', { mood: 1, soc: 1 }],
    ['tidy', '收纳课满分，回到宿舍，衣服还在椅子上开会。', { gpa: 0.3, dorm: 1 }],
    ['drama', 'Drama 课即兴演“成绩出来的那一刻”。全班演技爆发，老师红了眼眶。', { soc: 2, mood: 1 }],
    ['fr', 'French 课学数字，九十九要说“四个二十加十九”。你决定以后买东西不超过六十九。', { brain: 1, mood: 1 }],
    ['de', 'German 老师写了一个单词，粉笔用掉了半根。', { brain: 1, mood: 1 }],
    ['es', '你练了一个月大舌音。成功那天，室友集体鼓掌，因为终于结束了。', { mood: 2, buddy: 1 }],
    ['jp', 'Japanese 第一课，你自信开口。老师说：“这句是动画片反派说的。”', { soc: 1, mood: 1 }],
    ['fence', 'Fencing 课，你摆好姿势，气势满分，三秒后被点到了。', { liver: 1, mood: 1 }],
    ['fris', '你扔出一个完美的飞盘。它拐了个弯，去了校长散步的方向。', { liver: 1, mood: 2 }, { r: 1 }],
    [['foot', 'bask', 'rug'], 'PE 课你进了一个球。是自己家的，但是全场都为你欢呼了。', { liver: 1, soc: 1 }],
    [['badm', 'pp'], '对面说自己“随便打打”。十一比零之后，你开始研究这四个字。', { liver: 1, mood: -1 }],
    ['fit', 'Conditioning 课第二天，你下楼梯的姿势引来了三位同学关心。', { liver: 1 }],
    [['cook', 'tidy', 'pot'], '这门课只有 Pass 和 Fail。你交了一件自己都认不出来的作品。Pass。', { mood: 2 }],
    [['pe', 'badm', 'pp', 'foot', 'bask', 'fence', 'fris', 'rug', 'fit'], '体育课 P/F，不算 GPA。全班跑得比算 GPA 的课还认真。', { liver: 1, mood: 1 }],
    [['hk11', 'hk12', 'geo'], '会考只看过不过。你考前翻了三天书，过了。这是你这学期最圆满的一段关系。', { mood: 2 }],
    ['musc', 'Musical 排练，你演一棵树。你问老师树有没有台词，老师说有，风来的时候。', { soc: 1, mood: 2 }, { r: 1 }],
    ['cw', 'Creative Writing 让你写自己最怕的东西。你写了 PowerSchool 的加载圈，全班读完很安静。', { essay: 1, mood: 1 }],
  ].forEach((x) => H.courseEvents.push(E(...x)));
  /* P/F 的课动不了 GPA */
  H.courseEvents.forEach((e) => { if ([].concat(e.c).every((id) => H.courses[id].pf)) delete e.fx.gpa; });
})(typeof window === 'undefined' ? globalThis : window);
