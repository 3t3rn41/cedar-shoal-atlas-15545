# 海上来信　2.0 实测记录

[项目入口](../README.md)　·　[需求与操作对照](../docs/VERIFY.md)　·　[试玩评分细则](../docs/PLAYTEST.md)

## 事件与判定

- [原题八项规则](rules.json)
- [离线浏览器八项验收](browser.json)
- [浏览器输入与截图流水](input.json)
- [两潮位 600 条路径](routes.json)
- [四份故障副本](control-checks.json)
- [海上来信八项扩展](expedition.json)
- [小图和键盘六项实操](handling.json)
- [鼠标整程](field-desktop.json)
- [横屏模拟触摸整程](field-touch.json)

各组记录来自新建的隔离上下文。截图保存的是操作当时的原始画布及页面。海浪、飞鸟、云层、鲸群和计时会随渲染时刻变化。两条整程都只点按可见界面。坐标序列使用 1280 × 720 逻辑画幅，横屏按画布实际边界缩放。

## 原题 C01–C08

| 编号 | 画面 |
|---|---|
| C01 | [开发起始场景](C01-starter.png) |
| C01 | [标题](C01-title.png) |
| C01 | [首次出航](C01-start.png) |
| C01 | [航海指南](C01-help.png) |
| C02 | [退潮绕航](C02-east-low.png) |
| C02 | [涨潮直行](C02-east-high.png) |
| C02 | [三处归档](C02-three.png) |
| C03 | [退潮受阻](C03-shoal.png) |
| C03 | [滩上切潮受阻](C03-high.png) |
| C03 | [图幅边界](C03-edge.png) |
| C04 | [空白页](C04-blank.png) |
| C04 | [重读手记](C04-journal.png) |
| C05 | [提前交图](C05-short.png) |
| C06 | [完整航图](C06-chart.png) |
| C06 | [触屏出航](C06-phone.png) |
| C06 | [触屏手记](C06-phone-note.png) |
| C06 | [五处归档](C06-complete.png) |
| C07 | [刷新续航](C07-continued.png) |
| C08 | [重置确认](C08-confirm.png) |

## 操作复核 H01–H06

[大图上提示驶离沙洲](helm-shallows.png)　·　[复述石笛第二轮](helm-flutes.png)

## 启航至终章

| 现场 | 1280 × 720 | 844 × 390 |
|---|---|
| 母港上岸 | [桌面](tour-desktop-pier.png) | [触摸](tour-touch-pier.png) |
| 递送起点 | [桌面](tour-desktop-resident.png) | [触摸](tour-touch-resident.png) |
| 风琴角 · 石笛 | [桌面](tour-desktop-device-0.png) | [触摸](tour-touch-device-0.png) |
| 风琴角栈桥 | [桌面](tour-desktop-isle-0.png) | [触摸](tour-touch-isle-0.png) |
| 旧盐田 · 分卤 | [桌面](tour-desktop-device-2.png) | [触摸](tour-touch-device-2.png) |
| 旧盐田栈桥 | [桌面](tour-desktop-isle-2.png) | [触摸](tour-touch-isle-2.png) |
| 东灯塔 · 光路 | [桌面](tour-desktop-device-3.png) | [触摸](tour-touch-device-3.png) |
| 刻片入手 | [桌面](tour-desktop-seal.png) | [触摸](tour-touch-seal.png) |
| 东灯塔栈桥 | [桌面](tour-desktop-isle-3.png) | [触摸](tour-touch-isle-3.png) |
| 雁尾滩 · 候雁 | [桌面](tour-desktop-device-4.png) | [触摸](tour-touch-device-4.png) |
| 雁尾滩栈桥 | [桌面](tour-desktop-isle-4.png) | [触摸](tour-touch-isle-4.png) |
| 双杉浦 · 水渠 | [桌面](tour-desktop-device-1.png) | [触摸](tour-touch-device-1.png) |
| 双杉浦栈桥 | [桌面](tour-desktop-isle-1.png) | [触摸](tour-touch-isle-1.png) |
| 任务记录 | [桌面](tour-desktop-jobs.png) | [触摸](tour-touch-jobs.png) |
| 船坞全改装 | [桌面](tour-desktop-upgraded.png) | [触摸](tour-touch-upgraded.png) |
| 潜入沉船 | [桌面](tour-desktop-diver.png) | [触摸](tour-touch-diver.png) |
| 带图回浮钟 | [桌面](tour-desktop-salvage.png) | [触摸](tour-touch-salvage.png) |
| 通往回声海沟 | [桌面](tour-desktop-whale-route.png) | [触摸](tour-touch-whale-route.png) |
| 水下相遇 | [桌面](tour-desktop-deep-whales.png) | [触摸](tour-touch-deep-whales.png) |
| 故人归航 | [桌面](tour-desktop-whale.png) | [触摸](tour-touch-whale.png) |
| 终章归档 | [桌面](tour-desktop-true-end.png) | [触摸](tour-touch-true-end.png) |
