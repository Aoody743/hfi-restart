/* 结局。pri 越大越优先当主结局，其余满足的算“同时达成”。 */
(function (G) {
  const H = (G.HFI = G.HFI || {});
  const b = (s) => (s.best ? s.best.tier : 0);
  H.endings = [
    { id: 'transfer', pri: 100, r: 1, n: '换条路走', d: '你离开了 HFI。半年后你发现，新学校后门也有卤肉饭，只是没有这里的好吃。', if: (s) => s.f.ending === 'transfer' },
    { id: 'maker', pri: 95, r: 3, n: '给学弟学妹做游戏的人', d: '毕业后某个晚上，你在大学宿舍里突然很想念奥翔楼，于是打开电脑，做了一个让大家重开的游戏。', if: (s) => s.f.maker },
    { id: 'detective', pri: 90, r: 3, n: '外卖架名侦探', d: '毕业典礼上没人记得你的 GPA，但所有人都记得是你破了外卖失踪案。', if: (s) => s.f.caught },
    { id: 'singer', pri: 88, r: 3, n: 'HFI 歌王', d: '你的名字留在了 Voice of HFI 的冠军名单上。KTV 里从此没人敢点你唱过的那首。', if: (s) => s.f.king },
    { id: 'situp', pri: 86, r: 3, n: '仰卧起坐大师', d: '卷的时候真卷，躺的时候真躺。传说中的那种人原来真的存在。', if: (s) => s.gpa >= 93 && s.mood >= 8 && b(s) >= 4 },
    { id: 'booth', pri: 84, r: 3, n: '国际日传奇摊主', d: '年年国际日，年年爆单，钱全捐了。福利院寄来的感谢卡，你一直夹在课本里。', if: (s) => (s.n.boothwin || 0) >= (s.four ? 4 : 3) },
    { id: 'assassin', pri: 82, r: 2, n: '刺客反杀者', d: 'GPA 刺客看到你的成绩单，把刀收了起来。', if: (s) => s.gpa >= 95 },
    { id: 'clubking', pri: 80, r: 2, n: '社团皇帝', d: '你的活动列表十个格子根本不够填。有人问你最喜欢哪个社团，你想了很久，说：“午睡。”', if: (s) => (s.n.club || 0) >= 5 },
    { id: 'ghost', pri: 79, r: 2, n: '规则怪谈亲历者', d: '你遵守了每一条规则。直到毕业那天，你才发现奥翔楼从来没有那一层。', if: (s) => s.f.ghost2 },
    { id: 'loophole', pri: 78, r: 2, n: 'Rubric 漏洞大师', d: '学校现在的 Rubric 长达四页，其中三页是因为你。', if: (s) => (s.n.loophole || 0) >= 2 },
    { id: 'lurou', pri: 76, r: 2, n: '卤肉饭名誉股东', d: '{n}年下来，你贡献了老板一台新电饭煲。毕业那天他给你加了两个蛋，没收钱。', if: (s) => (s.n.lrf || 0) >= 5 },
    { id: 'printer', pri: 75, r: 2, n: '打印机低语者', d: '你毕业后第二天，打印机就坏了。至今没人修好。', if: (s) => (s.n.printer || 0) >= 3 },
    { id: 'tag', pri: 74, r: 2, n: '抓人传说', d: '后来的每一届定位抓人，都有人讲起你在那栋楼里消失四十分钟的故事。', if: (s) => s.f.tagwin && s.liver >= 5 },
    { id: 'ap5', pri: 73, r: 3, n: 'AP 收割机', d: '毕业时你手里有一叠 5 分。大学注册处的老师数了两遍，问你还需要来上大一吗。', if: (s) => s.aps.filter((x) => x.ap === 5).length >= 9 },
    { id: 'arts', pri: 47, r: 2, n: '文艺复兴人', d: 'Philosophy、Film Studies、Art History，你上了一堆别人说“没用”的课。后来最常想起来的，全是它们。', if: (s) => ['phil', 'film', 'arth', 'music', 'lit', 'soci', 'drama', 'dance', 'pot'].filter((c) => s.courses[12] && s.done(c)).length >= 4 },
    { id: 'ivy', pri: 60, r: 3, n: '梦校上岸', d: '页面弹出彩带的时候，你先截了图，然后才想起来要哭。', if: (s) => b(s) === 5 },
    { id: 'edcar', pri: 58, r: 2, n: 'ED 下车', d: '十二月就下车的人，学会了一项新技能：在还没放榜的同学面前控制表情。', if: (s) => s.f.ed1in },
    { id: 'wl', pri: 50, r: 2, n: '恨海情天', d: '三个 waitlist。它们不说爱你，也不说不爱你。你写了三封 love letter，每一封都很真。', if: (s) => s.offers.filter((o) => o.res === 'wl').length >= 3 },
    { id: 'buddy', pri: 48, r: 2, n: '双向奔赴', d: '你和饭搭子去了同一座城市。第一顿饭吃了什么不重要，重要的是对面坐的还是那个人。', if: (s) => (s.n.buddy || 0) >= 4 && b(s) > 0 },
    { id: 'quanjude', pri: 46, r: 2, n: '全聚德', d: '一封录取都没有。你请宿舍吃了顿烤鸭，四月底补申到一所你没听过的学校。后来你很喜欢那里。', if: (s) => !s.f.ending && s.offers.length > 0 && !s.best },
    { id: 'good', pri: 40, r: 1, n: '稳稳落地', d: '不是最亮的那张喜报，但是你自己挑的学校。朋友圈点赞 143 个，创历史新高。', if: (s) => b(s) === 4 || b(s) === 3 },
    { id: 'safe', pri: 38, r: 0, n: '保底真香', d: '你原本只是顺手申了它。去参观那天阳光很好，食堂很好吃，你突然觉得就是这里了。', if: (s) => b(s) === 1 || b(s) === 2 },
    { id: 'evicted', pri: 30, r: 1, n: '宿舍分清零者', d: '你是本届第一个用光宿舍分的人。床位后来住进了一个新生，说晚上总能闻到泡面味。', if: (s) => s.f.evicted },
    { id: 'tofu', pri: 28, r: 1, n: '满分室友', d: '{n}年，宿舍分一分没扣。你的被子至今是新生培训的教学图片。', if: (s) => !s.f.commuter && s.minDorm >= 12 },
    { id: 'milk', pri: 26, r: 1, n: '奶茶首富', d: '你算了一下{n}年的奶茶钱，决定这辈子都不要再算第二次。', if: (s) => (s.n.milk || 0) >= 4 },
    { id: 'party', pri: 24, r: 1, n: '全校都认识你', d: '毕业典礼合影，别人拍了十张，你拍了两百张。', if: (s) => s.soc >= 11 },
    { id: 'happy', pri: 22, r: 1, n: '笑着毕业', d: '回头想想，好像也没有哪天特别了不起，但每天都有人和你一起笑。', if: (s) => s.mood >= 11 },
    { id: 'late', pri: 20, r: 1, n: '迟到艺术家', d: '你累计迟到的时间，够看完一整部《甄嬛传》。', if: (s) => (s.n.late || 0) >= 5 },
    { id: 'clinic', pri: 18, r: 1, n: '校医室 VIP', d: '校医送了你一个保温杯，上面写着：“求你了，睡觉。”', if: (s) => (s.n.sick || 0) >= 3 },
    { id: 'broke', pri: 16, r: 0, n: '两袖清风', d: '毕业时你的余额是 3.50 元，刚好一瓶水。', if: (s) => s.cash <= 1 },
    { id: 'normal', pri: 45, r: 0, n: '普通但完整', d: '没有传说，没有八卦，你就这样认真地过完了{n}年。', if: (s) => b(s) >= 1 && b(s) <= 3 && s.gpa >= 79 && s.gpa <= 90 && s.mood >= 4 && s.mood <= 7 && s.soc >= 4 && s.soc <= 8 },
  ];
})(typeof window === 'undefined' ? globalThis : window);
