# Art Upgrade 2.2 · 南岸检疫线与霓虹街市

[打开游戏](https://zhanghaoyu49.github.io/ember-quarantine/art22/) · [拖动比较 17 组实机场景](https://zhanghaoyu49.github.io/ember-quarantine/art22/review/) · [资产目录](ASSETS.md) · [代码审查](https://github.com/zhanghaoyu49/ember-quarantine/pull/9)

以 2.1 街区分支 `076d932` 为基准。游戏代码与模型提交 `a5acb95`，独立 Pages 预览提交 `b4b155d`。未合并 main。当前主站的发布任务会清理额外目录，因此未来正式版全量发布时需要保留预览目录或重新部署。

## 实机观察与调整

- 初版检疫棚、便利店和戏院在街上看起来像敞开的后墙，招牌没有支撑。新版本把承重基座和室内墙体分开，屋面、檐口和上层外立面整组移除。封顶时隐藏后墙陈列，门内有已进入视野的敌人时提前切顶，近墙逐段淡化。
- 第一轮横屏检查发现门架字牌未传入宽度，导致几何边界出现非数值。修正后增加所有顶点属性的有限值断言。区分检疫分流、商摊和货运检修的地面标记，保留原车道与人行通路。
- 第二轮桌面检查发现商铺平屋顶重复、出生点外沿缺少地表细节。增加便利店储水罐、戏院双天窗与屋面设备脚印，补充边界外勤务道路的湿沥青和栏杆。缩减柜台模型的细小倒角，压缩共享图集。
- 使用种子 806 的静止首帧，时钟 20:00，固定镜头和朝向。镜头矩阵由正式透视控制器产生，关闭前视和震动，隐藏临时消息。场景中保留实际 HUD、方向视野和现有照明。桌面与触屏横屏均使用 Chromium WebGL，图像保存为 JPEG。全套原图在 [before](before/) 和 [after](after/)。

| 观察内容 | 2.1 | 2.2 |
|---|---|---|
| 检疫门架与通车位 | [改前](before/pc-entry.jpg) | [改后](after/pc-entry.jpg) |
| 检疫篷顶与分流通道 | [改前](before/pc-tent.jpg) | [改后](after/pc-tent.jpg) |
| 棚内医疗柜 | [改前](before/pc-inside.jpg) | [改后](after/pc-inside.jpg) |
| 车辆检修 | [改前](before/pc-depot.jpg) | [改后](after/pc-depot.jpg) |
| 连排骑楼 | [改前](before/pc-arcade.jpg) | [改后](after/pc-arcade.jpg) |
| 春禾便利店 | [改前](before/pc-shops.jpg) | [改后](after/pc-shops.jpg) |
| 柜台、隔墙与侧门 | [改前](before/pc-aisle.jpg) | [改后](after/pc-aisle.jpg) |
| 街市摊位 | [改前](before/pc-market.jpg) | [改后](after/pc-market.jpg) |
| 戏院 | [改前](before/pc-cinema.jpg) | [门内巡逻员](after/pc-cinema.jpg) · [沿街屋面](after/phone-flyloft.jpg) |
| 旅店 | [改前](before/pc-hotel.jpg) | [大堂](after/pc-hotel.jpg) · [外侧阳台](after/phone-balcony.jpg) |

手机横屏保留入口、篷顶、室内、骑楼、便利店、侧门和摊群七对机位。独立的 [手机](after/phone-contact.jpg) 和 [桌面](after/pc-contact.jpg) 显隐测试在计时结束后指定巡逻员位置。门内可见时移除店顶，退至实墙后敌人隐藏、屋顶恢复，返回时重新切顶。没有关闭战争迷雾。横屏能够区分角色轮廓、柜台与通道，细小店名和商品标签仍不适合远距离阅读。

## 性能与限制

同一云端环境、软件 SwiftShader，桌面 1280×800 均衡档，触屏 844×390 性能档。每点恢复同一 78 人战局，预热 5 帧后采 20 帧，逻辑步长 1/30 s，计入逻辑、渲染、小地图和同步读取像素等待。首轮按完整取景顺序采集，列中左为 2.1，右为 2.2。纹理与几何取 Three.js 资源计数，不能等同显存字节。

| 机位 | 均值 ms | P95 ms | 绘制调用 | 三角面 | 几何 | 纹理 |
|---|---:|---:|---:|---:|---:|---:|
| 桌面检疫入口 | 896.39 → 1216.67 | 942 → 1559.3 | 113 → 121 | 29751 → 33231 | 120 → 129 | 31 → 34 |
| 桌面便利店 | 1269.22 → 1951.20 | 1344.2 → 2126 | 160 → 141 | 37213 → 37553 | 231 → 234 | 40 → 43 |
| 横屏检疫入口 | 69.89 → 115.40 | 91.4 → 149.8 | 112 → 117 | 29237 → 32417 | 110 → 116 | 19 → 20 |
| 横屏便利店 | 109.03 → 169.16 | 135.5 → 224.6 | 138 → 133 | 33211 → 37719 | 188 → 194 | 24 → 25 |

原始数据见 [桌面改前](before/pc.json)、[桌面改后](after/pc.json)、[手机改前](before/phone.json)、[手机改后](after/phone.json)。

针对手机横屏另跑 2.1 → 2.2、2.2 → 2.1 两轮短序列，仅访问入口、便利店，各版本每点合计 40 帧。[复测数据](bench/)显示检疫入口平均 80.77 → 107.33 ms（+32.9%），P95 105.4 → 143.8 ms。便利店平均 120.28 → 136.75 ms（+13.7%），P95 160 → 173.7 ms。商业街合批后绘制次数下降，但采样总耗时上升。现有数据无法单独归因于着色、填充率或云端调度。后续优先在真机分析入口地贴、外围湿路面和屋面多层覆盖，评估性能档缩小图集与远处机组降级。未验证真实 iPhone、Android、独显电脑帧率、长时间温升及显存峰值。

## 验收

- [GitHub Actions](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/49046042747) 对游戏提交执行 npm ci、npm test、npm run build 和 REQUIRE_WEBGL=1 npm run test:browser。102 项单元测试通过，浏览器 18 项通过、8 项按桌面和触屏项目条件跳过，无失败。构建主包 832.26 kB，gzip 254.57 kB，仍有 Vite 500 kB 提醒。工作流还有 Node 20 版 Actions 弃用提醒。
- 本地地图验证 252 × 252、91 个建筑分翼、18 个室内、100 个搜索点、78 名敌人、3 个出口。新增测试覆盖两个街区共 34 个分翼、门架、7 间切顶室内、近侧墙体淡化、主门和侧门射线、柜台挂点与重复加载材质复用。
- [路面占用](footprints.json) 前后一致，47 处掩体、97 件室内设施、道路侵入为零。[250 种子走查](walk.json) 覆盖 25,000 个搜索点、19,500 个敌人检查，三梯、三桥、三个撤离点。四路线各 3 种子共 [12 次成功撤离](exits.json)，记录与 2.1 逐字节相同。均为自动测试。
- 不改变物资、存档、敌人、真实通路和操作。部分外墙服务门为关闭状态，无法进入。门架沿用原装饰物属性，不新增实体柱碰撞。

[Pages 部署](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/49046547639)通过。公开网址返回 HTTP 200，版本号与游戏提交一致。[桌面鼠标](live-desktop.json)与[手机横屏触控模拟](live-mobile.json)均进入透视 WebGL 战局，弹药由 30 降到 29，页面未抛出异常。桌面及 390 × 844 竖屏对比页均成功解码 17 组等宽图片，测试过滑块和横向溢出。

## 复测

在基线工作树和当前工程各启动 Vite。以下命令在当前仓库运行，示例基线端口为 4482，当前端口为 4483。BENCH=1 PHONE=1 可单独测横屏两处机位。

```sh
QA_URL=http://127.0.0.1:4482/?qa BASELINE=1 EVIDENCE_DIR=/tmp/before22 node tests/art22.mjs
QA_URL=http://127.0.0.1:4483/?qa EVIDENCE_DIR=/tmp/after22 node tests/art22.mjs
QA_URL=http://127.0.0.1:4483/?qa EXTERIORS=1 PHONE=1 EVIDENCE_DIR=/tmp/ext22 node tests/art22.mjs
BASELINE_ROOT=/tmp/eq22-base FOOTPRINT_REPORT=/tmp/foot22.json node tests/environment-footprints.mjs
WALK_REPORT=/tmp/walk22.json node tests/v10b-walk.mjs
EXITS_REPORT=/tmp/exits22.json node tests/art21-exits.mjs
```
