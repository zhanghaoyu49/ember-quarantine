# Codex 工作指令：余烬封锁区

## 项目目标与约束

- 产品：高完成度、轻量、单人 PvE 城市搜打撤；PC + 手机网页；一张大地图；20 分钟行动、搜集、战斗、可选 Boss、撤离结算。
- 品质标杆：https://kevintngo.github.io/cinderwatch/ ，重在美术渲染、程序化资产、模块化工程、可玩性和测试闭环，不直接复制题材或源码。
- 美术方向：雨夜废弃城市、微缩沙盘、冷青/暖琥珀色对比、电影化的战术游戏。用户负责主美与制作人品质验收。
- 保持现有 `eq-bank` 本地存档兼容；不增加复杂养成、联网服务或新地图，除非制作人明确要求。无需账户、API key 或外部素材依赖。
- 先检查现有代码、实际运行、采集截图并修复，再继续开发。不要仅提供设计建议；不要未测试就宣称成功。

## 工作方式

1. `npm ci && npm test && npm run build`，记录真实执行结果。构建后运行 `npm run test:browser`；截图检查 PC 1280×800 与手机窄屏。核实 `window.gameSnapshot().renderer` 是否为 webgl，Canvas 只能算回退通过。
2. 分支开发；按渲染、地图、角色、玩法分别修改，不把代码合并成大文件。保留可复用的资产生成器与数据配置。
3. 以 `main` 为可发布分支。每次变更执行测试、构建、审查、提交；明确哪些内容未验收。GitHub Actions 发布前不能称网站已上线。
4. 只有重大范围变化、确实无法解决的阻碍、关键创意拍板或不可逆/破坏性操作需要询问制作人。其余合理可逆决策继续推进。

## V0.4A 渲染验收基线

- 保持现有单图、碰撞和 eq-bank。外围城区只在渲染层生成，视觉改动集中在南侧检查站。
- 修改光照或相机前，使用指定坐标与视口重拍。检查出生点、门架、营房、四周边缘、手机横竖屏及交战。参数在 postProcess.js，采集流程在 tests/visual.mjs。
- 开发环境通过 /?qa 访问固定位置、游戏状态和渲染器。验收需要真实 WebGL，分别记录软件与硬件设备。同一机位、视口和场景状态采样，报告实际帧间隔及 Three.js 资源计数。
- 发布使用 main 的验证工作流和 gh-pages 根目录作为唯一 Pages 来源。构建通过后更新静态分支，检查 Pages 部署任务并访问公开网址。不得同时新增从 main 部署 Pages artifact 的作业。
- 版本记录及未验收项目见 docs/v04a/REPORT.md。后续模拟与玩法扩展需要独立需求。

## V0.5 资产和发布回归

- 城区分布、搜索时间及掉落分别维护在 `src/raid/ecology.js` 和 `containers.js`。新点位须通过地图实际可达性测试。
- 物品进入战局时从仓库移出。跨网格转移成功后才移除来源，结算校验行动 ID。现金与估值独立，救济装备保留绑定属性。
- 所有局外写操作经 save.js 的事务入口。保留旧 eq-bank 键，迁移与不支持的存档版本均应测试。
- 修改配装、搜索或结算时复跑完整成长路线。V0.5 历史复现使用 24203b3 和 tests/v05-journey.mjs。当前界面使用下面的 V0.6 验收入口。保留既有 Pages 发布工作流。

## V0.6 界面与资产验收

- 新版本局外变更走 save.js 的事务入口。旧仓库迁移必须逐个保留 ID，备份原档后再提交新档。新增交易需测试金额、锁定、所有权和取消。
- 复用 src/ui/ 的网格、物品卡、详情和按键更新。修改搜索面板须测试中断、局部提示、触控边界和焦点退出。
- 原创物品与设施模型的离线工作室位于 art/，浏览器只加载 public/art 内的 WebP。新增物品必须补齐目录映射和独立资源。
- 在端口 4186 启动开发服，执行 `node tests/v06-journey.mjs`。查看 docs/v06 中的真实截屏，并记录无头软件 WebGL 与物理硬件的差别。

## V0.7 战局验收

- 身上装备、容器与背包互换经 fieldEquipment.exchange，同步重算属性。新功能要覆盖空间不足的取消与确认、弹匣随枪、幂等结算，并检查实机模型。
- 修改触控后分别在 Chromium 和 WebKit 运行 gestures.spec.js。额外使用 GESTURE_FAST=1 运行 100 连点，记录原生 touch 指针事件、视口和画布。战斗区的手势拦截不得影响安全屋原生滚动。
- 在 4186 端口启动开发版后运行 tests/v07-journey.mjs 与 tests/v07-shelter.mjs。具有显示器或虚拟显示的机器还应运行 tests/v07-background.mjs。保存的截图和设备范围见 docs/v07/REPORT.md。

## V0.8 城市、战斗和性能验收

- 城市范围、各区主题、人数和出口在 src/world/districts.js。建筑、道路、敌人驻点和带稳定 ID 的容器在 plan.js。地下通路在 transit.js。墙体与侧门几何共用 access.js。
- 修改点位后执行 npm test，以半米采样分别验证上锁与开锁后的通行。不得把物资、门禁或敌人状态放到可卸载的渲染区块。
- 本地开发服开启 ?qa 后，可指定 raidQA.seed 和 raidQA.tuning 的 hp、count。发布构建不暴露该接口。测路线运行 node tests/v08-routes.mjs，QA_URL 可指定本地地址。脚本在新的浏览器上下文使用独立测试档。
- 地图区截图使用 tests/v08-visual.mjs。路线脚本只经移动、搜索、装备和结算接口推进，截图取景与路线计时分开。性能用 SAMPLE=expanded node tests/v08-performance.mjs 测量，在相同设备、窗口和画质对照。

## V0.9 战局、经济与回归

- 局前种子保存在 offer，出击转入 active.seed。界面和地图共用 src/operations/events.js。事件的搜索结果归本局容器所有，切换渲染区块须保留实例。
- 配件实例随主武器存放。改变容量后按原弹药批次退还余额，保留绑定和搜获标记。结算只经 settle，档案只登记，首次迁移前备份旧档。
- 设施成本、样本补货及损耗参数在 src/raid/balance.js。改平衡后运行 node tests/v09-economy.mjs、node tests/v09-combat.mjs 和 node tests/v09-routes.mjs。
- 浏览器路线、取景、性能脚本分别为 tests/v08-routes.mjs、tests/v09-gallery.mjs 和 tests/v09-performance.mjs。启动开发服，QA_URL 指向带 ?qa 的地址，浏览器路线另设 EVIDENCE_DIR=docs/v09。性能测量应独占渲染环境。
- 发布前执行 npm ci、npm test、npm run build、npm run test:browser，并验证公网版本号和 WebGL 出击。软件渲染、自动玩家、实物设备与真人游玩分别记录。

## V1.0A 滨河城市关卡

- 在 `src/world/geography.js` 维护区域边界、河道、桥梁、道路和公共用地。小地图、情报地图、地面纹理和 Canvas 回退共用这些坐标。
- 在 `src/world/parcels.js` 按稳定 ID 配置地块。整幢可穿行建筑由 `access.js` 提供墙体，`riverArt.js` 按相同尺寸建模。添加道路或地块后验证路中心线、物资点、门禁和行动路线。
- 运行 `npm test` 执行半米连通性与街区覆盖回归。完整路线使用 `ROUTE_REPORT=docs/v10a/routes.json node tests/v09-routes.mjs`。本地开发服运行时用 `QA_URL=http://127.0.0.1:4330/?qa node tests/v10a-gallery.mjs` 重拍白模、六区及手机横竖屏。

## V1.0B 场景与交互

- 房间家具的本地占地、高度与用途在 `src/world/fixtures.js`。主街设备的占地在 `yardFixtures.js`。新增功能道具需同时检查绘制、移动、视线及搜索点。地面、地下互动传递显式楼层。
- 运行 `node tests/v10b-walk.mjs`，检查 250 个种子的室内、搜索点、敌人、事件、桥和出口。更换地块时同时复跑 `node tests/verify-map.mjs` 的门禁前后检查。
- 图像对比与完整浏览器路线可用 `EVIDENCE_DIR=docs/v10b` 配合 `tests/v10a-gallery.mjs` 和 `tests/v08-routes.mjs`。通过 `QA_URL` 指向本地开发服的 `/?qa`。截图与实走、自动玩家与真人、软件 WebGL 与实体显卡分别记录。

## V1.0C 摄像机、视野与回归分级

先按 [工程导航](PROJECT_MAP.md) 找到本次涉及的模块及测试。摄像机和输入共同依赖地面基向量。绘制、地图与自动瞄准共同依赖对象可见性，不从 UI 侧另行推断敌人位置。改动着色、构图或区块需区分冷启动和稳定帧，报告平均、P95、P99 与设备类型。改动存档或装备后保留完整资产回归。

## V1.0D 基地、声音与输入

基地通过 SceneManager 复用战局 WebGLRenderer。浏览器脚本和自动玩家进入或离开结算时，都需要完整应用模式切换。进入基地时保留静态城市缓存，释放驻留区块、动态敌人、事件以及战利品模型。装饰与展柜操作经 save.transact 写回当前存档，升级调用 hideout.upgrade。公开构建沿用原有工作流。

音色来自 art/soundbank.py 离线生成的静态采样。修改空间模型，同时运行 tests/audio-path.test.mjs、tests/v10d-audio.mjs 并复测楼层和室内切换。修改基地运行 tests/base.test.mjs、tests/v10d-shelter.mjs、tests/v10d-transitions.mjs。现场取景和性能比较顺序运行。音频参数与耳机听感须分别验收。

## 城市环境美术复验

道路、车位、摊位和功能设施移位后，核对碰撞占地、门洞净宽、实物挂件和灯光锚点。与基准分支对照时，运行 `tests/environment-footprints.mjs` 和 `tests/v10b-walk.mjs`。同机位、画质、种子和软件 WebGL 性能采样方式见 [环境精修报告](docs/environment/REPORT.md)。

敌方主动攻击改动运行 `node --test tests/encounter-pressure.test.mjs`。战斗压力测试采用同一批种子、游戏武器、无甲暴露目标，区分独立压力场、全城常驻 AI 与完整撤离路线。改动人数或掉落必须复测 `tests/v10b-walk.mjs`、`tests/v09-routes.mjs` 和 30 局经济模拟。参见 [战斗复验记录](docs/combat/REPORT.md)。

## V1.1B 玩家视野

- 玩家显隐、搜索提示、地图敌标与触屏锁定使用 playerSees。敌人感知继续使用通用 visible。改动遮挡几何后运行 player-vision.test.mjs，并比对同种子 threat-lab 原始结果。
- 真实 WebGL 截图和同路线性能采样使用 tests/vision-gallery.mjs 与 tests/vision-benchmark.mjs。场景图可通过 VISUAL_ONLY=1 单独采集。
