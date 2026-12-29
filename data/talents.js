/* 天赋、人设、学校。
   r 稀有度：0 普通 1 稀有 2 史诗 3 传说。c 花费点数（负数＝倒贴你点数）。
   fx 开局加成；mod 改变之后的数值；trig 满足条件时自动触发。 */
(function (G) {
  const H = (G.HFI = G.HFI || {});
  const neg = (key, k) => (a, v) => (a === key && v < 0 ? (key === 'gpa' ? v * k : Math.ceil(v * k)) : v);

  H.talents = [
    // 传说
    { id: 'situp', n: '仰卧起坐大师', r: 3, c: 7, d: '既会卷，又会躺。肝和心态快见底时自动回血', trig: [
      { rep: true, p: 0.8, if: (s) => s.liver <= 2, txt: '该躺就躺。你睡了整整一个周末。', fx: { liver: 3 } },
      { rep: true, p: 0.8, if: (s) => s.mood <= 2, txt: '该躺就躺。你关掉 PowerSchool，看了一晚上猫猫视频。', fx: { mood: 3 } }] },
    { id: 'chosen', n: '天选之人', r: 3, c: 8, d: '运气好得像写了剧本', fx: { luck: 4 } },
    { id: 'lastnight', n: '考前一晚战神', r: 3, c: 7, d: '“啊？明天考 Bio？”第二天满分', fx: { brain: 4 }, trig: [
      { p: 0.6, if: (s) => [12, 5].includes(s.month), txt: '考前一晚 11 点，你翻开了书的第一页。第二天全班最高。室友决定三天不和你说话。', fx: { gpa: 3, soc: -1 } }] },
    { id: 'memory', n: '上辈子的记忆', r: 3, c: 5, d: '你总觉得来过这里。总会选把握最大的那条路，还能看到成功率' },
    { id: 'dog', n: '校长室的狗认识你', r: 3, c: 5, d: '有后台，后台四条腿', fx: { mood: 2 }, mod: neg('dorm', 0.5), trig: [
      { p: 0.25, if: (s) => s.t > 3, txt: '你在走廊被叫住，校长刚要开口，狗跑过来往你脚上一躺。校长：“……没事了。”', fx: { mood: 2, dorm: 1 } }] },
    { id: 'clock', n: '时间管理大师', r: 3, c: 7, d: '别人一天 24 小时，你有 26', fx: { liver: 2, act: 1 }, trig: [
      { rep: true, p: 1, if: (s) => s.t % 6 === 5, txt: '你把日程表排到了分钟。居然还剩一个空的下午。', fx: { liver: 1, mood: 1 } }] },

    // 史诗
    { id: 'antigpa', n: 'GPA刺客抗体', r: 2, c: 5, d: '所有扣 GPA 的事只扣一半', mod: neg('gpa', 0.5) },
    { id: 'lurou', n: '卤肉饭续命', r: 2, c: 4, d: '每个学期总有一碗卤肉饭救你', trig: [
      { rep: true, p: 0.5, if: (s) => s.m >= 12 && s.t % 4 === 2, txt: '心情不好，一碗卤肉饭。心情好，加个蛋。', fx: { mood: 2, lrf: 1 } },
      { rep: true, p: 0.5, if: (s) => s.m < 12 && s.t % 4 === 2, txt: '周末你坐一个多小时地铁去石牌后门，只为一碗卤肉饭。值。', fx: { mood: 2, lrf: 1 } }] },
    { id: 'rich', n: '家里有矿', r: 2, c: 4, d: '矿不大，但确实有', fx: { cash: 6 } },
    { id: 'muse', n: '文书缪斯', r: 2, c: 5, d: '奶奶、下雨、一次顿悟，你都能写得不俗', fx: { essay: 4 } },
    { id: 'lang', n: '天生英语脑', r: 2, c: 4, d: '梦话都是 academic tone。标化考得更高', fx: { brain: 1 } },
    { id: 'social', n: '社牛', r: 2, c: 3, d: '从大门走到教室要二十分钟，因为要打招呼', fx: { soc: 5 } },
    { id: 'printer', n: '打印机之友', r: 2, c: 3, d: '只有你能让它不卡纸。学校的命脉在你手上', fx: { soc: 1, act: 1 }, trig: [
      { p: 0.35, if: (s) => s.t > 1 && [12, 5, 6].includes(s.month), txt: 'Final 前十分钟打印机罢工。你拍了它左侧两下，它活了。全场起立。', fx: { soc: 3, act: 1, printer: 1 } }] },
    { id: 'eight', n: '早八免疫', r: 2, c: 4, d: '铃响前三十秒你永远已经坐好', fx: { gpa: 2, mood: 1 } },
    { id: 'lawyer', n: 'Rubric 律师', r: 2, c: 4, d: '逐字研读评分标准，专找没写死的地方', fx: { brain: 1 }, trig: [
      { p: 0.2, if: (s) => s.t > 2 && s.month !== 7, txt: 'Rubric 写着“至少五个来源”，没写不能是同一个作者。老师看了很久，给分了。第二天 Rubric 更新到 2.0 版。', fx: { gpa: 2, loophole: 1 } }] },
    { id: 'boothgod', n: '国际日战神', r: 2, c: 3, d: '能把两块钱的水卖到二十，还让人觉得做了善事', fx: { soc: 2, cash: 1 } },

    // 稀有
    { id: 'zen', n: '淡人', r: 1, c: 4, d: '哦。好。行。扣心态的事只扣一半', mod: neg('mood', 0.5) },
    { id: 'drama', n: '浓人', r: 1, c: 1, d: '一天哭两次笑十次，朋友很多', fx: { soc: 3, mood: -1 } },
    { id: 'owl', n: '夜行猫头鹰', r: 1, c: 1, d: '熄灯后才算真正开机', fx: { liver: 3, dorm: -1 } },
    { id: 'jock', n: '体育生的肺', r: 1, c: 3, d: '爬奥翔楼一口气，不喘', fx: { liver: 4 } },
    { id: 'olymp', n: '竞赛底子', r: 1, c: 4, d: '初中就开始刷题的人', fx: { brain: 2, act: 2 } },
    { id: 'canva', n: 'Canva 战士', r: 1, c: 2, d: '任何社团都缺一个做海报的，那就是你', fx: { act: 2 } },
    { id: 'guandan', n: '掼蛋高手', r: 1, c: 2, d: '认得清级牌，靠得住', fx: { soc: 2, mood: 1 } },
    { id: 'photo', n: '朋友圈摄影师', r: 1, c: 1, d: '能把朋友拍好看的人，不会没有朋友', fx: { soc: 2 } },
    { id: 'pcfix', n: '会修电脑', r: 1, c: 2, d: '“帮我看一下”的那个“你”', fx: { soc: 1, brain: 1 } },
    { id: 'gate', n: '后门美食地图', r: 1, c: 2, d: '哪家几点出锅，你比老板清楚', fx: { mood: 2, lrf: 1 } },
    { id: 'canton', n: '粤语母语', r: 1, c: 1, d: '阿姨打菜会多给你一勺', fx: { soc: 1, cash: 1 } },
    { id: 'dormfree', n: '人形叠被机', r: 1, c: 3, d: '豆腐块。扣宿舍分的事只扣一半', mod: neg('dorm', 0.5) },
    { id: 'commute', n: '走读生', r: 1, c: 1, d: '没有宿舍分，也没有深夜泡面', fx: { mood: 2, liver: -1 } },

    // 普通与倒贴
    { id: 'normal', n: '普通人', r: 0, c: 0, d: '没有任何效果。但你很稳定' },
    { id: 'coin', n: '薛定谔的运气', r: 0, c: 0, d: '开局随机好运或倒霉' },
    { id: 'ddl', n: 'DDL 战士', r: 0, c: -1, d: '灵感只在 23:47 出现', fx: { liver: -1, essay: 1 } },
    { id: 'delay', n: '拖延症晚期', r: 0, c: -4, d: '明天一定', fx: { gpa: -4 }, trig: [
      { rep: true, p: 0.35, if: (s) => s.month === 11 || s.month === 4, txt: '你打开文档，写了标题，奖励自己休息一下。再抬头已经凌晨两点。', fx: { gpa: -1.5, liver: -1 } }] },
    { id: 'shy', n: '社恐', r: 0, c: -3, d: '看到熟人先看手机', fx: { soc: -4, brain: 1 } },
    { id: 'glass', n: '玻璃心', r: 0, c: -3, d: '老师已读没回，你想了一整天', fx: { mood: -3 } },
    { id: 'broke', n: '月光族', r: 0, c: -2, d: '生活费活不过第二周', fx: { cash: -3 } },
    { id: 'sleepy', n: '起床困难户', r: 0, c: -3, d: '五个闹钟，一个都没赢', fx: { gpa: -1 }, trig: [
      { rep: true, p: 0.18, if: (s) => s.month !== 7, txt: '闹钟响了五次，叫醒了除你以外的所有人。Late +1。', fx: { gpa: -0.8, late: 1 } }] },
    { id: 'aivoice', n: '说话像 AI', r: 0, c: -2, d: '你真的是自己写的。没有人信', trig: [
      { p: 0.4, if: (s) => s.t > 1 && s.month !== 7, txt: '论文被标记为“疑似 AI 生成”。你当面默写了一遍第二段，老师沉默了：“你平时就这么说话？”', fx: { gpa: -1, mood: -1, essay: 1 } }] },
    { id: 'prey', n: '外卖猎物', r: 0, c: -3, d: '架子上三十份外卖，丢的一定是你的', fx: { cash: -1, stolen: 1 } },
    { id: 'choice', n: '选择困难', r: 0, c: -1, d: '点奶茶要十五分钟', fx: { mood: -1 } },
    { id: 'battery', n: '手机永远 2%', r: 0, c: -1, d: '借充电线的过程中认识了半个年级', fx: { mood: -2, soc: 1 } },
    { id: 'milk', n: '奶茶依赖', r: 0, c: -1, d: '三分糖，少冰，每天', fx: { cash: -2, mood: 1, milk: 3 } },
    { id: 'silent', n: '群聊已读不回', r: 0, c: -2, d: '“刚看到”，三天后', fx: { soc: -2 } },
    { id: 'ugly', n: '字如其人（不好看）', r: 0, c: -1, d: '老师说：“This is… a letter?”', fx: { gpa: -1.5 } },
  ];

  /* 人设：属性固定，天赋固定，直接开玩 */
  H.personas = [
    { id: 'juan', n: '卷王', d: '笔记发群里，自己又写了一份更好的没说', talents: ['clock'], attrs: { brain: 7, liver: 8, mood: 3, soc: 2, cash: 3 }, look: { hair: 7, glasses: 1, prop: 'book', face: 'focus' } },
    { id: 'tang', n: '躺平学导师', d: '不是不努力，是在等合适的风', talents: ['zen', 'guandan'], attrs: { brain: 5, liver: 3, mood: 9, soc: 4, cash: 3 }, look: { hair: 5, prop: 'pillow', face: 'sleep' } },
    { id: 'niu', n: '社牛', d: '开学三天，保安已经喊你小名', talents: ['social', 'photo'], attrs: { brain: 4, liver: 5, mood: 6, soc: 6, cash: 4 }, look: { hair: 2, prop: 'phone', face: 'grin' } },
    { id: 'shen', n: '考前一晚学神', d: '平时上课睡觉，考试让别人睡不着', talents: ['lastnight', 'sleepy'], attrs: { brain: 7, liver: 3, mood: 5, soc: 3, cash: 3 }, look: { hair: 0, prop: 'none', face: 'smirk' } },
    { id: 'club', n: '社团皇帝', d: '名片上印了九个 President', talents: ['canva', 'drama'], attrs: { brain: 4, liver: 6, mood: 5, soc: 5, cash: 3 }, look: { hair: 3, prop: 'badge', face: 'smile' } },
    { id: 'owl', n: '夜行猫头鹰', d: '白天见不到人，凌晨三点秒回', talents: ['owl', 'ddl'], attrs: { brain: 6, liver: 5, mood: 5, soc: 3, cash: 3 }, look: { hair: 6, prop: 'noodle', face: 'tired' } },
    { id: 'rich', n: '零花钱自由人', d: '请全班喝奶茶，请完才问大家叫什么', talents: ['rich', 'milk'], attrs: { brain: 3, liver: 4, mood: 6, soc: 5, cash: 6 }, look: { hair: 4, glasses: 2, prop: 'tea', face: 'smile' } },
    { id: 'ppt', n: '平平无奇新生', d: '你可能就是这个人', talents: ['normal'], attrs: { brain: 6, liver: 6, mood: 6, soc: 6, cash: 6 }, look: { hair: 1, prop: 'none', face: 'blank' } },
  ];

  H.uk = ['LSE', '帝国理工', 'UCL', '曼大']; H.other = ['港大', '港科大', '港中文', '城大', '多伦多', 'UBC', '麦吉尔'];
  /* 有 ED 的学校（早申只从这里抽） */
  H.edSchools = {
    5: ['哥大', '布朗', '康奈尔', '宾大', '达特茅斯', '杜克'],
    4: ['JHU', 'CMU', '莱斯', '西北', '芝大', '范德堡', 'WashU', '埃默里'],
    3: ['NYU', '塔夫茨', 'BC', 'UVA', '威廉玛丽', '卫斯理安'],
  };
  H.schools = {
    5: ['哈佛', '耶鲁', '普林斯顿', '斯坦福', 'MIT', '哥大', '布朗', '康奈尔', '宾大', '达特茅斯', '杜克'],
    4: ['JHU', 'CMU', '莱斯', '西北', '芝大', 'UCLA', 'UC 伯克利', '范德堡', 'WashU', '埃默里', '乔治城', 'LSE', '帝国理工'],
    3: ['NYU', 'UMich', 'UNC', 'USC', '塔夫茨', 'BC', '港大', 'UCSD', '多伦多', 'UCL', '威廉玛丽', 'UVA'],
    2: ['UIUC', 'UW–Madison', 'BU', 'UCI', '港科大', 'UBC', 'UW', '东北大学', 'UCSB', '港中文', '曼大', '普渡'],
    1: ['印第安纳', '宾州州立', '罗格斯', '密歇根州立', 'UMass', '明尼苏达', '石溪', '雪城', '城大', '麦吉尔'],
  };
})(typeof window === 'undefined' ? globalThis : window);
