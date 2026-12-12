# 余烬封锁区 · Art Upgrade 2.0

[进入试玩](https://zhanghaoyu49.github.io/ember-quarantine/art2/) · [拖动对照](https://zhanghaoyu49.github.io/ember-quarantine/art2/review/) · [PC 合图](comparison.jpg) · [手机模拟合图](mobile.jpg) · [审查改动](https://github.com/zhanghaoyu49/ember-quarantine/pull/7)

基线 `art/upgrade-1-port@dbdd156`。独立分支 `art/upgrade-2-surfaces` 的材质提交 `56be0b3` 和光照提交 `105518d` 可分别审查。正式主分支未合并。预览使用 gh-pages 下单独的 art2 目录。后续 main 全量发布会清理额外目录，长期保留需调整发布工作流或独立托管。

## 实机检查与修正

第一轮发现 B03 以外的车道、检查站空地和站前广场大面积近似单色。路面与路肩主要靠轮廓区分，病床下方缺少接触暗部。屋面纹理在坡面上拉伸，灯色跟着玩家切区改变。

1. 将道路、路肩、院落、车站大板、底部遮蔽与灯具反光离线烘焙。用共享高度、粗糙度和金属覆盖数据替换旧的颜色兼凹凸贴图。第一轮 [居民区试片](material/phone-homes.jpg) 的多重轮迹过深，第二轮缩短轨迹并减弱对比，保留局部路面修补与排水口杂草。城市物理图降至 1024²，约 651 KiB，基色保留 3072²。
2. 复核 [室内试片](light/phone-medical.jpg) 和 [港区试片](light/phone-freight.jpg)。用合批接触影压住墙脚、家具和摊位。按实际灯位选色，环境使用指数过渡，正常步行约 0.83 秒走完 95% 的色差。仅初次放置和超过 12 米的跳转直接就位。室内、地下分别调整主光和天光。视野计算、相机和战斗未改。
3. 最终核对两种视口各八对图片。B03 喷码、装卸口、黄黑警示线和轨道保留。积水按排水位置生成并合为一次绘制，中高档使用静态环境立方贴图，动态角色不会出现在倒影里。未添加全屏通道。17 类原创建材与城市底图共 36 张 WebP，文件合计 2,857,104 字节。贴图按需加载，体积不等于显存。

[材质规格和生成指令](../art-direction.md) · [模块索引](../../PROJECT_MAP.md)

## 机位

种子 806，暂停在战局 20:00，渲染时钟每处从 5 秒开始，固定两次 0.2 秒更新。锁定方向、相机中心，关闭前视和震动。PC 1280×800 均衡档，触控模拟 844×390 性能档。另有 PC 品质档中央站桥及 390×844 竖屏仓内。下表链接均按升级前、升级后排列。

| 场景 | 坐标与弧度 | PC | 手机模拟 |
|---|---|---|---|
|南岸检查站|10, 235, -1.42|[前](before/pc-south.jpg) / [后](after/pc-south.jpg)|[前](before/phone-south.jpg) / [后](after/phone-south.jpg)|
|商业街|104, 172, 0.2|[前](before/pc-market.jpg) / [后](after/pc-market.jpg)|[前](before/phone-market.jpg) / [后](after/phone-market.jpg)|
|居民区|213, 174, -1.7|[前](before/pc-homes.jpg) / [后](after/pc-homes.jpg)|[前](before/phone-homes.jpg) / [后](after/phone-homes.jpg)|
|医疗区|33, 86, 0|[前](before/pc-medical.jpg) / [后](after/pc-medical.jpg)|[前](before/phone-medical.jpg) / [后](after/phone-medical.jpg)|
|中央车站|117, 86, 1.55|[前](before/pc-metro.jpg) / [后](after/pc-metro.jpg)|[前](before/phone-metro.jpg) / [后](after/phone-metro.jpg)|
|地下站台|117, 86, 1.55|[前](before/pc-platform.jpg) / [后](after/pc-platform.jpg)|[前](before/phone-platform.jpg) / [后](after/phone-platform.jpg)|
|北港保税仓|203, 69, -1.57|[前](before/pc-freight.jpg) / [后](after/pc-freight.jpg)|[前](before/phone-freight.jpg) / [后](after/phone-freight.jpg)|
|中央站桥|105, 119, -1.5|[前](before/pc-high.jpg) / [后](after/pc-high.jpg)|—|
|B03 仓内|199, 54, 0.32|—|[前](before/phone-portrait.jpg) / [后](after/phone-portrait.jpg)|

## 北港室外性能

在同一云端 Chromium SwiftShader 环境顺序执行。B03 南侧 (203, 69)，朝向 −1.57，重启战局后按 1/30 秒步进，78 名敌人在场。每帧包括游戏逻辑、WebGL、地图和一次 1 像素同步读回，预热 6 帧后测 20 帧。同步读回会放大软件渲染耗时。P99 是该短样本的最大值，不能外推真实 GPU 帧率。启动耗时为点击出击至 WebGL 角色就绪的单次观测，不含首页加载，也不能证明全部纹理上传结束。

| 视口 | 平均 ms | P95 ms | P99 ms | 启动 ms | 绘制调用 | 三角面 | 几何 / 纹理 |
|---|---:|---:|---:|---:|---:|---:|---:|
| [PC 前](before/pc.json) |1715.12|2311.9|2882.9|2524|74|30075|230 / 42|
| [PC 后](after/pc.json) |1299.48|1365.4|1487.8|1961|76|30257|262 / 46|
| [触控前](before/phone.json) |180.55|222.0|387.0|3144|75|30243|225 / 41|
| [触控后](after/phone.json) |104.76|125.1|158.3|3155|77|30269|238 / 28|

PC 平均耗时下降 24.2%，触控模拟下降 42.0%。绘制调用均增加 2 次，PC 驻留几何增加 32，纹理增加 4。触控端冷启动未见改善。

另外在暂停快照上分别排除局部绘制，各取 7 帧中位数。只用于定位瓶颈，未混入上表。耗时单位为毫秒。

| 触控模拟 | 完整画面 | 隐藏 B03 透明件 | 去掉屋顶无贴图构件 | 降低像素比至 0.47 |
|---|---:|---:|---:|---:|
| 前 |171.7|168.2|130.9|90.2|
| 后 |98.2|103.2|94.6|66.9|

降低像素数影响最大。单独去掉透明件收益不稳定。保留原正式分辨率，优先让不透明大面写深度，降低北港贴图各向异性，性能档减少逐像素材质计算与活动灯，均衡档后处理采样方向由 8 减为 4。性能档首次进入不请求物理通道贴图，若从高档切回，缓存保留以便再次切换。

## 测试与限制

- 本地 npm ci、npm test（96 通过）、npm run build 通过。Vite 仍提示主 JS 814.12 kB 超过 500 kB。强制 WebGL 的桌面与手机初始化测试均过。[完整 CI](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/48987680184) 执行 REQUIRE_WEBGL=1 npm run test:browser，18 通过，8 按项目配置跳过。包括 Chromium 双指和旋转恢复，以及 WebKit 100 次触屏连点。
- [占地对照](footprints.json) 仍为 91 个建筑分翼、47 个掩体、97 个功能设施，未发现路边侵入。[地图走查](walk.json) 覆盖 250 个种子、25,000 个搜索点检查、19,500 个敌人检查、三座桥、三处楼梯与三个出口。
- 基线和新版分别执行 tests/v09-routes.mjs。[8 组自动玩家结果](routes.json) 的 SHA256 均为 `8a8e08d513da426988fbfeb19f728f37ed49404b0413731de75b8186d08517e0`。两次短途撤离，跨区两次和货运区四次阵亡。自动玩家未能成功完成高危路线。未为通过路线降低难度。
- [Pages 部署](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/48988060626) 后在线核对版本、两张城市贴图的原始字节和全部 16 对图片解码。[桌面输入](live-desktop.json) 与 [触控输入](live-mobile.json) 分别从公开网址进入透视 WebGL 战局，输入后弹量 30 → 29，无页面异常。
- 缺少实体显卡、iOS 和 Android 的现场数据。尚需真机连续跨区运行、显存峰值、CPU/GPU 分项、热降频和长局卡顿复测。下轮优先验证高画质的贴图驻留成本、地下站台重复构件及道路近景清晰度。

复测时分别启动基线和新版 Vite，用当前分支的同一脚本，顺序指向各自的端口与空输出目录。

```sh
QA_URL=http://127.0.0.1:4471/?qa EVIDENCE_DIR=/tmp/eq-capture node tests/art2.mjs
WALK_REPORT=/tmp/eq-walk.json node tests/v10b-walk.mjs
ROUTE_REPORT=/tmp/eq-routes.json node tests/v09-routes.mjs
```
