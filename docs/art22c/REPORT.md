# 中央站与地下维修线 · Art Upgrade 2.2-C

[独立试玩](https://zhanghaoyu49.github.io/ember-quarantine/art22c/) · [29 组可拖动对照](https://zhanghaoyu49.github.io/ember-quarantine/art22c/review/) · [空间关系](link.svg) · [模块清单](ASSETS.md) · [代码审查](https://github.com/zhanghaoyu49/ember-quarantine/pull/11)

以 2.2-B 的 `c9938cf` 为起点。可玩提交 `5ae60ae` 位于 `art/upgrade-2-2c-transit`，保留 252 × 252 城市、78 名常驻敌人、100 个搜索点、18 处室内和 3 个出口。正式分支和站点根目录保持原状。本站各版本共用浏览器同源存档，建议用独立浏览器配置评审，避免试玩消耗常用装备。

## 游览与标高

从中央站桥向北，经站前过街线走到蓝色雨棚。进站西侧可见售票区，东侧是行李与后勤通道。穿过两组闸机之间的开口，北侧是分组座席和管理用房。由地面广场的中央信号站入口下行，东侧可见停运列车。向北沿检修通道转西可达控制室，继续向北再向东通过风机段到货场。南向路线绕到夜市。

楼梯使用原有 E 键或触屏交互。栏板与灯带表现高差，换层时保留现有落点检查、音频切换和透视镜头。没有连续坡面物理、运行的自动扶梯或新任务门禁。地面站厅与广场上的下行口之间有约 16 m 步行距离。三处楼梯位置均与小地图一致。

![换乘](link.svg)

| 实际数据生成的平面图 | 2.2-B | 2.2-C |
|---|---|---|
| 桥与广场 | [原图](before/metro.svg) | [现状](after/metro.svg) |
| 大厅 | [原图](before/room.svg) | [现状](after/room.svg) |
| 地下 | [原图](before/platform.svg) | [现状](after/platform.svg) |

## WebGL 同机位检查

固定种子 806，行动开始 20:00，渲染时钟设置为 5，保持同一方向及相同绘制步骤。关闭 QA 镜头前视、震动和消息流。游戏 HUD、方向性视野和透视构图保留。桥与站房无法同时完整进入正常视野，分开观察。图像均来自 Chromium 软件 WebGL。每个文件夹另有同名 phone 前缀的触屏横屏图。位置、朝向、场景加载和帧样本见下方原始 JSON。

| 场景 | 地图 x,y | 前 | 后 |
|---|---|---|---|
| 中央站桥 | 105,117 | [桌面](before/pc-bridge.jpg) · [横屏](before/phone-bridge.jpg) | [桌面](after/pc-bridge.jpg) · [横屏](after/phone-bridge.jpg) |
| 广场 | 112,82 | [桌面](before/pc-square.jpg) · [横屏](before/phone-square.jpg) | [桌面](after/pc-square.jpg) · [横屏](after/phone-square.jpg) |
| 主入口 | 120,73 | [桌面](before/pc-entry.jpg) · [横屏](before/phone-entry.jpg) | [桌面](after/pc-entry.jpg) · [横屏](after/phone-entry.jpg) |
| 东翼屋面 | 132,71 | [桌面](before/pc-roof.jpg) · [横屏](before/phone-roof.jpg) | [桌面](after/pc-roof.jpg) · [横屏](after/phone-roof.jpg) |
| 候车大厅 | 118,56 | [桌面](before/pc-hall.jpg) · [横屏](before/phone-hall.jpg) | [桌面](after/pc-hall.jpg) · [横屏](after/phone-hall.jpg) |
| 售票区 | 105,58 | [桌面](before/pc-ticket.jpg) · [横屏](before/phone-ticket.jpg) | [桌面](after/pc-ticket.jpg) · [横屏](after/phone-ticket.jpg) |
| 下行口 | 117,85 | [桌面](before/pc-access.jpg) · [横屏](before/phone-access.jpg) | [桌面](after/pc-access.jpg) · [横屏](after/phone-access.jpg) |
| 地下站台 | 117,89 | [桌面](before/pc-platform.jpg) · [横屏](before/phone-platform.jpg) | [桌面](after/pc-platform.jpg) · [横屏](after/phone-platform.jpg) |
| 维修线 | 117,64 | [桌面](before/pc-service.jpg) · [横屏](before/phone-service.jpg) | [桌面](after/pc-service.jpg) · [横屏](after/phone-service.jpg) |
| 信号室 | 101,76 | [桌面](before/pc-control.jpg) · [横屏](before/phone-control.jpg) | [桌面](after/pc-control.jpg) · [横屏](after/phone-control.jpg) |
| 通风段 | 148,45 | [桌面](before/pc-vent.jpg) · [横屏](before/phone-vent.jpg) | [桌面](after/pc-vent.jpg) · [横屏](after/phone-vent.jpg) |
| 夜市 | 90,144 | [桌面](before/pc-market.jpg) · [横屏](before/phone-market.jpg) | [桌面](after/pc-market.jpg) · [横屏](after/phone-market.jpg) |
| 货场 | 166,45 | [桌面](before/pc-depot.jpg) · [横屏](before/phone-depot.jpg) | [桌面](after/pc-depot.jpg) · [横屏](after/phone-depot.jpg) |

- [第一轮](pass1/phone-entry.jpg) 低机位入口顶牌抢过了角色，候车棚脚部与广场脱节。将主牌由 9.25 m 缩为 6.93 m，重配玻璃肋架、门框、低台阶、基座暗部和地砖分缝。[复查](pass2/phone-entry.jpg)
- [第二轮](pass2/phone-platform.jpg) 换层时头牌压住梯口，部分设备缺连接，亮斑掩盖了检修空间。近身隐藏顶牌，保留实体踏步及扶手，收敛灯池，补齐设备基座、检修盖板、供回管、广播和遗留工具。[复查](pass3/phone-platform.jpg)
- 通行反馈又促成两项修正。东侧原有读卡器能约束物资与驻守点的合法落地位置，恢复其占地。广场西花池东移 1.24 m 后不再挤占四个种子的车队停位。最终将阀组挪到信号柜端部，并按两个视口重新采集。

## 功能验收

- npm ci 完成。本地 npm test 使用 NODE_OPTIONS=--test-isolation=none，地图验证和 109 项测试全通过。npm run build 成功，主 JS 862.05 kB，gzip 266.62 kB。Vite 提示主包超过 500 kB。
- [位置审计](audit.json) 比较 258 个种子，敌人、容器、事件及停车定位差异为 0。41 条道路合计约 3266 m，中心线阻断 0 m。[实体核对](footprints.json) 站厅记录由 23 增至 34，含一个地面装饰条。其他室内仍为 74，既有街道掩体 47。
- [走查](walk.json) 250 个种子，34 种碰撞布局，25000 次搜索点和 19500 次敌人点位检查，116 次车队，覆盖三座桥、三处楼梯及三个出口。
- [专项测试](../../tests/station.test.mjs) 检查地面车道和人行道宽度、地下设备四角、两门三种高度的模型射线、切顶节点和近墙淡化。实跑三处楼梯双向交互、跨层声音提示、可见性、弹道与拾取隔离。种子 806 的厅内 3 个与地下 4 个容器均完成搜索，3 名地下敌人的局部路径可达主线。
- [12 局自动撤离](exits.json) 用 806、807、808 分别跑 4 条路线，均完成目标搜索并成功撤离。与 [2.2-B](../art22b/exits.json) 对照，两条地面路线耗时和里程未变。夜市至货场、经铁路撤离的路线增加 5.3–5.5 m，约多 0.6–1.1 秒。夜市至中央站返回救护车的路线里程变化不超过 0.4 m。自动玩家有预置配装和目标，不代表真人胜率。
- [GitHub Actions 代码验收](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/49062362874) 在 Node 22 使用原始 npm ci、npm test、npm run build，109 通过、0 失败。REQUIRE_WEBGL=1 npm run test:browser 执行桌面、移动 Chromium 和 WebKit 手势项目，18 通过、8 跳过，用时约 3 分钟。对照页另用桌面和 390 × 844 触屏模拟逐一加载 29 组图片并检查滑杆、原图尺寸和水平溢出。

## 软件 WebGL 渲染成本

基准与新版均在同一云环境使用 Chromium SwiftShader。桌面 1280 × 800 均衡档，手机模拟 844 × 390 性能档。单个场景 78 名敌人，启用 AI，5 帧预热、12 帧记录。每次运行 1/30 秒模拟、绘制、小地图和单像素同步读回。表中耗时单位毫秒，P95 为该短样本最大值。读回同步、共享 CPU 负载与着色器缓存会明显影响耗时，不能倒算真机 FPS，也不能据此认定稳定提速。

| 视口与场景 | 平均帧耗时 前→后 | P95 | Draw calls | 三角形 | 几何体 | 纹理 |
|---|---:|---:|---:|---:|---:|---:|
| 桌面大厅 | 1348.06 → 1461.57 | 1453.60 → 1808.80 | 66 → 76 | 25869 → 31511 | 177 → 195 | 45 → 39 |
| 桌面站台 | 987.64 → 854.26 | 1381.20 → 1071.30 | 92 → 106 | 12125 → 15115 | 233 → 257 | 41 → 37 |
| 横屏大厅 | 105.87 → 117.87 | 139.10 → 147.30 | 60 → 70 | 25777 → 31035 | 157 → 178 | 27 → 27 |
| 横屏站台 | 85.11 → 86.37 | 164.50 → 141.40 | 92 → 105 | 12125 → 15111 | 220 → 243 | 23 → 23 |

[桌面前](before/pc.json) · [桌面后](after/pc.json) · [触屏前](before/phone.json) · [触屏后](after/phone.json)

每个版本、视口在中央信号站用实际交互往返 10 次。下楼时地下组可见，返回时隐藏且城市组恢复。新版桌面的几何体、纹理和地下根节点子项始终是 304、43、8，横屏是 287、27、8。原版分别为 239、47、7 和 226、27、7。首次加载后常驻几何量增加，回到地面复用。此检查仅观察 Three.js 资源计数，未测原生内存、整局峰值或温升。

### 已知限制与建议

大厅平均耗时桌面增加 8.4%，横屏增加 11.3%。站台变化分别为 −13.5% 和 +1.5%。优先排查厅内小件合批、远处座椅简化和地下分段绘制数量。PC 独显、iOS Safari 和 Android 真机长时间测试待做。主入口玻璃使用有色低粗糙度材质，轨枕、接触阴影、磨损和部分引导光采用烘焙近似。方形衬壁包在圆角碰撞边界外，转角最外一小段不可行走。未更换音频，未做耳机试听。

### 复现

为 c9938cf 建立独立工作树，两个版本分别安装依赖并用 Vite 启动。在本分支调用下列脚本。QA_URL 依次指向两个开发地址并带 /?qa，EVIDENCE_DIR 分别使用 before 和 after，CHROME 可指定本机 Chromium。测试不会读取真人浏览器存档。

```sh
export BASELINE_ROOT=/tmp/eq22c-base
export REPORT=docs/art22c/audit.json FOOTPRINT_REPORT=docs/art22c/footprints.json
export WALK_REPORT=docs/art22c/walk.json EXITS_REPORT=docs/art22c/exits.json
for suite in station-layout art21-audit environment-footprints v10b-walk art21-exits
do
  node tests/$suite.mjs || exit 1
done
QA_URL=http://localhost:4495/?qa EVIDENCE_DIR=docs/art22c/after node tests/art22c.mjs
```

## 发布核验与回退

[Pages 构建](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/49062726578) 发布提交 [f6eafc1](https://github.com/zhanghaoyu49/ember-quarantine/commit/f6eafc1)，仅新增 art22c 子目录。公开 version.txt 指向 5ae60ae。用新建浏览器上下文打开公开链接，[桌面](live-desktop.json) 和 [触屏模拟](live-mobile.json) 均返回 HTTP 200，进入 WebGL 透视战局，鼠标或触屏开火后弹药由 30 变为 29，无页面异常。线上对照页两个视口各 29 组加载及交互检查通过。三个 GLB、三张 WebP 及换乘图从公开地址取回后与发布文件逐字节一致。

源代码可从 c9938cf 新建旧版工作树对照，或在独立分支反向应用 5ae60ae。部署需要下线时仅回退 gh-pages 的 f6eafc1。正式 main 的全量发布工作流会清理旧评审目录，合并前应决定是否另存评审站点。此报告、对照图和原始采样随源码保留。
