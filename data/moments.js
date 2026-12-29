/* 大日子：开学、社团、国际日、期末、暑假、选课、标化、申请、毕业。
   每个日子有好几个版本，选项也从一堆里随机抽几个，所以每次重开都不太一样。
   at 是月份编号：四年制从 -12（Y9 八月）开始，三年制从 0（Y10 八月）开始，34 是毕业。 */
(function (G) {
  const H = (G.HFI = G.HFI || {});
  const four = (s) => s.four, three = (s) => !s.four;
  const offer = (o) => ({ offer: o });
  const M = [];
  /* 同一个日子的多个版本，共用一堆选项 */
  const day = (id, at, base, texts, opts) => texts.forEach((t, i) => M.push(Object.assign({ id: id + i, at, txt: t.txt || t, opts }, base, t.txt ? t : {})));
  const say = (id, at, texts, base) => texts.forEach((t, i) => M.push(Object.assign({ id: id + i, at, big: 1 }, base, t)));

  /* ── 开学 ── */
  say('nine', -12, [
    { txt: '你是四年制，从 Y9 开始。三年制的同学明年才来，你先去知识城替大家探路。', fx: { mood: 1 } },
    { txt: '你是四年制，Y9 新生。别人问你为什么要读四年，你说：“食堂有二十八个窗口，三年吃不完。”', fx: { mood: 1, soc: 1 } },
    { txt: '你是四年制，Y9。开学第一天你在知识城迷路两次，被同一个保安捡到两次。', fx: { soc: 1 } }], { if: four, art: 'gate' });
  say('ten', 0, [
    { txt: '你是三年制，从 Y10 开始。知识城食堂有二十八个窗口，你站在中间转了一圈，第一次在 HFI 感到迷茫，不是因为学习。', fx: { mood: 1 } },
    { txt: '你是三年制，Y10 新生。你向一位学长问路，对方也很客气地向你问路。你们都是新生。', fx: { soc: 1 } },
    { txt: '你是三年制，从 Y10 开始。你坐了很久很久的地铁，久到以为已经出省了。然后广播说：知识城到了。', fx: { mood: 1 } }], { if: three, art: 'gate' });
  say('tenb', 0, [
    { txt: 'Y10，三年制的同学来了。你给他们指路、推荐窗口、警告打印机，终于当了一回老生。', fx: { soc: 2, mood: 1 } },
    { txt: 'Y10，班里来了一半新面孔。有人叫你“学长学姐”，你没纠正，享受了一个星期。', fx: { mood: 2 } }], { if: four });

  /* ── 社团开放日 ── */
  day('club', [-11, 1], { art: 'badge', if: (s) => !s.n.clubday, run: (s) => s.count('clubday') }, [
    '社团开放日。一百一十多个社团同时朝你招手，你手里已经有六张传单和三根棒棒糖。',
    '社团开放日。你只是路过，三分钟后已经被四个社长围住，每个人都说：“我们不一样。”',
    '社团开放日。有人弹琴，有人跳舞，有人在展示一只乌龟。你站在中间，不知道先看哪边。',
  ], [
    { t: '认真选两个', txt: '你选了两个真喜欢的。学长说：“你是今天第一个问我们平时干什么的人。”', fx: { club: 2, act: 2, soc: 1, mood: 1 } },
    { t: '一口气报十二个', k: 'liver', dc: 5, ok: { txt: '每天中午都是例会，你边跑边吃面包，居然撑住了。', fx: { club: 5, act: 3, soc: 2, liver: -2 } }, bad: { txt: '三周后你退了八个。剩下四个是因为找不到退群按钮。', fx: { club: 3, act: 1, liver: -2, mood: -1 } } },
    { t: '自己开一个', k: 'soc', dc: 5, ok: { txt: '你成立了“午睡研究所”。申请表写得过于严谨，批了。首日招新 41 人。', fx: { club: 2, act: 4, soc: 2 }, r: 2 }, bad: { txt: '你成立了一个社团。社长：你。社员：也是你。', fx: { club: 1, act: 1, mood: -1 } } },
    { t: '只拿零食，不留微信', txt: '你逛了三圈，收获一书包零食。全班尊称你为“采购部长”。', fx: { mood: 2, soc: 1 } },
    { t: '跟着最热闹的走', txt: '你稀里糊涂加入了“神人研讨会”。第一次活动后你发现，自己来对了。', fx: { club: 2, soc: 2, mood: 1 } },
    { t: '去看那只乌龟', txt: '爬行研究所。乌龟看了你一眼，慢慢转过身。你当场填了表。', fx: { club: 1, act: 1, mood: 2 }, r: 1 },
    { t: '帮朋友的摊位拉人', k: 'soc', dc: 4, ok: { txt: '你帮别人招了三十个人，最后自己也被招了进去，直接当副社长。', fx: { club: 1, act: 2, soc: 2 } }, bad: { txt: '你拉来的三个人全去了隔壁摊。朋友说没关系，声音很小。', fx: { club: 1, mood: -1 } } },
    { t: '参加海报摊的面试', k: 'brain', dc: 5, ok: { txt: '现场出题，你用十分钟做了一张海报。从此三个社团的海报都归你了。', fx: { club: 2, act: 3 } }, bad: { txt: '你做的海报，大家看完问：“这个是报名表吗？”', fx: { club: 1, mood: -1, soc: 1 } } },
  ]);

  /* ── 彩蛋：骆驼。只有三年制上 Pre-AP English，30% 的人会遇到 ── */
  M.push({ id: 'camel', at: 3, art: 'camel', ask: 'always', r: 3,
    if: (s) => { if (s.four || !s.takes('preap')) return false; if (s.f.camelroll === undefined) s.f.camelroll = s.chance(0.3); return s.f.camelroll; },
    txt: 'Pre-AP English 老师说：“谁能带一只骆驼进教室，加 20 分 extra credit。”全班都笑了，老师没有笑。', opts: [
      { t: '和同学一起弄一只骆驼', set: 'camel', r: 3, txt: '你们凑钱租到一只。上课铃响，骆驼低头走进 514 教室，站在白板前面。老师沉默了十秒，打开 PowerSchool：Pre-AP English，+20。', fx: { gpa: 2.9, soc: 2, mood: 4, cash: -1 } },
      { t: '带一只毛绒骆驼碰碰运气', txt: '老师翻过来看了看标签：“我说的是骆驼，不是棉花。”没有加分，但它从此坐在 514 的讲台上。', fx: { mood: 2 } },
      { t: '当老师在开玩笑', txt: '下课后，隔壁桌很认真地问你：“你知道哪里能租骆驼吗？”', fx: { mood: 1 } },
    ] });

  /* ── 国际日：每次抽到不同的国家 ── */
  const intl = (id, art, txt, opts, extra) => M.push(Object.assign({ id: 'in' + id, at: [-7, 5, 17, 29], art, txt, opts }, extra));
  const win = (txt, fx, r) => ({ txt, fx: Object.assign({ boothwin: 1, soc: 1, mood: 2, act: 1 }, fx), r: r || 1 });
  intl('peru', 'alpaca', '国际日，你们抽到秘鲁。有人提议：“要不租一只羊驼？”全场安静，所有人看向你。', [
    { t: '租！', k: 'cash', dc: 4, ok: win('羊驼成了全场最忙的员工，合影排到了楼梯口。收入全部捐给福利院。', { cash: -1 }, 2), bad: { txt: '羊驼到了。它看了一眼人群，朝校领导的方向吐了一口。你们摊位火了，原因比较复杂。', fx: { soc: 2, mood: -1, cash: -2 } } },
    { t: '找人扮羊驼', k: 'soc', dc: 5, ok: win('两个人扮一只，前腿和后腿意见不合，走出了全场最好笑的一段路。', { soc: 2 }), bad: { txt: '后腿中途去上厕所了。前腿一个人站了二十分钟。', fx: { mood: 1, soc: 1 } } },
    { t: '老老实实卖玉米', txt: '你们卖出了四十根玉米，和零只羊驼。踏实。', fx: { act: 1, mood: 1 } }]);
  intl('korea', 'booth', '国际日，你们抽到韩国。火鸡面、烤肉、爆米花，怎么定价？', [
    { t: '二十五一桶，写上“慈善价”', k: 'soc', dc: 5, ok: win('你喊：“买一份，捐一份爱心！”排队四十分钟。没有人觉得贵，因为真的捐了。'), bad: { txt: '火鸡面太辣，第一位客人咳了五分钟，后面的人看着他，慢慢散了。', fx: { mood: -1, cash: -1 } } },
    { t: '上台念韩语诗', k: 'mood', dc: 5, ok: win('没人听懂，但所有人都鼓掌了。鼓完掌，都来买了烤肉。', {}), bad: { txt: '台下有位真的会韩语的家长。她很温柔地笑了。', fx: { mood: -1, soc: 1 } } },
    { t: '免费试吃', txt: '试吃一百二十份，售出六份。你学会了一个经济学概念，叫做心痛。', fx: { cash: -1, soc: 2, brain: 1 } }]);
  intl('france', 'booth', '国际日，你们抽到法国。答辩老师问：“你们的成本控制方案呢？”', [
    { t: '现场调香水', k: 'brain', dc: 5, ok: win('“DDL 前夜”当场售罄，前调是咖啡，尾调是后悔。', { act: 2 }), bad: { txt: '味道太浓，整条走廊闻起来像一场事故。', fx: { mood: -1, soc: -1 } } },
    { t: '派人扮法棍拉客', k: 'soc', dc: 5, ok: win('法棍绕操场跑了四圈，带回来两百多个客人。TA 至今拒绝谈论那天。', { soc: 2 }), bad: { txt: '没人愿意穿，最后你自己穿了。照片现在还在年级群里。', fx: { soc: 2, mood: -1 } } },
    { t: '卖可颂，便利店进货', txt: '有位家长吃了一口说：“这个味道好熟悉。”你说：“是吗？”', fx: { mood: 1, cash: 1 } }]);
  intl('pak', 'rice', '国际日，你们抽到巴基斯坦。家长群里有人说：“我认识一个烤全羊的师傅。”', [
    { t: '烤！', k: 'cash', dc: 4, ok: win('羊推出来的那一刻，隔壁五个国家同时没有了客人。', { cash: -1 }, 2), bad: { txt: '羊没烤熟，师傅说再等两小时。撤展时，它刚刚好。你们自己吃了。', fx: { mood: 2, cash: -2 } } },
    { t: '太贵了，画一只', txt: '你画的羊，有人说像狗，有人说像云。最后被一个小朋友二十块买走了。', fx: { act: 1, mood: 2, soc: 1 } },
    { t: '负责维持排队秩序', k: 'liver', dc: 4, ok: win('你举着“队尾”的牌子站了三个小时。真正的英雄，手很酸。', { liver: -1 }), bad: { txt: '你举错了牌子，把一整队人带到了厕所门口。', fx: { mood: 1, soc: 1 } } }]);
  intl('egypt', 'ghost', '国际日，你们抽到埃及。预算只剩八十块，和十二卷卫生纸。', [
    { t: '木乃伊体验馆', k: 'brain', dc: 4, ok: win('十块钱缠一次，家长抢着给孩子缠，孩子抢着给老师缠。', {}, 2), bad: { txt: '缠到一半纸用完了。那位客人以半木乃伊的状态逛完了全场。', fx: { soc: 2, mood: 1 } } },
    { t: '用纸箱搭金字塔', k: 'liver', dc: 5, ok: win('金字塔两米高，成了全场集合点：“在塔那里等我。”', { liver: -1 }), bad: { txt: '塌了。你说这是遗迹。', fx: { mood: 1, liver: -1 } } },
    { t: '教大家写象形文字', txt: '有人让你写“上岸”。你画了一只鸟、一条河，和一张成绩单。', fx: { act: 1, soc: 1, mood: 1 } }]);
  intl('iceland', 'booth', '国际日，你们抽到冰岛。全组上网查了一晚上，结论：那里很冷。', [
    { t: '卖冰', k: 'soc', dc: 5, ok: win('“来自冰岛精神的冰。”广州一月二十八度，全场卖空。'), bad: { txt: '冰化了。你们卖了一上午的水。', fx: { mood: -1, cash: -1 } } },
    { t: '布置一间“极光小屋”', k: 'brain', dc: 5, ok: win('一块绿布、两个手电筒、一台风扇。有人在里面坐了二十分钟，说想家。', { act: 2 }), bad: { txt: '停电了。你们改名叫“极夜小屋”。', fx: { mood: 2, act: 1 } } },
    { t: '邀请大家安静地站着', txt: '你们说这是冰岛的社交距离。社恐们排起了长队，互相隔着两米。', fx: { mood: 2, soc: 1 }, r: 1 }]);
  intl('greece', 'booth', '国际日，你们抽到希腊。有人带了烤炉，有人带了床单，没有人带食材。', [
    { t: '床单当长袍，拍照收费', k: 'soc', dc: 4, ok: win('校长披着床单和大家合影，表情非常宙斯。', { soc: 2 }), bad: { txt: '宿管认出了那条床单。', fx: { dorm: -1, mood: 1 } } },
    { t: '冲去校外买食材', k: 'liver', dc: 5, ok: win('十五分钟，你抱着一堆肉和生菜跑回来，摊位活了。', { liver: -1 }), bad: { txt: '你买回来了糖葫芦。大家看着你，你说：“希腊也有水果。”', fx: { mood: 1, cash: -1 } } },
    { t: '给路人讲希腊神话', k: 'brain', dc: 5, ok: win('你讲西西弗斯推石头，讲着讲着，全场学生都哭了。', { brain: 1 }), bad: { txt: '你把宙斯讲成了奥丁。一位 History 老师走了过来。', fx: { mood: -1, brain: 1 } } }]);
  intl('last', 'booth', '最后一次国际日。学弟学妹请你坐镇，桌上摆着代金券和一口你不认识的锅。', [
    { t: '亲自下场吆喝', k: 'soc', dc: 5, ok: win('“高三绝版摊位，明年就没有了！”下午两点，全部卖光。收摊的时候你有点不想走。', { soc: 2 }), bad: { txt: '嗓子哑了，锅糊了。一个小朋友还是买了一份，说：“好吃。”你差点哭出来。', fx: { mood: 1, liver: -1 } } },
    { t: '站远一点，看他们忙', txt: '你看着他们手忙脚乱，和当年的你一模一样。', fx: { mood: 2, soc: 1 } },
    { t: '去拍卖会举一次牌', if: (s) => s.cash >= 5, txt: '你举牌拍下一幅画，画里是奥翔楼。它后来一直挂在你大学宿舍。', fx: { mood: 3, act: 1, cash: -2 }, r: 2 }], { if: (s) => s.m === 29, w: 5 });

  /* ── 期末 ── */
  day('final', [-2, 10, 22], { art: 'exam', rep: true }, [
    '期末周。六门 Sum 排在四天里。你看着日历，日历也看着你。',
    '期末。自习室坐满了，走廊坐满了，连打印机旁边都坐满了。',
    '期末前一天，老师说：“No pressure.” 大家都笑了，笑得很苦。',
  ], [
    { t: '通宵', k: 'liver', dc: 5, ok: { txt: '凌晨四点，走廊里坐了一排人，都在背书，没人说话。那个画面你记了很久。', fx: { gpa: 2, liver: -2, soc: 1 } }, bad: { txt: '你通宵复习完了，然后在考场上睡着了。梦里你答得特别好。', fx: { gpa: -2, liver: -3, mood: -1 } } },
    { t: '抓重点，按时睡', k: 'brain', dc: 5, ok: { txt: '你压中了两道大题。走出考场时，你努力控制着自己的表情。', fx: { gpa: 1.5, mood: 1 } }, bad: { txt: '重点是抓了，老师没往那边出。', fx: { gpa: -1, mood: -1 } } },
    { t: '抱学霸大腿', k: 'soc', dc: 5, ok: { txt: '学霸在空教室给十二个人讲了一晚上。你带的奶茶，TA 说是整晚最重要的贡献。', fx: { gpa: 1.5, soc: 1, buddy: 1, cash: -1 } }, bad: { txt: '学霸说：“我也没复习。”你信了。', fx: { gpa: -1, mood: -1 } } },
    { t: '每门都去 Office Hour', k: 'soc', dc: 5, ok: { txt: '老师看到你已经会自动挪椅子了。最后一次，TA 说：“You\'re ready.”', fx: { gpa: 2.5, soc: 1, liver: -1 } }, bad: { txt: '排队的人从办公室排到楼梯口。轮到你时，上课铃响了。', fx: { gpa: -0.5, liver: -1 } } },
    { t: '硬刷二十套卷子', k: 'liver', dc: 6, ok: { txt: '笔芯用掉五根。看到第三题时，你差点喊出它的名字。', fx: { gpa: 2.5, liver: -2 } }, bad: { txt: '刷到第十一套，你开始和卷子说话。', fx: { gpa: -1, liver: -3, mood: -1 } } },
    { t: '相信平时的自己', k: 'brain', dc: 6, ok: { txt: '平时的你没有辜负你。', fx: { gpa: 1.5, mood: 2 } }, bad: { txt: '平时的你把锅甩回来了。', fx: { gpa: -2, mood: -1 } } },
    { t: '把知识点编成歌', k: 'mood', dc: 5, ok: { txt: '考场上有四个人在小声哼同一首歌。你知道，它传开了。', fx: { gpa: 2, soc: 1 }, r: 1 }, bad: { txt: '旋律记住了，歌词没记住。', fx: { gpa: -1, mood: 1 } } },
    { t: '整理一份完美笔记', k: 'liver', dc: 4, ok: { txt: '你用了七种颜色。隔壁班有人出价两杯奶茶买复印件。', fx: { gpa: 1.5, soc: 1, milk: 1 } }, bad: { txt: '你用了七种颜色，用掉了整个晚上，还没开始背。', fx: { gpa: -1, liver: -1 } } },
  ]);
  M.push({ id: 'gobi', at: [-2, 10, 22], art: 'sun', w: 1.2, txt: '六月，学校组织戈壁徒步，几十公里，没有外卖，没有 Wi‑Fi。', opts: [
    { t: '去！', k: 'liver', dc: 5, ok: { txt: '最后五公里你和队友互相拽着走。晚上抬头，银河就在头顶，没有人想起 GPA。', fx: { act: 3, mood: 4, soc: 2, liver: -1 }, r: 2 }, bad: { txt: '第一天脚底起了三个水泡，你是被队友唱着歌架到终点的。但你到了。', fx: { act: 2, mood: 2, soc: 2, liver: -2 } } },
    { t: '在朋友圈云徒步', txt: '你给每一张照片都点了赞，手指走了三万步。', fx: { mood: 1, liver: 1 } },
    { t: '负责队里的歌单', txt: '你准备了六个小时的歌，没有信号，一首都没放出来。最后全队一起唱，唱得比歌单好。', fx: { soc: 2, mood: 2, act: 1 } },
    { t: '背上所有人的零食', k: 'liver', dc: 6, ok: { txt: '你的包十五公斤，全队的士气都在里面。第三天你成了队长。', fx: { act: 3, soc: 3, liver: -1 }, r: 1 }, bad: { txt: '第一个休息点，你就用“减重”的理由把零食吃完了。', fx: { mood: 2, soc: 1 } } }] });

  /* ── 暑假 ── */
  day('summer', [-1, 11], { art: 'sun', rep: true }, [
    '暑假。朋友圈已经有人在晒夏校定位了。', '暑假第一天，你睡到中午，醒来看到三个人在群里问：“你们暑假卷什么？”',
    '暑假。妈妈问你有什么计划，你说正在计划。',
  ], [
    { t: '去夏校', if: (s) => s.cash >= 4, txt: '三周。你学会了自己洗衣服、自己倒时差，还交到一个每天跟你抢微波炉的室友。', fx: { act: 3, soc: 1, brain: 1, cash: -3 } },
    { t: '搞科研', k: 'brain', dc: 6, ok: { txt: '你给一百七十份土壤样本贴了标签。论文致谢里有你的名字，拼对了。', fx: { act: 4, brain: 1, liver: -1 }, r: 1 }, bad: { txt: '导师回复：“Interesting.” 你查了一晚上，这到底是不是夸奖。', fx: { act: 1, mood: -1 } } },
    { t: '去支教', txt: '小朋友问你：“高中好玩吗？”你想了想，说好玩。说完发现是真的。', fx: { act: 2, mood: 2, soc: 1 } },
    { t: '睡觉', txt: '你睡到了八月。出关那天，头发长了，人也平静了。', fx: { liver: 4, mood: 3, gpa: -0.5 } },
    { t: '打工', txt: '你在奶茶店摇了一个月奶茶，手臂粗了一圈，发誓再也不点“去冰加冰”。', fx: { cash: 3, liver: 1, act: 1, milk: 1 } },
    { t: '打游戏上分', k: 'liver', dc: 4, ok: { txt: '你打到了历史最高段位。开学后没人问你暑假读了什么书，都来问你怎么上分。', fx: { soc: 2, mood: 3, liver: -1 } }, bad: { txt: '你连跪了一个暑假。GPA 刺客看了都沉默。', fx: { mood: -2, liver: -1 } } },
    { t: '学车、学琴、学做饭', txt: '学车太小不让报名，学琴邻居不同意，做饭成功了。你现在会做一道番茄炒蛋。', fx: { act: 1, mood: 2 } },
    { t: '拍一部短片', k: 'soc', dc: 5, ok: { txt: '主角是你家楼下的路灯。在电影社放映那天，有人看哭了。', fx: { act: 3, soc: 1, essay: 1 }, r: 1 }, bad: { txt: '拍了四十小时素材，剪出来三十秒，其中十秒是手指。', fx: { act: 1, mood: 1 } } },
    { t: '刷完明年的课', k: 'liver', dc: 6, ok: { txt: '开学后老师讲第一章，你点头。讲到第八章，你还在点头。', fx: { brain: 2, gpa: 1.5, liver: -2 } }, bad: { txt: '你刷完了第一章。每次打开书，都是第一章。', fx: { brain: 1, mood: -1 } } },
    { t: '和朋友去旅行', if: (s) => s.cash >= 3, txt: '你们赶错了车，住错了酒店，拍了四百张照片。这是你整个高中最好的一个星期。', fx: { mood: 4, soc: 2, buddy: 2, cash: -2 }, r: 1 },
  ]);

  /* ── 搬去石牌 + 选课 ── */
  const move = (s) => [s.land(s.pick([
    { txt: 'Y11，整个年级搬到石牌校区。奥翔楼比照片里窄，也没有电梯。你抬头看了一眼，心想：就这？后来你会很想念这句“就这”。', fx: { mood: 1 } },
    { txt: 'Y11，你搬到了石牌。奥翔楼没有电梯，你抱着一整箱书爬楼，每一层都有人对你说加油。', fx: { liver: -1, soc: 1 } },
    { txt: 'Y11，告别知识城的二十八个窗口，你来到石牌。第一天中午走出后门，你闻到了卤肉饭，立刻原谅了一切。', fx: { mood: 2, lrf: 1 } },
    { txt: 'Y11，你搬到石牌。知识城有电梯，奥翔楼没有。开学第一周，你失去了两公斤和一部分尊严。', fx: { liver: 1 } },
    { txt: 'Y11，搬家大巴开进石牌。你在知识城攒了一整年的东西，用了三个箱子和两个朋友。', fx: { buddy: 1, soc: 1 } },
    { txt: 'Y11，石牌。晚自习终于可以自己挑地方坐了，你花了整整一晚挑地方。', fx: { mood: 1 } },
    { txt: 'Y11，你来到石牌。出门就是地铁，走路就有奶茶。你突然理解了什么叫进城。', fx: { mood: 2, milk: 1 } }]))];
  day('course', 12, { art: 'book', pre: move, ask: 'always' }, [
    '选课系统九点开放。八点五十九分，全年级的呼吸都停了。', '从今天起走班制，课表自己定。你盯着选课单，像在看菜单，只是每道菜都会咬人。',
    '学长递给你一张纸，写着哪些课是坑。背面还有字：“其实都是。”', '选课。AP 有二十多门，一天只有二十四小时。你先算了一下睡觉的部分，然后把它划掉了。',
    '你想只选理科，选课单不同意：English 和 Math 每年都要，Social Science、Science、Arts 一个都不能少。这叫全面发展。', '你想彻底告别数学。选课单说，Math 每年都要上。你和数学对视了一眼，谁也没说话。',
    '选课指导问你将来想学什么。你说还没想好。TA 说：“那今天想一下，三点截止。”',
  ], (s) => H.planOpts(s, 11));

  /* ── SAT ── */
  const base = (s) => 1148 + Math.min(s.brain, 12) * 30 + Math.min(s.liver, 10) * 8 + (s.has('lang') ? 90 : 0);
  const go = (s, add) => { s.sat = H.clamp(Math.round((base(s) + add + (s.r() - 0.5) * 90) / 10) * 10, 900, 1580); };
  const line = (s) => (s.sat >= 1500 ? `出分：${s.sat}。你把手机递给同桌确认了三遍。` : s.sat >= 1350 ? `出分：${s.sat}。还行，但“还行”在 HFI 是一个很复杂的词。` : `出分：${s.sat}。你安慰自己，这只是第一次。`);
  const sat = (add, story) => ({ txt: (s) => { go(s, add); return story + line(s); }, fx: (s) => ({ mood: s.sat >= 1500 ? 2 : s.sat >= 1350 ? 0 : -1 }) });
  day('sat', 15, { art: 'exam' }, [
    '第一次 SAT。大家一起坐车去香港，一半人在背单词，另一半人在吃鸡蛋仔。', '第一次 SAT，考场在香港。你带了护照、电脑、充电线，和一颗不太稳定的心。',
    '第一次 SAT。过关的时候，你听到身后有人在背“ubiquitous”，前面也有人在背“ubiquitous”。',
  ], [
    Object.assign({ t: '车上再背两百个词' }, sat(30, '有三个真的考到了。')), Object.assign({ t: '睡一觉，保存实力' }, sat(10, '你睡得很香，醒来时已经到了，比谁都精神。')),
    Object.assign({ t: '先吃碗云吞面' }, { out: [Object.assign({ w: 3 }, sat(45, '吃饱了，手不抖了。')), Object.assign({ w: 1 }, sat(-60, '面很好吃，肚子不太同意，你在厕所度过了半个阅读。'))] }),
    Object.assign({ t: '和朋友互相抽查' }, sat(25, '你们互相抽到了最难的那几个，笑到同车人回头。')), Object.assign({ t: '反复检查证件' }, sat(0, '你检查了十四遍证件，一遍单词都没看。')),
    Object.assign({ t: '听一首固定的幸运歌' }, sat(20, '考 Math 时那首歌一直在脑子里循环，好在节奏对得上。')),
  ]);
  day('satb', 19, { art: 'exam' }, [(s) => `SAT 报名又开了。你现在是 ${s.sat}。`, (s) => `有人又涨了一百分。你看看自己的 ${s.sat}，再看看日历。`], [
    { t: '再考一次', k: 'liver', dc: 4, ok: { txt: '刷完了所有真题，连错题本都有了错题本。涨了！', fx: { sat: 70, liver: -2, mood: 1 } }, bad: { txt: '分数还降了二十。你盯着屏幕，怀疑它认错人了。幸好可以拼分。', fx: { liver: -2, mood: -2, sat: 10 } } },
    { t: '报冲刺班', if: (s) => s.cash >= 4, txt: '老师说：“同学们，排除法。”很贵，学会了排除法。', fx: { sat: 60, cash: -3, liver: -1 } },
    { t: '够了，去搞活动', txt: '“标化不够，活动来凑。”你把这句学长名言设成了桌面。', fx: { act: 3, mood: 1 } },
    { t: '和朋友组队刷题', k: 'soc', dc: 4, ok: { txt: '你们规定错一题请一杯奶茶。一个月后分涨了，人也胖了。', fx: { sat: 60, milk: 2, buddy: 1, cash: -1 } }, bad: { txt: '你们规定错一题请一杯奶茶。最后只记得奶茶。', fx: { milk: 2, mood: 2, cash: -1 } } },
    { t: '每天只背十个词', k: 'mood', dc: 5, ok: { txt: '你真的坚持下来了。这比分数更让人害怕。', fx: { sat: 60, mood: 1 }, r: 1 }, bad: { txt: '坚持了十天，一共背了一百个，忘了九十个。', fx: { sat: 10 } } },
  ]);
  day('satc', 24, { art: 'exam', if: (s) => s.sat < 1500 }, [(s) => `Y12 开学。SAT ${s.sat}，还剩最后一场像样的机会。`, (s) => `Y12 第一周，黑板上写着倒计时。你的 SAT 停在 ${s.sat}。`], [
    { t: '最后一战', k: 'brain', dc: 5, ok: { txt: '走出考场时你就知道，这次成了。', fx: { sat: 80, mood: 2, liver: -1 } }, bad: { txt: '纹丝不动。这个分数大概是你的本命。', fx: { mood: -1, liver: -2 } } },
    { t: 'Test optional，再见', txt: '你把词汇书送给了学弟。他接过去的样子，像接过一块砖。', fx: { mood: 3, liver: 1, soc: 1 } },
    { t: '换 ACT 试试', k: 'liver', dc: 5, ok: { txt: '你发现自己是个 ACT 型的人。早两年知道就好了。', fx: { sat: 70, liver: -1, mood: 1 } }, bad: { txt: '科学部分做到一半，你开始怀疑科学。', fx: { mood: -1, liver: -1 } } },
    { t: '带着护身符去考', txt: '护身符是学长传下来的一支笔。考完你发现，它没水了，而你全程用的是机考。', fx: { sat: 30, mood: 2 }, r: 1 },
    { t: '转头死磕文书', txt: '你想通了：分数是数字，文书才是人。然后你盯着空白文档坐了一晚上。', fx: { essay: 2, liver: -1 } },
  ]);
  say('senior', 24, [
    { txt: 'Y12 开学，标化已下车。你走进小蓝屋，坐下，翘起腿，感受到了几道复杂的目光。', fx: { mood: 3 } },
    { txt: 'Y12 开学。别人在背单词，你在给别人的单词本画插图。', fx: { mood: 2, soc: 1 } }], { if: (s) => s.sat >= 1500 });

  /* ── 托福 ── */
  const tf = (a, b) => (s) => { s.toefl = H.clamp(Math.round(92.5 + Math.min(s.brain, 12) * 2 + Math.min(s.liver, 10) * 0.5 + (s.has('lang') ? 6 : 0) + (s.r() - 0.5) * 12), 78, 119); return `${a}托福出分：${s.toefl}。${s.toefl >= 108 ? b[0] : s.toefl >= 100 ? b[1] : b[2]}`; };
  say('toefl', 13, [
    { txt: tf('', ['你截了图，又觉得发出去太张扬，于是只发给了十二个人。', '过百了。你把背词 App 卸载，十分钟后又装了回来，SAT 还要用。', '离目标差一点点。你又约了一场，考位在另一个城市。']), fx: { brain: 1 } },
    { txt: tf('口语考试时，隔壁的人在大声描述自己的家乡，你听得入了神。', ['看来入神也没耽误。', '还行，至少你现在很了解 TA 的家乡。', '下次，你决定先描述自己的家乡。']), fx: { mood: 1 } },
    { txt: tf('听力部分，教授讲了四分钟蜜蜂。', ['你现在是半个蜜蜂专家。', '蜜蜂给了你一条活路。', '你和蜜蜂还需要互相了解。']), fx: { brain: 1 } }], { art: 'exam' });

  /* ── AP ── */
  const apName = (s) => s.pick((s.courses[s.year] || []).map((x) => H.courses[x.id]).filter((c) => c.lv === 'ap')).n;
  const hasAp = (s) => (s.courses[s.year] || []).some((x) => H.courses[x.id].lv === 'ap');
  say('ap', [9, 21], [
    { txt: (s) => `五月，${apName(s)} 大考。你提前二十分钟写完，盯着窗外那棵树，觉得人生不过如此。`, fx: { mood: 1, gpa: 0.4 } },
    { txt: (s) => `五月，${apName(s)} 大考。你点 Submit 的手比心跳还稳，虽然内容主要靠缘分。`, fx: { mood: 1 } },
    { txt: (s) => `五月，${apName(s)} 考场，前面的同学翻页的速度，让你怀疑你们不是同一张卷子。`, fx: { mood: -1, brain: 1 } },
    { txt: '五月，最后一门 AP 收卷，全年级同时把书放下。那声音很大，像下雨。', fx: { mood: 2 } },
    { txt: (s) => `五月，考 ${apName(s)} 的前一晚，你终于看懂了第一章。你很欣慰，还剩八章。`, fx: { brain: 1, liver: -1 } }], { if: hasAp });

  /* ── 文书 ── */
  day('essay', 23, { art: 'letter' }, [
    '暑假，主文书。文档标题：“Common App final final v3 真的最终版”。', '暑假，主文书。老师说：“写你自己。”你突然发现，你跟自己不太熟。',
    '暑假，主文书。空白文档，光标一闪一闪，像在催你。',
  ], [
    { t: '写奶奶', out: [{ w: 2, txt: '写到一半你给奶奶打了个电话，聊了一小时。文书没写完，但你知道该怎么写了。', fx: { essay: 4, mood: 2 } }, { w: 1, txt: '指导老师看完说很感动，然后说今天已经看了四个奶奶。', fx: { essay: 1, mood: -1 } }] },
    { t: '写后门的卤肉饭', k: 'mood', dc: 5, ok: { txt: '650 个词，写一碗饭怎么撑起一个人的高中。招生官批注：“Now I\'m hungry.”', fx: { essay: 5, lrf: 1, mood: 1 }, r: 2 }, bad: { txt: '写成了美食点评。四星，扣一星因为没有座位。', fx: { essay: 1, lrf: 1 } } },
    { t: '写一次失败', k: 'brain', dc: 6, ok: { txt: '你删掉了所有大词。留下来的那几句，念出声的时候有点哽咽。', fx: { essay: 4, brain: 1 } }, bad: { txt: '你想写一次失败，失败了。', fx: { essay: 1, mood: -2 } } },
    { t: '让 AI 先来一稿', out: [{ w: 2, txt: 'AI 写：“这段经历教会了我坚韧。”你删到只剩一个逗号，然后自己重写了一篇，还不错。', fx: { essay: 2, liver: -1 } }, { w: 1, txt: '老师看了第一段就把文档关了：“你去跟你自己聊聊，再来。”', fx: { essay: -1, mood: -1 } }] },
    { t: '写打印机', k: 'brain', dc: 5, ok: { txt: '你写自己怎么和一台坏打印机相处。它卡纸，你学会等。这是你写过最好的东西。', fx: { essay: 5, printer: 1 }, r: 2 }, bad: { txt: '写完要打印，打印机不肯印。它可能读了。', fx: { essay: 1, printer: 1, mood: 1 } } },
    { t: '写两个校区之间的路', k: 'mood', dc: 5, ok: { txt: '从知识城到石牌，你写窗外的变化，写着写着，发现自己也变了。', fx: { essay: 4, mood: 1 }, r: 1 }, bad: { txt: '写成了地铁线路图。非常准确。', fx: { essay: 1 } } },
    { t: '写凌晨三点的宿舍', k: 'liver', dc: 5, ok: { txt: '你写室友的呼吸声、一盏台灯，和一句没说出口的“你也还没睡啊”。', fx: { essay: 4, buddy: 1, liver: -1 } }, bad: { txt: '为了找感觉，你熬到了凌晨三点。感觉没来，困意来了。', fx: { essay: 1, liver: -2 } } },
    { t: '写自己为什么话少', txt: '第一稿只有八个词。老师说：“很有力量，但要再多一点点。”', fx: { essay: 3, mood: 1 } },
  ]);

  /* ── 申请 ── */
  day('list', 25, { art: 'list' }, ['升学指导把椅子拉近了一点：“我们来聊聊你的选校单。”你坐直了。', '选校单。你打开表格，第一列是学校，第二列是理由。第二列全是空的。'], [
    { t: '全冲名校', set: 'lotto', aw: 0.6, txt: '老师看着单子沉默了十秒：“我尊重你的梦想。要不要加一所保底？”你说不用。', fx: { mood: 1 } },
    { t: '冲、主、稳各几所', set: 'balance', aw: 1.6, txt: '表格配色都调好了。老师说这是今天最让 TA 舒心的一份。', fx: { mood: 1 } },
    { t: '海投', set: 'flood', k: 'liver', dc: 5, ok: { txt: '四十六篇小文书，你写到能背出每所学校的校训。', fx: { liver: -3, essay: 1 } }, bad: { txt: '你在给 A 校的 Why School 里写了 B 校的名字，提交后才发现。', fx: { liver: -3, essay: -2, mood: -1 } } },
    { t: '按食堂好不好吃来选', set: 'balance', txt: '你看了三十所大学的食堂测评。老师听完，说这是今年最有逻辑的选校理由。', fx: { mood: 2 }, r: 1 },
    { t: '按天气选', set: 'balance', txt: '你只选冬天能穿短袖的地方，最后又加了一所在雪地里的，因为图书馆很美。', fx: { mood: 1 } },
  ]);
  day('ed', 26, { art: 'letter', ask: 'always', n: 4 }, [
    '十月。ED 只能选一所，录了就必须去。全宿舍都在问同一个问题：“你 E 哪？”', '十一月一号之前，你要交出一个名字。ED，选谁？',
    'ED 截止前一晚，大家突然都很有礼貌，谁也不先说自己 E 哪。你呢？',
  ], (s) => {
    const nm = (t) => s.school(t, true), mk = (t, tag, list) => { const n = nm(t); return Object.assign({ t: `${tag}：${n}`, run: (x) => { x.f['ed' + t] = 1; x.edName = n; } }, H.pick(list, s.r)); };
    return [
      mk(5, '冲梦校', [{ txt: '点下提交的那一刻，宿舍有人放了《好运来》。', fx: { mood: 1 } }, { txt: '你把它的校徽设成了壁纸，又怕不吉利，换掉，又换回来。', fx: { mood: 1 } }]),
      mk(4, '够一够', [{ txt: '你检查到第十二遍，发现还有一个 typo。改完，提交，关电脑，发呆。', fx: { liver: -1 } }, { txt: '交完那天晚上，你做梦在它的校园里迷路，还挺开心。', fx: { mood: 1 } }]),
      mk(3, '求稳', [{ txt: '你说：“我只想过一个快乐的圣诞节。”没有人笑你，大家都很羡慕。', fx: { mood: 1 } }, { txt: '提交完，你去后门吃了碗卤肉饭，加了两个蛋。', fx: { mood: 1, lrf: 1 } }]),
      Object.assign({ t: '不 E，全看 RD', set: 'noed' }, H.pick([{ txt: '你说要“保留选择权”。听起来很成熟，其实是选不出来。', fx: {} }, { txt: '你对着三个名字扔了十次骰子，最后把骰子收起来了。', fx: { mood: 1 } }], s.r)),
    ];
  });
  const edTier = (s) => (s.f.ed5 ? 5 : s.f.ed4 ? 4 : 3);
  M.push({ id: 'edyes', at: 28, art: 'letter', if: (s) => !s.f.noed,
    pre: (s) => { const o = s.send(edTier(s), 'ED', 9, s.edName); if (o.res === 'wl') o.res = 'df'; if (o.res === 'in') s.f.edin = s.f.ed1in = 1; return [offer(o)]; },
    txt: (s) => s.pick(s.f.edin ? ['ED 放榜。彩带从屏幕上落下来，隔壁宿舍先尖叫了，比你还快。', 'ED 放榜。你点开邮件，读了三遍，然后把手机递给室友：“你帮我读。”', 'ED 放榜。你在后门排队时点开的，老板问你怎么哭了，你说：“加个蛋。”']
      : s.offers[0].res === 'df' ? ['ED 放榜。Deferred，挪到 RD 再看。它没说不要你，它说再等等。', 'ED 放榜。Deferred。你查了词典，确认这不是拒绝，也不是别的什么。'] : ['ED 放榜。你读完第一句“We regret”，后面的字就都不认识了。', 'ED 放榜。没有彩带。你把页面关掉，又打开，还是没有。']),
    opts: (s) => (s.f.edin ? [
      { t: '发朋友圈', k: 'soc', dc: 3, ok: { txt: '点赞 286。初中班主任、小区保安、好久没说话的同学，全来了。', fx: { mood: 4, soc: 1 } }, bad: { txt: '发完才看到，对面床的同学刚把帘子拉上。你删了动态，去给 TA 买了杯奶茶。', fx: { mood: 2, soc: 2, cash: -1 } } },
      { t: '先陪还没放榜的朋友', txt: '你什么都没说，坐到 TA 旁边一起刷 portal。TA 后来说，这是申请季最暖的一刻。', fx: { mood: 3, soc: 3, buddy: 1 }, r: 1 },
      { t: '打电话回家', txt: '电话那头安静了很久，然后你听到爸爸在喊妈妈，声音是抖的。', fx: { mood: 5 } },
      { t: '睡一觉', txt: '你睡了十四个小时。这是一年来第一次，没有梦到 portal。', fx: { liver: 4, mood: 2 } }] : [
      { t: '擦干眼泪，投 ED2', set: 'ed2', aw: 2.2, txt: '哭了二十分钟，吃了一碗卤肉饭，然后打开了下一份申请表。', fx: { mood: -1, lrf: 1, essay: 1 } },
      { t: '不赌了，专心 RD', txt: '你把 ED 那个文件夹拖进了归档。还有十几篇小文书要写。', fx: { essay: 2, liver: -1, mood: -1 } },
      { t: '和室友一起骂招生官', txt: '骂了一个小时，你们笑了出来。第二天，两个人都投了 ED2。', set: 'ed2', fx: { mood: 1, buddy: 1 } }]) });
  say('noedres', 28, [
    { txt: '十二月，别人放榜，你当观众。你学会了一个新表情：真心祝福，且毫无破绽。', fx: { soc: 1, essay: 1, mood: -1 } },
    { txt: '十二月，宿舍里有人笑有人哭。你负责两边都抱一抱。', fx: { soc: 2, buddy: 1 } }], { if: (s) => s.f.noed });
  M.push({ id: 'ed2res', at: 30, big: 1, if: (s) => s.f.ed2 && !s.f.edin, art: 'letter',
    pre: (s) => { const o = s.send(s.f.ed5 ? 4 : 3, 'ED2', 6); if (o.res === 'wl') o.res = 'no'; if (o.res === 'in') { s.f.edin = 1; s.offers.forEach((q) => { if (q !== o && q.res === 'df') q.res = 'wd'; }); } return [offer(o)]; },
    txt: (s) => s.pick(s.f.edin ? ['ED2 放榜。你在便利店门口点开的，把关东煮打翻了。值得。', 'ED2 放榜。你盯着“Congratulations”看了很久，怕它变。'] : ['ED2 放榜。你已经练出来了，看完关掉，继续吃饭。只是那顿饭有点咸。', 'ED2 放榜。又是“We regret”。你帮它改了一个逗号。']), fx: (s) => (s.f.edin ? { mood: 5 } : { mood: -2 }) });
  M.push({ id: 'rd', at: 31, art: 'letter', if: (s) => !s.f.edin,
    pre: (s) => {
      const plan = s.f.lotto ? [5, 5, 5, 4, 4, 4] : s.f.flood ? [5, 5, 4, 4, 3, 3, 2, 2, 1] : [5, 4, 4, 3, 3, 2, 1];
      const deferred = s.offers.filter((o) => o.res === 'df');
      deferred.forEach((o) => (o.res = s.applyTo(o.tier) === 'in' ? 'in' : 'no'));
      return [...deferred.map((o) => offer(o)), ...plan.map((t) => offer(s.send(t, 'RD', 0)))];
    },
    txt: (s) => { const n = s.offers.filter((o) => o.res === 'in').length, w = s.offers.filter((o) => o.res === 'wl').length; return `RD 放榜周。邮箱一响，整个宿舍都在抖。录取 ${n} 所，waitlist ${w} 所。` + (n ? '' : '你把手机扣在桌上，过了很久才翻过来。'); },
    opts: (s) => [
      { t: '给 waitlist 写 love letter', aw: s.best ? 1 : 6, if: (x) => x.offers.some((o) => o.res === 'wl'), p: (x) => 0.12 + x.essay * 0.025 + x.luck * 0.02, ok: { txt: '五月的一个凌晨，邮件来了：“A spot has opened.” 恨海情天，终成眷属。', fx: { mood: 5 }, r: 3, run: (x) => { const o = x.offers.filter((q) => q.res === 'wl').sort((a, b) => b.tier - a.tier)[0]; o.res = 'in'; o.wl = 1; } }, bad: { txt: '你写得很真。对方回了一封自动邮件，也很真。', fx: { mood: -1 } } },
      { t: '请全宿舍吃一顿', txt: '一屋子人，两只烤鸭。没人提学校的名字，你们聊了一晚上刚入学时的糗事。', fx: { mood: 3, soc: 2, cash: -2, buddy: 1 } },
      { t: '一个人去操场走走', txt: '走到第七圈，你突然发现，这{n}年其实不是为了那一封邮件。', fx: { mood: 2, liver: 1 } },
      { t: '把所有邮件打印出来', txt: '打印机这次一张都没卡。你觉得它懂。', fx: { mood: 2, printer: 1 }, r: 1 }] });
  say('rdchill', 31, [
    { txt: '三月，别人 RD 放榜，你负责递纸巾和奶茶，比自己申请的时候还累。', fx: { soc: 2, mood: 1, cash: -1, milk: 1 } },
    { txt: '三月，你已经下车。有人问你最近在忙什么，你说：“在学习怎么休息。”', fx: { mood: 2, liver: 2 } }], { if: (s) => s.f.edin });

  /* ── 毕业 ── */
  say('grad', 34, [
    { txt: '毕业典礼。校长念到你名字时顿了一下，念对了。你走上台，{n}年一下子就过去了。', fx: { mood: 2 } },
    { txt: '毕业那天，你把卤肉饭吃到了最后一粒米。奥翔楼的灯一层一层灭掉，最后灭的是 iStudy。', fx: { mood: 2, lrf: 1 } },
    { txt: '拍完毕业照，大家说“随时再聚”。你们都知道没那么随时，所以又多拍了两百张。', fx: { mood: 1, soc: 1 } },
    { txt: '毕业典礼上，你把帽子扔得太高，挂在了树上。明年的学弟学妹会看到它。', fx: { mood: 2 } },
    { txt: '毕业那天，你最后一次爬完奥翔楼的楼梯。这次你没有喘，走得很慢。', fx: { mood: 2, liver: 1 } },
    { txt: '毕业典礼，全场都在哭，只有你在笑。回到宿舍看到空了的床，你也哭了。', fx: { mood: 1, buddy: 1 } }], { art: 'cap' });
  M.push({ id: 'maker', at: 34, big: 1, w: 0.6, r: 3, if: (s) => s.mood >= 6 && (s.n.club || 0) >= 2 && s.runs >= 3, art: 'cap', txt: '毕业典礼散场，你最后一个走。你突然想：要是能重开一次就好了。于是你真的打开了电脑。', fx: { mood: 3 }, set: 'maker' });

  H.moments = M;
})(typeof window === 'undefined' ? globalThis : window);
