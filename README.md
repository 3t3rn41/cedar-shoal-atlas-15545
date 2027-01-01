# 浅湾图志 · 海上来信

**Cocos2d-HTML5 2.2.2　｜　中文开放世界探索开发题　｜　中等　｜　2.0**

![南风号与港灯](evidence/C01-title.png)

七年前失踪的领航员寄来一封信。清晨六点四十五分，你把旧海图压在罗盘下，解开缆绳。第一站由你决定。

**[启动参考成品](game/index.html)　·　[开发题面](docs/BRIEF.md)　·　[打开起始工程](starter/index.html)　·　[验收与复跑](docs/VERIFY.md)　·　[试玩评分单](docs/PLAYTEST.md)**

## 现在就玩

解压整个 ShoalAtlas 目录，用 Chromium 140 打开 `game/index.html`。自带 Cocos 和程序绘制素材，离线即可游玩。网页仓库的文件预览只显示源码，请在本机打开解压后的 HTML。建议使用桌面或横屏窗口，保留同一路径和浏览器的站点存储。

**短航程**　按 Enter 扬帆。按 M，在大图上依次点选三处不同的观测站，每次抵达后按 E 测绘。回母港按 E 交图。站点的顺序、是否等潮、沿途要不要上岸都由你决定。想看五岛结局，在交图前把五份手记收齐。

**追寻来信**　先在母港按 Q 登岸，点击栈桥上方的委托路标，向时叔领取一盒簧片。沿途拜访居民、修海标、搜寻岸上的遗物和沉船残图。想探索完整剧情，请先去回声海沟，最后再回母港交图。交图会结束本次航程。

![母港栈桥](evidence/tour-desktop-pier.png)

| 场景 | 操作 |
|---|---|
| 驾船 | 方向键或 WASD 逐格航行。点击水面、小图、地名或展开海图规划路线。空格切换加速。Esc 或点航程进度停船。 |
| 等潮与测绘 | T 等潮，船在沙洲上时要先驶入深水。E 测绘或交图。J 翻阅首次记录，方向键翻页，E 出发。 |
| 登岸 | 靠近港口按 Q，左右移动，E 交谈、搜寻或操作。也可直接点上方路标自动走过去。Q 回船。 |
| 海标 | 用鼠标、触控或方向键选中机关部件，E 操作。H 看提示或重听，R 只重置当前机关。风琴角可用数字键 1 至 4。 |
| 委托与船坞 | B 看物品、送达情况和探索进度。交付后再与居民交谈可接下一份。母港 G 消费金币改装，安装望台可提前定位沉船。 |
| 水下 | 船到沉船上方按 Q。按方向键或点水下目标游动，收集三枚锁扣，带着残图回到橙色浮钟。躲开水母，借气泡补氧。 |
| 帮助与保存 | 海面 H 帮助，V 切换音效，Esc 返回。每次成功事件自动保存，F 停船保存。海上 R 和结局页重开需要确认。 |

![东灯塔的折光机关](evidence/tour-desktop-device-3.png)

## 给开发者和评测者

1. **发题**　保留 [原始需求](docs/BRIEF.md)、starter、vendor 及 [来源和权利说明](ORIGIN.md)。起点已放入场景、素材、海图、输入和待实现接口。游戏逻辑由开发者完成。需要独立作答时先封存 game、tests 和 evidence。
2. **判定**　R01–R08 为中等难度题的全部硬条件。运行 `npm test` 检查八项规则和八项浏览器行为。另可依 [试玩方案](docs/PLAYTEST.md) 进行五段试玩，按 [评分表](docs/TRIAL.csv) 留证。运行环境与逐项对照见 [VERIFY](docs/VERIFY.md)。
3. **参考成品**　R09–R16 是可独立复核的扩展玩法。运行 `npm run test:all` 可追加机关、委托、潜泳、存档、键盘操控、桌面与触控全程和故障检验。完整验证需要数分钟。每次复跑的输出写入 results，随包的 [证据索引](evidence/INDEX.md) 保留原始记录。
4. **复核来源**　[设计沿革及 AI 辅助过程](docs/PROCESS.md) 记录开发取舍、发现的缺陷及修正。[引擎许可](vendor/LICENSE.txt) 和 [源模块表](vendor/module-list.txt) 随工程一并保留。

![进入沉船水域](evidence/tour-desktop-diver.png)

### 参考工程结构

| 相对目录 | 阅读入口 |
|---|---|
| starter | index.html 进入选格检视场景。exercise.js 声明待实现的接口。 |
| game | index.html 按依赖次序装载源码。bay.js 负责 Cocos 场景、输入、步进与状态切换。 |
| game | coast.js 固定地图，soundings.js 计算通行与航路，logbook.js 登记观察，passage.js 管理全航程和存档。 |
| game | quill.js、horizon.js、ship.js、letter.js、brass.js 负责画笔、景物、船体、标题和通用控件。lagoon.js、helm.js、folio.js 负责航行与手记。 |
| game | quay.js 负责栈桥步行，signals.js 和 bench.js 负责机关规则与表现，dive.js 和 depths.js 负责水下规则与表现，echo.js 负责故事与归档，swell.js 负责实时音效。 |
| tests、docs、evidence | 自动测试与独立参照、开发和试玩文档、输入轨迹、测得状态和游戏原图。 |
