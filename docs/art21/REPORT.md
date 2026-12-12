# Art Upgrade 2.1 · 城市道路与街区

[公开试玩](https://zhanghaoyu49.github.io/ember-quarantine/art21/) · [拖动比较 12 组画面](https://zhanghaoyu49.github.io/ember-quarantine/art21/review/) · [代码审查](https://github.com/zhanghaoyu49/ember-quarantine/pull/8)

从 `af35c31` 继续。对照 `art/city-coherence-pass@ae60df1` 及 `art/river-city-polish@dd7a87e` 后，保留当前工程已有的分层路面绘制、按米铺装、灯位退让与真实门洞。未合并旧分支。游戏提交为 `06ba9d1`，Pages 预览提交为 `1e50384`，保留原主站及 2.0 目录。

[改前全图](before/city.png) · [改后全图](after/city.png)

![左侧为 2.0，右侧为 2.1。北向上](comparison.jpg)

## 规划变化

252 × 252 范围、六区、河道、三桥、三个出口、地下线及高架桥墩位置保持不变。路网从 16 条配置折线变为 41 条，含拆分的接驳段，不能直接按条数估算新增道路。配置中心线累计长度从 2503.4 变为 3266 米，含交叉与接驳段。另有 28 段步行铺装约 624.6 米，部分跨越车道。沿车道中心每隔不超过 0.1 米用半径 0.45 米的角色检查，未加入随机车队的静态阻塞长度由约 14.5 米降至 0。未模拟汽车转弯半径。

| 地区 | 主要变化 | 2.0 | 2.1 |
|---|---|---|---|
| 南岸 | 封锁墙移出车道，维修站前分出检疫入口，西湾桥南接入沿岸路 | [前](before/pc-south.jpg) | [后](after/pc-south.jpg) |
| 商业街 | 骑楼三翼北侧统一在 y=209。便利店南侧形成横街，旅店后场与修配街通过后巷连接 | [前](before/pc-market.jpg) | [后](after/pc-market.jpg) |
| 居民区 | 桑树里第四翼缩短 1.5 米，保留窄巷，车库前场接入社区支路 | [前](before/pc-homes.jpg) | [后](after/pc-homes.jpg) |
| 医疗区 | 急诊南侧划出落客带和两个车位，东侧转入院区支路，西侧步行线绕开墙角 | [前](before/pc-medical.jpg) | [后](after/pc-medical.jpg) |
| 车站 | 接驳环路移到广场西侧，通行带避开地下入口，站桥南引道绕过桥墩 | [前](before/pc-metro.jpg) | [后](after/pc-metro.jpg) |
| 北港 | B03 保留原装卸月台，取消沿铁路重叠的车行道。在 x=175.65、231 设置平交嵌板，北线接出货运闸 | [前](before/pc-freight.jpg) | [后](after/pc-freight.jpg) |

改动后逐区运行地图校验和 9 项河城及道路测试，保留 [阶段画面](checks/)。连续步行检查发现发电机、旅店背墙、戏院角部、长椅、急诊外墙、桥栏及保税区路障附近有穿越实体的步行线，最终铺装已避让。仅静态标记与低坡沿不新增障碍。建筑、封锁墙和掩体直接使用游戏实体数据，碰撞和视线共用。地表颜色和物理数据图已重新烘焙。

## 点位对照

[完整坐标和逐种子偏移](audit.json) · [占地对照](footprints.json) · [门禁与连通](map.json) · [多种子结果](walk.json)

对照 0 到 249 和下表 8 个行动种子。出生点、三个出口、三处楼梯、两处门禁手柄、100 个搜索点及敌人配置锚点均未移动。逐种子检查物资、敌人和事件身份、用途、楼层及位置。物资和事件落点无变化。自动避障仅令两名巡逻兵的实际出生坐标不同，南岸 south-patrol-0 涉及 41 个种子，最大偏移约 1.49 米。车站 metro-patrol-0 涉及 31、224，最大约 0.50 米。未调整敌人数量、伤害、等级和掉落预算。

| 移动的功能物件 | 原位置 (x,y) | 新位置 (x,y) |
|---|---|---|
| 南岸沙袋 | 31,213 | 31,212.5 |
| 东侧沙袋 | 46,194 | 51.5,194 |
| 检疫卡车 | 38.5,221.5 | 38,224 |
| 检疫路障 | 17,222 | 16,222.2 |
| 车站公交车 | 97,83 | 97.3,82 |

4 段封锁墙、4 个建筑分翼的占地变更及 20 盏沿路灯位的移出、移入坐标均列在 audit.json 的 layout 字段。保留 91 个建筑分翼、47 个掩体、97 件室内设施。静态车道未检测到路边道具侵入。地图遍历检查了 250 个种子、34 种碰撞布局、25,000 个搜索点、19,500 个敌人生成位置与 116 个车队事件。三座桥均连续检查桥面，楼梯分别验证地上地下。门洞测试包含 4 栋完整室内及 18 个半开放室内，门禁分别测了锁定及解锁状态。

## 路线实测

原有自动玩家 [2.0 原始数据](../art2/routes.json) 和 [2.1 原始数据](routes.json) 均重跑并与记录逐字节核对。使用相同配装和种子，单位为游戏秒及场景米。阵亡样本的路程止于失败地点，缩短不代表更快抵达。

| 线路 | 种子 | 秒数 前 → 后 | 距离 前 → 后 | 搜索次数 前 → 后 | 两版结果 |
|---|---:|---:|---:|---:|---|
| 南岸 |806|61.3 → 61.3|250 → 250|7 → 7|撤离|
| 南岸 |902|60.8 → 60.8|246 → 246|7 → 7|撤离|
| 跨区 |807|162.5 → 148.9|713.4 → 644.8|10 → 9|阵亡|
| 跨区 |910|169.2 → 169.2|750.3 → 750.3|10 → 10|阵亡|
| 北港 |808|142.9 → 139.3|596.7 → 592.5|7 → 7|阵亡|
| 北港 |919|145.2 → 145.2|596.2 → 596.2|7 → 7|阵亡|
| 北港低配 |918|113.6 → 110.8|506.5 → 494.0|7 → 7|阵亡|
| 北港低配 |920|133.0 → 133.0|595.8 → 595.8|7 → 7|阵亡|

为单独检查高危路线未走到的出口，追加 [4 条短线 × 3 个种子](exits.json)。种子为 806、807、808，西岸直出用救济装备，其余为重装。全部从出生点正常移动、搜刮、遇敌、切层并按游戏规则结算。没有瞬移，最大单步 0.267 米。只有后两条需要切层。

| 路线 | 耗时 | 结果 |
|---|---:|---|
| 检疫台、工具柜、营房至西岸渡口 |30.3 秒|3/3 撤离|
| 便利店、面包房至东堤 |74.8–76.9 秒|3/3 撤离|
| 夜市入地下、维修梯出至北线货运闸 |105.1–106 秒|3/3 撤离|
| 夜市入地下、信号站出至西岸 |101.9–103.2 秒|3/3 撤离|

## 验证与限制

[GitHub 回归](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/48990948285) 执行 npm ci、npm test、npm run build 和 REQUIRE_WEBGL=1 npm run test:browser。100 项测试通过，浏览器回归 18 通过、8 按配置跳过。构建仍有主 JS 821.16 kB 的体积警告。[Pages 发布](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/49030455946) 后核对版本、两张地表 WebP 和 12 对在线图片，分别从 [桌面](live-desktop.json) 和 [触屏模拟](live-mobile.json) 进入透视 WebGL 战局并验证输入。

全图用游戏 atlasBase 绘制。实景在 Chromium 软件 WebGL 中固定种子 806、朝向、相机和渲染时间，桌面 1280×800 均衡、触屏模拟 844×390 性能。没有 iPhone、Android 或实体显卡验收。自动玩家高危长线仍未完成撤离。独立目录在 main 下次全量同步时有被清理的风险，未更改正式发布流程。

### 复测

根目录使用 Node 22 或更高版本。将 BASELINE_ROOT 指向基线 af35c31 的独立工作树。另启 Vite 并把 QA_URL 指向其 /?qa 页面。

```sh
node tests/verify-map.mjs
WALK_REPORT=/tmp/walk21.json node tests/v10b-walk.mjs
FOOTPRINT_REPORT=/tmp/foot21.json node tests/environment-footprints.mjs
REPORT=/tmp/points21.json node tests/art21-audit.mjs
ROUTE_REPORT=/tmp/routes21.json node tests/v09-routes.mjs
EXITS_REPORT=/tmp/exits21.json node tests/art21-exits.mjs
EVIDENCE_DIR=/tmp/desktop21 node tests/art21.mjs
PHONE=1 VIEWS=medical,freight EVIDENCE_DIR=/tmp/touch21 node tests/art21.mjs
```
