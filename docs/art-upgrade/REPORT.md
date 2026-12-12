# 北港保税仓 B03 · Art Upgrade 1.0 第一阶段验收

[进入游戏](https://zhanghaoyu49.github.io/ember-quarantine/art-port/) · [拖动查看七组实机对比](https://zhanghaoyu49.github.io/ember-quarantine/art-port/review/) · [桌面拼图](comparison.jpg) · [手机拼图](mobile.jpg) · [美术规范](../art-direction.md)

基线为 V1.1B 的 `d562e55`，游戏代码为 `968ffec`。北港样板位于地图东北部，南门中心 (202.5,63)，东门 (227,51.74)。正常出击仍从南岸开始。评审使用开发态固定机位，不在正式版增加传送、修改敌人或改变存档。

## 机位与观察

|机位|角色坐标 / 朝向（弧度）|原版|升级后|
|---|---|---|---|
|铁路南门|203,69 / −1.57|[图](before/approach.jpg)|[图](after/approach.jpg)|
|仓内主通道|199,54 / 0.32|[图](before/inside.jpg)|[图](after/inside.jpg)|
|门槛与叉车|202,61 / −1.57|[图](before/gate.jpg)|[图](after/gate.jpg)|
|东门|229,55 / π|[图](before/east.jpg)|[图](after/east.jpg)|
|检查站对照|26,207 / −0.55|[图](before/checkpoint.jpg)|[图](after/checkpoint.jpg)|
|横屏触控|同南门|[图](before/landscape.jpg)|[图](after/landscape.jpg)|
|竖屏触控|同仓内|[图](before/portrait.jpg)|[图](after/portrait.jpg)|

原版在铁路上就能看到深处的货架，屋顶只有横梁和一条局部屋面。仓库与路边的亮度过于接近，货架顶板压住货物，矩形叉车缺轮胎。现有角色、HUD 和方向性迷雾已经形成清楚的战斗层级。本轮控制仓库材质的明度和局部灯光，不给游戏角色和交互加描边。

1. [第一轮](iteration1/approach.jpg)补完整屋面、天窗、上下墙和货区地坪。发现门头上方仍开缝，切顶时门框一并消失，屋面喷码过大。
2. [第二轮](iteration2/gate.jpg)收小屋号，补齐门楣并分开保留低位门柱。增加排气机、排水口、叉车车轮与护顶。检查[侧面](iteration2/east.jpg)后发现东门缺少路面受光，货架重复感仍强。
3. [第三轮](iteration3/east.jpg)补侧门贴地灯光、地面边线和成组桶装货、篷布封包。仓外渲染量增加。进一步剔除完整不透明屋顶下的静态货架，草簇由球面改成少面片，去掉重叠顶板。射线测试发现单面板从下方无法触发遮挡淡出，已改成双面。再次实拍确认切顶时货架恢复。
4. 切顶、近墙淡化、迷雾、楼层和可见物品仍由旧系统管理。三张 WebP 合计 578,320 字节。只在样板加载时创建，后续流入复用。门头受光采用烘焙与顶点衰减近似，静态光斑不会随动态遮挡变化。

## 性能

Chromium SwiftShader 软件 WebGL，种子 806，78 名敌人。游戏逻辑按 1/30 秒步进，每帧提交场景和小地图并回读一个像素等待完成。下表均为同步耗时，不能当作硬件帧率。截图固定角色、暂停模拟，计时阶段独立重启战局并运行 AI。每组预热 6 帧，统计后 20 帧，P95 为最近秩。帧耗时受两核共享环境调度影响。

|南门同机位|平均毫秒|P95 毫秒|绘制调用|三角面|几何 / 纹理|
|---|---:|---:|---:|---:|---:|
|[PC 原版](before/desktop.json)|1443.37|1545.0|74|26365|124 / 24|
|[PC 第三轮](iteration3/desktop.json)|1638.81|1732.5|74|37455|117 / 20|
|[PC 最终](after/desktop.json)|1548.35|1627.8|74|30075|117 / 20|
|[手机原版](before/mobile.json)|135.51|165.9|74|26531|105 / 19|
|[手机第三轮](iteration3/mobile.json)|177.75|221.2|75|37623|112 / 24|
|[手机最终](after/mobile.json)|179.00|222.5|75|30243|104 / 18|

PC 1280×800 中档，手机模拟 844×390 低档。优化后南门比第三轮少约 7,380 个三角面；首组 PC 和手机模拟耗时比原版增加 7.3% 和 32.1%。手机端减少面数没有带来可确认的帧时改善。纹理数为 Three.js 当帧已上载计数，不能代替显存分析。

另用[同一浏览器连续复测](phone-repeat.json) 844×390 触控模拟，实际绘制缓冲 565×261，每处预热 10 帧再采集 40 帧。南门平均 137.55 → 164.84 ms（+19.8%），P95 167.2 → 222.3 ms，调用 72 → 73。仓内平均 200.89 → 170.59 ms（−15.1%），P95 304.6 → 225.2 ms，调用 61 → 54。开销集中在室外。不同批次波动较大，需在真实设备复测。没有验证独立显卡、iPhone Safari、Android 真机、发热或长时间运行。

## 验证

- 本地 npm ci、npm test、npm run build 通过。94 项自动测试通过，包含存档、基地、战斗、装备、视野、碰撞及新几何测试。Vite 仍有主包超过 500 kB 的警告。
- [250 种子走查](walk.json)覆盖 34 种碰撞布局、25,000 次搜索点和 19,500 次敌人点位检查、三座桥、三个地铁入口、三个撤离点。原地图 252×252，91 个建筑分翼，18 个室内空间和 100 个物资点不变。
- 本地生产包强制 WebGL 启动测试桌面和移动模拟均通过。[GitHub 完整验证](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/48983554504)对游戏提交执行 REQUIRE_WEBGL=1 npm run test:browser，18 项通过，8 项按平台条件跳过，零失败。包含搜刮撤离、鼠标与触控、100 次连点、双拇指、基地、仓库和视野。WebKit 用例为浏览器模拟。
- 发布候选分支 [PR #6](https://github.com/zhanghaoyu49/ember-quarantine/pull/6) 保留基线。通过验证后从同一游戏提交的本地生产构建发布到 [Pages 独立子目录](https://github.com/zhanghaoyu49/ember-quarantine/commit/5cca21b)，不替换根目录和 combat。相同域名不同路径仍共享浏览器本地存档。若未来主分支全量覆盖 Pages，需要一并保留评审目录。

## 变更与复现

- 新增 `src/world/bondedWarehouse.js`、`src/world/portKit.js` 和 `art/bake-port.py`，产出 `public/art/port/{floor,apron,roof}.webp`。
- 修改 `src/world/cityScenery.js`、`src/world/landmarkKits.js`、`src/game/buildingFade.js`。保税仓单独选用新外壳，叉车沿用原场地记录。新增 `tests/port.test.mjs`、`tests/art-port.mjs`、`tests/port-profile.mjs`。
- `docs/art-direction.md` 和本目录记录规格、迭代截图、游戏对照页、实测数据。复现时使用两个 Vite 服务分别启动基线与新分支。安装 Playwright Chromium 后在新分支执行以下命令，输出到新的目录避免覆盖已归档截图。

```sh
QA_URL=http://127.0.0.1:4460/?qa EVIDENCE_DIR=/tmp/port-before node tests/art-port.mjs
QA_URL=http://127.0.0.1:4461/?qa EVIDENCE_DIR=/tmp/port-after node tests/art-port.mjs
BASE_URL=http://127.0.0.1:4460/?qa QA_URL=http://127.0.0.1:4461/?qa node tests/port-profile.mjs
```

下一阶段先在真机测量跨区时的贴图上传与室外填充耗时，评估性能档屋面简化和纹理压缩，再把双入口切顶与受光规则用于冷链月台。其他城区继续保留原有结构和美术。

## 公开入口复核

[部署记录](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/48984031970) 显示发布成功。公开地址返回 HTTP 200，version.txt 和本地游戏提交一致，三张 WebP 逐字节核对一致。[桌面实测](live-desktop.json) 与 [横屏触控模拟](live-mobile.json) 均从公开首页进入透视 WebGL 战局并完成首次开火，弹药 30 → 29，未捕获页面脚本异常。对照页在桌面和 390 × 844 模拟浏览器逐一切换七组机位，图片解码、同尺寸和分界线交互通过。云浏览器默认不信任工作区网络代理证书，先用系统信任链核验公开域名和证书，再对自动化浏览器仅放行该证书的公钥。未改变游戏或玩家浏览器的安全设置。
