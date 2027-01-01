# 浅湾图志　来源和用途授权

项目由 Cedar Studio 使用 Codex 辅助设计、开发、复核和整理。交付对象为《浅湾图志》一套中等难度 Cocos 开放世界探索开发题及参考实现。海上来信版 2.0。

## 自制内容

| 项目 | 文件及处理 | 来源 |
|---|---|---|
| 玩法与任务 | docs/BRIEF.md、game/soundings.js、game/logbook.js | 按本题要求自设规则、地图读取、逐格判定、手记、交图和动作重放存档。 |
| 地图与文案 | 两个工程中的 coast.js、game/logbook.js | 虚构海湾、海岸参数、岛屿、港口、站名和观察记录。 |
| 起始场景 | starter/paper.js、starter/starter.js | 自有代码绘制海岸、岛屿、地标、船、图例和光标。与参考版共用同一坐标数据。 |
| 原画与界面 | game/quill.js、horizon.js、ship.js、letter.js、brass.js、lagoon.js、helm.js、folio.js | 用路径与色层绘制海面、山体、房屋、树林、船体、风帆、居民肖像、手记、按钮和海图。细节由程序种子及游戏时钟控制。 |
| 岸上活动 | game/passage.js、quay.js、signals.js、bench.js | 自设测绘员和六位居民。委托、信物、改装、昼夜、气象、横向行走及五种机关的图形和规则均按故事创作。 |
| 海下探索及剧情 | game/dive.js、depths.js、echo.js | 设计潜泳、打捞、回声海沟、鲸群、护鲸艇、结局及奖赏，形象、故事和地名均为本题虚构。 |
| 声音 | game/swell.js | 浏览器 Web Audio 按事件实时生成噪声并滤波，描绘风、浪、阵雨、木材、气流和机关开合。无录音与曲目采样。 |
| Cocos 接入 | 两个入口 HTML、starter/starter.js、game/bay.js、starter/exercise.js | 沿用工作室自有的窗口适配、输入与 Cocos 启动方式，针对本题重写图层、调试场景、地图和动作。 |
| 验收与文档 | tests、docs、evidence、README.md、package.json 及本文件 | 自制说明、脚本、离线操作序列和测试场景。截图来自随包游戏。 |

自制内容在权利人可授权的范围内，允许客户及其为本项目指定的获授权主体存储、复制、使用、分析、修改、改写加工、制作衍生题目、构建数据集，并用于 AI 模型训练、微调、测试与评测。交付中的第三方部分依照原许可使用，分发时保留上游版权和许可声明。

## 引擎与依赖

| 条目 | 版本、出处和处理 |
|---|---|
| vendor/cocos.js | [cocos2d-html5 2.2.2 原始包](https://registry.npmjs.org/cocos2d-html5/-/cocos2d-html5-2.2.2.tgz)。按上游 baseCfg.js 的 baseJsList 顺序，从 lib 目录选出 [41 个原始模块](vendor/module-list.txt)，相邻模块以换行、分号、换行连接，保留模块内的署名和许可。已与源包重建内容逐字节核对。 |
| vendor/LICENSE.txt | [上游版权与许可说明](vendor/LICENSE.txt)。包含 cocos2d-x.org、Ricardo Quesada、Zynga Inc.、Valentin Milea 等原始声明。接收、修改或再次分发引擎时请保留相关声明。 |
| 测试与运行环境 | [Node.js 22.17.0](https://nodejs.org/dist/v22.17.0/)、[playwright-core 1.55.0](https://www.npmjs.com/package/playwright-core/v/1.55.0) 与 Chromium 140.0.7339.0。实测 Linux 环境使用 [@sparticuz/chromium 140.0.0](https://www.npmjs.com/package/@sparticuz/chromium/v/140.0.0) 提供的浏览器。工具仅供本地运行，安装文件由运行方自行准备。 |
| 字体 | 通过系统字体族选择 Noto Sans CJK SC、Microsoft YaHei、Noto Serif CJK SC、楷体或系统可用中文字体。交付包只含字体名称。 |

## 数据说明

地图和游玩状态全部为虚构内容。脚本使用临时上下文产生操作，记录用例编号、模拟按键、画布位置、游戏状态和浏览器视口。工程运行无需账号、服务器、第三方接口密钥或网络资源。保存区仅含本次航程的版本和动作串。包内外购美术、真人数据、音乐录音、字体二进制、有效凭证和真实生产数据均为零。

