# Art Upgrade 2.2-B · 医疗隔离区与旧城院落

[独立试玩](https://zhanghaoyu49.github.io/ember-quarantine/art22b/) · [40 组滑动对照](https://zhanghaoyu49.github.io/ember-quarantine/art22b/review/) · [资产、材质与光影](ASSETS.md) · [代码审查](https://github.com/zhanghaoyu49/ember-quarantine/pull/10)

从 2.2 的 `0925750` 到 [游戏提交 b55e5bd](https://github.com/zhanghaoyu49/ember-quarantine/commit/b55e5bd)，仅在独立分支开发。Pages 另增 `art22b/`，游戏发布提交 `a14e071`，图库 `fb51a99`。主站未替换，未合并 main。评审路径和同域旧版本共用浏览器本地存档，正常游玩会写入进度。需要独立存档时使用单独的浏览器配置。主站的部署脚本会在未来全量同步时清理额外目录，长期保留时需排除该目录或重新发布。

## 观察与调整

医疗区的旧床位与隔墙重复，急诊、车库和检验科入口难以区分。保留建筑边界，把 23 × 17 米急诊大厅改为西北双床留观、北侧护士站、东北隔离、南侧分诊候诊和东南转运床位。中央与东侧保留净宽至少 1.7 米的通道。南侧停靠区、入口坡道、北侧分诊线和东侧后勤区通过不同地面标识分流。住院庭院增加花池和座位，手术楼玻璃连廊采用封闭外观。

旧城原有院落轮廓明确，但住宅与底商的屋顶和入口相似。桑树里使用坡瓦、老虎窗、晾晒架和院门灯，果园大院使用阳台、水箱和树池，面包房与修鞋铺增加商住分层、挑檐、窗框、柜台和货架。车库口增加车辙、警示线与排水篦子。既有路网和地块不扩张。

1. 第一轮检查发现急诊旧床位仍有阴影，部分剖面露出暗色背板，长椅与地表衔接不清。改为单独烘焙地胶、拆分室内外壳、按新设施落点绘制接地阴影。
2. 第二轮检查发现庭院铺装叠加过亮，住宅坡屋面和手术楼辨识度偏低。改为分段铺设通道，补齐坡顶老虎窗、玻璃连廊和外梯平台。
3. 工作区切换后用已提交的两个版本重新采集并检查。原临时目录内两轮中间稿未保留。下列图均为最终复拍，原图在 [before](before/) 和 [after](after/)，布局图由 [实际碰撞与地图数据](../../tests/clinic-layout.mjs) 导出，未将示意图计作实机画面。

| 内容 | 2.2 | 2.2-B |
|---|---|---|
| 医疗园区与急诊平面 | [园区](before/medical.svg) · [急诊](before/room.svg) | [园区](after/medical.svg) · [急诊](after/room.svg) |
| 居民区与院落平面 | [旧城](before/homes.svg) · [桑树里](before/local.svg) | [旧城](after/homes.svg) · [桑树里](after/local.svg) |
| 急诊前场与室内 | [入口](before/pc-hospital.jpg) · [分诊](before/pc-triage.jpg) · [病区](before/pc-wards.jpg) | [入口](after/pc-hospital.jpg) · [分诊](after/pc-triage.jpg) · [病区](after/pc-wards.jpg) |
| 医院其他机位 | [庭院](before/pc-campus.jpg) · [检验](before/pc-lab.jpg) · [车库](before/pc-dispatch.jpg) · [手术楼](before/pc-link.jpg) | [庭院](after/pc-campus.jpg) · [检验](after/pc-lab.jpg) · [车库](after/pc-dispatch.jpg) · [手术楼](after/pc-link.jpg) |
| 生活院落 | [院门](before/pc-lane.jpg) · [桑树里](before/pc-court.jpg) · [果园](before/pc-orchard.jpg) | [院门](after/pc-lane.jpg) · [桑树里](after/pc-court.jpg) · [果园](after/pc-orchard.jpg) |
| 旧城其他机位 | [面包](before/pc-bakery.jpg) · [修鞋](before/pc-shop.jpg) · [车库](before/pc-garage.jpg) · [南苑](before/pc-housing.jpg) | [面包](after/pc-bakery.jpg) · [修鞋](after/pc-shop.jpg) · [车库](after/pc-garage.jpg) · [南苑](after/pc-housing.jpg) |

## 功能与路径

- [GitHub Actions](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/49052330328) 已执行 npm ci、npm test、npm run build 和 REQUIRE_WEBGL=1 npm run test:browser。单元 105 通过，Playwright 18 通过、8 项条件跳过，零失败。生产主包 849.38 kB，gzip 261.30 kB。Vite 仍提示单包超过 500 kB。重新克隆后本地还执行了安装、构建与全量单元测试。公网游戏在[桌面](live-desktop.json)和[触屏模拟](live-mobile.json)均返回 HTTP 200，进入 WebGL 透视战局，实测点击开火时弹药 30 → 29，无页面异常。
- [专项用例](../../tests/neighbourhood.test.mjs)检查 39 个分翼、7 处可进入室内与 15 个院落落点。门洞在 0.44、1 和 1.78 米高度验证，检查近墙独立淡化、几何数值、墙体与家具相交、主副入口、室内转运线、射线阻挡及纹理复用。
- [道路占用](footprints.json)统计既有 47 个掩体和 97 项室内设施，无侵入道路。院落新增实体另有专项检查。全图 252 × 252，91 分翼，18 室内，100 搜索，78 敌人。半米网格可达单元 203337 个。[250 种子走查](walk.json)覆盖 34 种碰撞布局、25000 次搜索点与 19500 次敌人点检查、三座桥、三个地铁入口和三个出口。连通测试按门禁解锁后通路检查。
- [258 种子位置审计](audit.json)确认 41 条道路共 3266 米，中心阻塞为零。原始物资与敌人配置、门禁、桥梁、出入口和动态事件位置不变。碰撞变化影响实际落点。急诊东箱从自动避障位置 (39.534, 89.25) 回到原配置 (40.4, 88.75)，258 次。另有 311 次出敌位置调整，涉及 medical-post-emergency 131、medical-post-isolation 101、medical-post-clinic 26、medical-patrol-3 21、homes-post-bakery 21 和 medical-patrol-7 11。身份与功能保持一致。
- [自动出击](exits.json)四路线、各三种子，全部 12 局撤离。与 [2.2](../art22/exits.json) 相比，只有经面包房出东堤的路线变化。种子 806、807、808 的路程分别增加 2.3、1.9、1.8 米，多用 0.6、0.6、0.7 秒。净收益分别为 627 → 621、646 → 419、189 → −38。后两局下降明显，仍需更多路线样本，不能用三次自动出击推断整体经济。

## 同条件复拍与开销

测试机为云端 Linux，Chromium 156 软件 WebGL SwiftShader。种子 806，固定玩家位置和朝向、20:00 初始战局、渲染时间 5，保留方向性视野和 HUD，关闭震动、前视及瞬时消息。桌面 1280 × 800 均衡，触屏横屏 844 × 390 和竖屏 390 × 844 性能档。14 组桌面、20 组横屏、2 组竖屏的配对截图及 4 组 SVG 已在公网对照页通过两种视口的解码、同宽、页面溢出与滑块操作检查。

每点恢复同一 78 人战局，预热 5 帧后采 20 帧，步长 1/30 秒。计时包含游戏更新、绘制、小地图与同步 readPixels，含软件渲染等待。取末帧 Three.js 计数。下表按 2.2 → 2.2-B 排列，仅用于诊断开销，不换算为硬件帧率。

| 视口与机位 | 平均 ms | P95 ms | 绘制调用 | 三角面 | 几何资源 | 纹理 |
|---|---:|---:|---:|---:|---:|---:|
| 桌面急诊 | 1360.26 → 1255.04 | 1573.4 → 1311.8 | 139 → 141 | 31609 → 32915 | 202 → 206 | 45 → 44 |
| 桌面桑树里 | 1496.86 → 1482.31 | 1620.1 → 1546.5 | 115 → 90 | 32021 → 30811 | 273 → 256 | 39 → 45 |
| 横屏急诊 | 108.67 → 113.96 | 139.1 → 144.3 | 146 → 141 | 31193 → 32395 | 182 → 184 | 31 → 27 |
| 横屏桑树里 | 119.96 → 124.41 | 145.2 → 161.2 | 102 → 84 | 30673 → 29761 | 243 → 230 | 23 → 26 |
| 竖屏急诊 | 121.41 → 157.43 | 157.5 → 214.6 | 112 → 114 | 29041 → 31133 | 133 → 138 | 19 → 24 |
| 竖屏桑树里 | 134.59 → 122.09 | 180.6 → 147.4 | 74 → 71 | 28827 → 28709 | 138 → 137 | 17 → 23 |

[桌面原始](before/pc.json) · [桌面新版](after/pc.json) · [横屏原始](before/phone.json) · [横屏新版](after/phone.json) · [竖屏原始](before/portrait.json) · [竖屏新版](after/portrait.json)

横屏急诊平均耗时上升约 4.9%，桑树里上升约 3.7%，两点绘制调用均下降。竖屏急诊首轮回退 29.7%。另按新版先跑的顺序复测，按旧 → 新列出，急诊 235.99 → 113.55 ms，桑树里 221.37 → 123.84 ms。[旧](retest/before/portrait.json)和[新](retest/after/portrait.json)的结果对执行时段敏感，复测时还进行了公网图库验证，未隔离全部主机负载。切换工作区前首轮横屏均值也有上升，急诊 111.05 → 113.20 ms，桑树里 113.76 → 126.21 ms。该轮桌面急诊 1215.86 → 1516.95 ms，桑树里 1472.12 → 1793.17 ms。仅留有摘要，未混入复拍原始文件。现有样本无法证明整体提速。

竖屏首次进急诊时可视区块由 11 到 13，强制整批装配耗时 70.8 → 32.9 ms。切换桑树里时区块由 23 到 25，耗时 109.9 → 43.6 ms。该项仅统计 QA 同步装配调用，不含所有 GPU 上传和真实移动过程。资源计数不等于内存字节。后续优先用 iPhone、Android 和独显电脑做持续穿区、温升、峰值显存与帧时间分析，重点看院落纹理驻留和急诊门口绘制负担。当前未完成真机及真人试玩验收。手机上可辨入口、角色和主通道，部分小字仍需靠近看。

## 复现

用独立工作树检出 0925750，分别安装依赖、启动 Vite。对两个版本都使用当前分支的 [截图脚本](../../tests/art22b.mjs)。指定 QA_URL 为对应开发地址并带 /?qa，EVIDENCE_DIR 为输出目录。默认采集横屏与桌面，设置 PHONE=1 EXTERIORS=1 补拍外景，PHONE=1 PORTRAIT=1 采集竖屏。此次复拍仅将 Playwright 的浏览器路径指向系统 Chromium。地图对照运行 BASELINE_ROOT=/path/to/old node tests/clinic-layout.mjs。路线、走查和对照审计分别见 tests/art21-exits.mjs、tests/v10b-walk.mjs 与 tests/art21-audit.mjs，记得设置 EXITS_REPORT、WALK_REPORT 和 REPORT 为独立文件名。
