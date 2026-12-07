# 滨河城市环境精修评审

基准为正式版 `69463d2`，开发分支为 `art/river-city-polish`。审查并继承了 `art/city-coherence-pass` 的 `d688ec6`、`ae60df1`，对应道路冗余节点清理和路口连续铺装。地图仍为 252 × 252，一座城市、六个城区、三座桥。可用 Node 22.12+ 运行 `npm ci`、`npm run dev` 进入游戏。

[直接试玩本次评审版](https://ember-river-city-review.exuberantdart1.chatgpt.site)。公开站的首页、主 JavaScript 和检查站反射贴图已分别通过匿名 HTTP 校验，与本地生产构建字节一致。玩家在评审站使用该域名自己的本地存档。

## 同机位对照

| 看什么 | 图像和原件 |
| --- | --- |
| 六大区域 | [六区对照](districts.jpg) · [基线原图](before/) · [精修原图](after/) |
| 全图规划 | [游戏地图对照](map.jpg) · [原白模](before/blockout.png) · [精修白模](after/blockout.png) |
| 道路 | [中央站桥、旧港桥头、居民支路](streets.jpg) |
| 建筑和角色 | [骑楼、急诊病房、地下维修线、检查站实射](details.jpg) |
| 手机布局 | [横屏和竖屏](phone.jpg) · [视口、画质、WebGL 记录](after/mobile-views.json) |
| 分阶段迭代 | [路口](stages/roads/) · [结构](stages/structure/) · [材质](stages/materials/) · [灯光](stages/lighting/) · [灯串修正前](stages/market-review/market.jpg) · [修正后](after/market.jpg) |

取景使用 Chromium 和 Three.js 的 WebGL 路径、种子 806。六区 PC 图为 1280 × 800 中画质。路口、建筑近景和实射为 1100 × 700，骑楼和病房在 QA 取景时分别放大 1.72 和 1.65 倍。两部手机视口图在同一中央站桥坐标、低画质下采集。城市全图来自游戏地图画布，另行检查的场景图来自 WebGL。原图保留 HUD，进入固定机位前已开始计时，两版时间读数及瞬时角色姿态可能不同。[六区坐标与楼层](after/observations.json) · [近景与实射记录](after/views.json)

## 从实机发现的问题到修改

- **道路和街区。** 基线的路缘横穿旧港路口，夜市斑马线横跨步行铺地。车道、人行道、窄巷采用三个断面，先统一绘路肩，再绘车道，建筑占地裁出底图。过街条纹按车道切线定向，停车格对齐实际车辆。沿检查站、旧城和交通枢纽布置三个可核对的过街点。医院、站厅和保税仓的主门及侧门按碰撞门洞留出缘石开口。
- **功能摆位。** 用车道半宽和物件占地在横断面上的投影检查侵入。基线有 37 项超过 0.05 米容差，精修后为 0 项，范围包括汽车、卡车、巴士、摊位、集装箱、起重机、灯杆和树干。检查通道保留有意横跨道路的门架和防御设施。两版均有 47 件掩体道具、97 件室内功能配置。港务大楼门前的起重机第一次移位挡住入口走查点，沿月台向东调整后恢复通行。[逐件核对](footprints.json)
- **六区轮廓。** 检查站沿查验通道组织车位和湿痕。商业区用共用前场和收敛的雨棚形成连续街面。居民院落铺地连成片，低层住宅采用带屋脊、檐沟与落水管的双坡顶。医疗建筑的主翼共用设备基座，病房墙段增加防撞带。交通枢纽的无障碍入口接入触觉引导铺面。港区使用连续锯齿采光屋面和成对的装卸门框。
- **材质和留白。** 第一次调整后的街坊地面仍显平，病床下原有纹理整片拉长。改为受光的街面和以米为单位平铺的瓷砖、砖墙与屋面卷材。非金属表面使用零金属度，漆面露底、钢材氧化由材质通道区分。91 个建筑分翼的墙边碎屑笔触从 728 降到 546，集中在墙角。130 个随机路面湿斑替换为 115 个实际排水位置中的 95 处局部潮痕。
- **灯光和视觉复查。** 六区共用阴天主光方向，由实际灯杆提供局部暖光或中性工作光。灯光预算沿用三盏池化点光，家具按占地生成接触阴影。下调泛光、饱和度、移轴模糊和雨线不透明度。移摊后的复拍显示灯泡仍悬在旧过街口，修正后灯串、灯牌和台面 GLB 与摊位共用锚点。

## 通行与战斗回归

250 个种子、31 种碰撞布局，完成 25,000 次搜索点和 13,000 次敌人位置检查。三个地下出入口、三座桥、三个撤离点及五类动态事件均被覆盖。基础地图有 91 个建筑分翼、4 个全深度室内、18 个凹入式可搜房间，门禁开启后半米采样网格连通 203,784 个点。[多种子结果](walk.json)

八次自动玩家行动从原出生点出发。短线两局分别在 61.5、61.9 秒撤离，跨区两局在 224.4、232.2 秒撤离，港区两局击败守卫后在 182.0、183.3 秒撤离。两次刻意用低配装深入港区均耗尽弹药并阵亡。用时为游戏模拟时间。单独的实射取景使用正常射击与命中计算，巡逻兵由 100 点生命降至 70 点，弹匣扣除 1 发。[逐局路线、装备消耗及结算](routes.json) · [战斗图](after/patrol.jpg)

## 测量与复验

Debian Chromium 156、SwiftShader 软件 WebGL，低画质，种子 806。固定检查站机位与移动轨迹，冻结 AI，预热 36 帧后取连续 120 帧。冷启动自点击出击计至 WebGL 角色可用，各测一次。几何、纹理、JS 堆、绘制调用和三角面均取末帧。

| 视口 | 版本 | 冷启动 ms | 平均 / P95 / P99 帧时间 ms | Draw calls / 三角面 | 几何 / 纹理 | JS 堆 MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 1280 × 800 | 基线 | 2999 | 280.5 / 483.4 / 783.2 | 123 / 33,008 | 166 / 21 | 47.4 |
| 1280 × 800 | 精修 | 3436 | 274.0 / 499.9 / 583.2 | 123 / 30,426 | 167 / 27 | 47.5 |
| 844 × 390 | 基线 | 4169 | 96.5 / 166.7 / 183.3 | 131 / 34,740 | 163 / 20 | 73.6 |
| 844 × 390 | 精修 | 2406 | 103.3 / 150.0 / 266.7 | 130 / 32,156 | 163 / 26 | 46.9 |

软件渲染下的绝对帧时远高于流畅游玩的目标。场景中材质纹理、几何批次与片元着色成本会影响不同视口，即使三角面下降，帧时仍可能上升。本轮没有实体 iPhone、Android 或独立显卡的持续帧率、发热与耗电数据。[基线逐帧记录](before/performance.json) · [精修逐帧记录](after/performance.json)

锁文件安装、地图校验、73 项单元测试和 Vite 生产构建均通过。使用生产目录和 `REQUIRE_WEBGL=1` 运行全部 Playwright 项目，16 项通过，8 项根据桌面、触屏和 WebKit 的平台条件跳过。用例覆盖出击、搜刮、撤离结算、重载存档、移动端百次连点和双指操作。生产主 JS 超过 Vite 默认的 500 kB 提示阈值。[完整运行记录](verification.txt)

首次 GitHub Actions 运行中，移动端有一例在出击后等待游戏就绪超过原有 15 秒断言期限。将冷启动等待与 HUD 交互断言分开，在页面内等待战局和渲染表面就绪后再开始触控检查。所有操作、命中与防缩放断言照常执行。

## 修改文件

- **渲染、材质和建筑**　`src/game/art.js`、`src/game/checkpoint.js`、`src/game/landmarks.js`、`src/game/postProcess.js`、`src/game/render.js`、`src/game/renderer3d.js`、`src/game/wetStreet.js`。
- **地图及美术配置**　`src/world/atlas.js`、`src/world/cartography.js`、`src/world/detailAssets.js`、`src/world/districtArt.js`、`src/world/districtDecals.js`、`src/world/finishes.js`、`src/world/fixtureArt.js`、`src/world/fixtureShadows.js`、`src/world/frontages.js`、`src/world/geography.js`、`src/world/landmarkKits.js`、`src/world/marketFrontage.js`、`src/world/parcelGround.js`、`src/world/plan.js`、`src/world/riverArt.js`、`src/world/roofSections.js`、`src/world/streetscape.js`。
- **回归和取景**　`tests/browser/raid-ready.js`、`tests/browser/raid.spec.js`、`tests/browser/immersion.spec.js`、`tests/browser/gestures.spec.js`、`tests/environment-footprints.mjs`、`tests/environment-views.mjs`、`tests/streetscape.test.mjs`。
- **工程文档**　`README.md`、`AGENTS.md`、`PROJECT_MAP.md`、`CHANGELOG.md`。图像、坐标、逐帧指标及路线 JSON 位于 `docs/environment/`。

## 复验入口

```sh
npm ci
npm test
npm run build
REQUIRE_WEBGL=1 npm run test:browser
WALK_REPORT=docs/environment/walk.json node tests/v10b-walk.mjs
ROUTE_REPORT=docs/environment/routes.json node tests/v09-routes.mjs
BASELINE_ROOT=/path/to/69463d2 node tests/environment-footprints.mjs
```

开发服启动后将 `QA_URL` 设为带 `?qa` 的地址，`EVIDENCE_DIR` 指向已存在的取景目录。六区用 `node tests/v10a-gallery.mjs`，街景、近景和实射用 `node tests/environment-views.mjs`，手机同机位另设 `DEVICE=phone`。性能用 `SAMPLE=performance node tests/v10c-benchmark.mjs`。前后两版单独采样，性能运行期间停用其他截图与浏览器用例。
