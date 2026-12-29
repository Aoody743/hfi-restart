# HFI重开模拟器

在 HFI 重开一次。抽天赋、涂点数，然后看着三年或者四年自己过去：选课、宿舍、国际日、AP、申请季，和后门的卤肉饭。

**[开始玩](https://aoody743.github.io/hfi-restart/)**

- 一局大约一分钟，自动播放，中间只有几个选择
- 三年制和四年制是两套课表：三年制 Y10 上 Pre-AP English；四年制上 Year 9、Year 10 English Literature 和 Introduction to History
- 选课要全面：English 和 Math 每年都要上，社科、理科、艺术一个都不能少
- 有些课只有 Pass / Fail，不算 GPA（名单在 `data/courses.js` 的 `H.PF`）
- 三百多个事件，三十一种结局

和学校官方无关；人物都是虚构的；玩法灵感来自《人生重开模拟器》。

## 改内容

不需要安装任何东西，用浏览器打开 `index.html` 就能玩。

| 想改什么 | 在哪里 |
| --- | --- |
| 课程和选课规则 | `data/courses.js` |
| 开学、国际日、申请等大日子 | `data/moments.js` |
| 日常小事和选择题 | `data/events.js` |
| 天赋和人设 | `data/talents.js` |
| 结局 | `data/endings.js` |
| 人物和插画 | `js/art.js` |

改完运行 `node test/check.js`，它会跑几千局，检查有没有不合理的事（比如 Y12 转学）。推到 `main` 以后网站会自动更新。

`node build.js` 可以生成一个单独的网页文件，直接发给同学。
