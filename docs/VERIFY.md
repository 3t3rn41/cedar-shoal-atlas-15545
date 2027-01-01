# 运行环境与逐项验收

## 运行参考成品

将整个 ShoalAtlas 文件夹解压到普通可读目录。用桌面 Chromium 打开 game/index.html，或打开 starter/index.html 查看开发起点。两个入口各自运行，共用同级 vendor。可禁用网络运行。中文文字使用浏览器可用的中文字体。通过支持本地存储的普通窗口游玩，刷新同一文件可续航。

在空白航程中按 Enter 启航再按 T。每次按 M 展开海图，从右侧依次选东灯塔、风琴角、双杉浦和母港，每到一处按 E。参考版的累计读数为 23、53、77、98 步。退潮走同样次序为 45、93、117、138 步。该示例给出回归基准，其他合法顺序与绕行同样有效。

## 可复现环境

| 组件 | 已实测版本和条件 |
|---|---|
| 运行系统 | Linux x64，桌面视口 1280 × 720，触控模拟 844 × 390，浏览器离线模式 |
| 游戏引擎 | Cocos2d-HTML5 2.2.2，Canvas 2D，由 cc.Application 启动，cc.Director 和 cc.Layer 管理渲染与更新 |
| 浏览器 | Chromium 140.0.7339.0，测试时使用本地执行文件，关闭硬件图形加速 |
| 命令行 | Node.js 22.17.0，npm 10.9.2 |
| 浏览器自动化 | playwright-core 1.55.0，依赖版本锁在 [package.json](../package.json) |
| 字体 | Noto Sans CJK SC 或系统可用中文字体，游戏运行使用系统字形 |

游戏可独立运行。命令行评测需预装所列环境，并让工作目录可写。Chromium 路径通过 PW_BROWSER 指定。若测试机没有依赖，可在联网的评测环境预先安装以下程序，准备好浏览器后再断网复核。

~~~sh
npm install --ignore-scripts --no-audit --no-fund
~~~

进入含 package.json 的目录，以实际浏览器绝对路径替换示例。Linux 示例使用下列命令。

~~~sh
export PW_BROWSER="/opt/chromium/chrome"
node --version
node -p "require('playwright-core/package.json').version"
"$PW_BROWSER" --version
node tests/check.cjs
node tests/browser.cjs
~~~

Windows PowerShell 下采用以下写法。

~~~powershell
$env:PW_BROWSER = "C:\Tools\Chromium\chrome.exe"
node tests/check.cjs
node tests/browser.cjs
~~~

两套核心程序各有八个用例，输出编号、输入、初始条件、预期、实测和通过情况。两套均须 8/8、总退出码各为 0，HTTP 请求、页面异常及失败资源均为零。失败时先看控制台中的 FAIL 和编号，再查 results 下的 JSON。也可使用 npm test 顺序执行，首套失败会返回非零状态。

| 首次交付结果 | 本地重跑结果 | 内容 |
|---|---|---|
| [rules.json](../evidence/rules.json) | results/rules.json | 规则套件和整体退出码 |
| [browser.json](../evidence/browser.json) | results/browser.json | 浏览器套件、环境与异常 |
| [routes.json](../evidence/routes.json) | results/routes.json | 两潮位全部 600 条路线和操作串 |
| [input.json](../evidence/input.json) | results/input.json | 真实浏览器输入、截屏、刷新和会话编号 |
| [画面索引](../evidence/INDEX.md) | results/C*.png | 桌面与触屏原图 |

## 原始需求、用例与证据

| 需求 / 程序 | 预设操作与硬条件 | 参考版实测 | 画面 |
|---|---|---|---|
| R01 / C01 | 断网打开两入口，先移动光标再按 T，参考版首次从母港出发。引擎运行、零异常及外联。 | 两个 Cocos 场景均响应 | [起始](../evidence/C01-starter.png) · [海图](../evidence/C01-start.png) |
| R02 / C02 | 遍历 3、4、5 处的全部排列并逐格验路，回到母港。 | 120 + 240 + 240 次归航，水格可达 1,035 / 1,116 | [退潮](../evidence/C02-east-low.png) · [涨潮](../evidence/C02-east-high.png) |
| R03 / C03 | 枚举每个可航位置的四个方向和切潮结果。沙洲上拒绝退潮，任何时点禁止穿陆越界。 | 8,604 次方向输入，62 个退潮入滩方向受阻，81 格滩上切潮被拒绝 | [浅滩](../evidence/C03-shoal.png) · [边界](../evidence/C03-edge.png) |
| R04 / C04 | 访问前页面锁定，同站连按两次 E，离开重读。首记信息不变。 | 旧盐田第 14 步写入，离站后可重读，五站独立去重 | [空白](../evidence/C04-blank.png) · [手记](../evidence/C04-journal.png) |
| R05 / C05 | 穷举 32 种持有组合，少于三处不可交图，三、四处普通，五处全收集，海上不能交图。 | 16 次拒绝、15 种普通归档、1 种全收集，归档后 96 次操作锁定 | [提前交图](../evidence/C05-short.png) · [普通结局](../evidence/C02-three.png) |
| R06 / C06 | 自动航行时按键接管，点小图改道。横屏只用触摸完成五站。每步合法相邻。 | 双杉浦、雁尾滩、东灯塔、旧盐田、风琴角、母港累计 21 / 58 / 77 / 96 / 113 / 134 步 | [触屏](../evidence/C06-phone.png) · [全收集](../evidence/C06-complete.png) |
| R07 / C07 | 两站后保存刷新，比对位置、潮位、记录、航程和可见区域，然后完成第三站归港。 | 53 步、涨潮，两条手记、41 个走过的格子、293 个探索格恢复。600 次规则读档比对通过 | [刷新后](../evidence/C07-continued.png) |
| R08 / C08 | R 后取消无损，确认后再次刷新。 | 回到 (23,16)，退潮，里程、等待和记录全为 0。已走过 1 格，含母港的初始探索区共 37 格 | [重航](../evidence/C08-confirm.png) |

## 海上来信扩展验收

设定相同环境后，运行以下附加程序。也可用 `npm run test:all` 从头执行七项命令。所有命令的退出码均为 0，才算完整复现参考版。扩展玩法单独计分，原题仍按 R01–R08 和试玩细则验收。

~~~sh
node tests/expedition.cjs
node tests/handling.cjs
node tests/field.cjs
node tests/field.cjs --touch
node tests/control.cjs
~~~

| 需求 / 用例 | 输入与硬条件 | 参考版结果与证据 |
|---|---|---|
| R09 / C09 | 复述风柱、接通水槽、分成两份四斗、把光送到信标、九只雁向北。错误后允许重试。 | 五项各有独立解法。本次依次用了 8、15、14、4、5 次有效输入。[分卤](../evidence/tour-desktop-device-2.png) |
| R10 / C10 | 从母港接取六份递送。异地、重复领取和重复签收均被拒绝。每段交接后重读。 | 只做递送的一局从 6 金到 95 金。完整综合路线单独统计。[递送](../evidence/tour-desktop-jobs.png) |
| R11 / C11 | 资金不足和异地拒装。依次成功安装，重复点击不得扣费。比对航速、视野、气量和风雨雾的减速。 | 五件共 104 金，初始三处潜水氧气为 35、31、27 秒。加装后各增加 16 秒。[船坞](../evidence/tour-desktop-upgraded.png) |
| R12 / C12 | 三处沉船 × 两种气囊 × 每秒 24、30、60 次步进。解三锁、取图、返回浮钟。另测耗尽和水母碰撞。 | 18 组回收通过，三处分别触发超时和水母扣氧。[潜水](../evidence/tour-desktop-diver.png) · [取图](../evidence/tour-desktop-salvage.png) |
| R13 / C13 | 验证缺刻片和缺残图时的限制、解锁地点、奖励去重、最终回港。 | 满足条件出现鲸印，回港才能归档。[鲸印](../evidence/tour-desktop-whale-route.png) · [海沟](../evidence/tour-desktop-deep-whales.png) |
| R14 / C14 | 编解码完整收入与支出序列，交错合法和违规操作。 | 20 个非法或受损样本被拒绝。合法航程可恢复。[扩展规则](../evidence/expedition.json) |
| R15 / C15 | 以种子 1357 扰动引水、分卤、折光和雁阵，再按单步提示恢复。风柱重播另由 C09 和实操核验。 | 96 个局面全数复原，执行 506 步提示。[操作记录](../evidence/expedition.json) |
| R16 / C16 | 在完整航程事件流中复跑两种潮位全部 600 条顺序。中途读档，重复测绘，最后归档。 | 全部可达，手记与到站顺序一致。[结果](../evidence/expedition.json) |

### 输入与整程检查

- [handling.json](../evidence/handling.json) 含 H01–H06。用触摸定位小图深水格，用方向键和 T 试沙洲退潮，在海图选站后加速，按住方向键实走栈桥，取遗物，完成两轮风柱，存档后复查 36 金和首枚刻片。截图包括 [浅滩提示](../evidence/helm-shallows.png) 和 [风柱](../evidence/helm-flutes.png)。
- [桌面鼠标](../evidence/field-desktop.json) 与 [横屏模拟触控](../evidence/field-touch.json) 各从空白浏览器环境开始。先试资金不足，再上岸接受委托，取每座码头的两件遗物。依次航向 A、C、D、E、B、母港，分别完成五座机关和六次送达。花费 104 金后潜入三处残骸，再去海沟和母港。四次刷新检查中途、船坞、归档和重开的状态。每个输入都按 1280 × 720 逻辑坐标记载，触控端按实际画布矩形等比换算。
- 这条路线走了 250 步。最终余额为 6 金起始金、48 金遗物、40 金测绘、90 金海标、89 金委托、66 金打捞、36 金终章奖励，合计 375 金，扣除 104 金余 271 金。完成记录应为 notes=31、seals=31、finds=4095、offered=done=63、relics=7、kit=31、whale=true。每一位表示对应对象的完成状态。重开后空清单、0 步、6 金。
- 归档只读手记和委托。回到同一地址可续航。若中途刷新，按上个有效事件还原船位、收集与里程，水下计时和未完成的机关从头开始。所有自动测试使用隔离的浏览器上下文。模拟触控运行于桌面 Chromium 的离线环境。

## 评测实现约定

- tests/reference.cjs 从固定起始地图独立搜索，按北、南、西、东展开。规则程序用参考工程的 route 输出逐步执行，逐步核验目标、曼哈顿距离和地形。比较可达性时接受不同合法路线。
- tests/check.cjs 读取 game/soundings.js 和 game/logbook.js。后者提供 begin、move、read、summary、pack、decode、save、restore。事件历史用于还原进度，重放时拒绝非法动作、无效跳转和归档后的追加动作。
- tests/browser.cjs 通过键盘、鼠标和模拟触屏操作，使用只读的 ChartReader.read() 和 ChartReader.voyage() 观察状态。启动检查还读取 StarterReader。坏档和拒写用例只在临时测试上下文中注入受控数据。正常航线由真实输入推进。
- 评测另一实现时可按题面接口接入等价状态映射，并在界面布局不同的情况下更新测试点击位置。保留原始输入意图、预期结果和通过门槛。记录替换路径与差异，保存对应截图。

## 反例检验

运行 `node tests/control.cjs`。程序只改写四份独立临时副本，分别模拟两站提前交图、允许滩上退潮、同站重复记数以及读档丢失第一步。每个副本的规则测试都须返回退出码 1 并检出指定项。四个故障全部被识别时，外层程序返回 0。该程序针对随包参考源码中的具体片段，改写答案后需相应更新故障注入点。

## 快速排查

页面空白时先确认整个目录已解压，检查两个入口中的 ../vendor/cocos.js 仍可读取，刷新浏览器并检查首条报错。中文显示方块时安装中文系统字体。浏览器测试缺少模块时核对 playwright-core 的版本与 Node 搜索路径。启动失败时运行 PW_BROWSER 指向的浏览器并核对可执行权限。恢复失败时核对本地存储权限、浏览器用户环境和文件绝对路径。通过 R 清空进度前可按 Esc 取消。

