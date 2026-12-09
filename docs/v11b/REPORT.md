# V1.1B 角色视野与战争迷雾

基线为战斗分支 `342e9e3`，对应已发布游戏 `b0cc663`。使用同一城市种子 806、角色坐标、观察方向和透视相机采集旧版与新版。PC 代表图采用 1152×720 中档，手机使用 Chromium 触屏模拟、844×390 横屏与 390×844 竖屏低档。截图均来自 WebGL。

## 画面

[六区与地下同机位对照](comparison.jpg) · [三种处理与全向遮挡样张](variants.jpg) · [手机横竖屏对照](mobile.jpg)

| 位置 | 旧版 | 新版 |
| --- | --- | --- |
| 南侧检查站维修间 | [旧](before/checkpoint.jpg) | [新](after/checkpoint.jpg) |
| 商业街转角 | [旧](before/market.jpg) | [新](after/market.jpg) |
| 居民街口 | [旧](before/residential.jpg) | [新](after/residential.jpg) |
| 社区花园院落 | [旧](before-extra/courtyard.jpg) | [新](after-extra/courtyard.jpg) |
| 急诊走廊 | [旧](before/hospital.jpg) | [新](after/hospital.jpg) |
| 中央站入口 | [旧](before/station.jpg) | [新](after/station.jpg) |
| 地下维修线 | [旧](before/underground.jpg) | [新](after/underground.jpg) |
| 港区广场 | [旧](before/harbor.jpg) | [新](after/harbor.jpg) |
| 北港保税仓内 | [旧](before-extra/warehouse.jpg) | [新](after-extra/warehouse.jpg) |

检查站样张中，强描边会在近身感知圈和建筑投影相交处形成额外的线条。品质档采用 B，在视野外混合半径 1.4 渲染像素的四点采样。均衡和性能档采用 A。初版墙脚的明暗过渡偏硬，复查后把墙边过渡起点从墙前 0.12 单位调整到 0.58，少量抬高冷灰暗部，保留道路与家具轮廓。[初版](iteration-checkpoint.jpg) · [复查](after/checkpoint.jpg)

## 规则与实现

- 正面范围 150°，距离 32 单位，近身范围 4 单位。外缘柔化宽度为 1.6 单位与 7°。同层实际遮挡始终生效。原生天顶武器射程 28 单位，保留远距离射击空间。
- 视野贴图有 256 个方位，以真实墙体、有效掩体、关闭的门和地下可行走边界生成距离。街面从空间索引取周边墙体，每个墙体只更新可能相交的角度。原地转身只更新朝向。相机深度逆投影将屏幕上的墙、屋顶和路面还原至世界坐标。
- 敌人模型、倒地角色、枪口火光、小地图敌标、自动瞄准、战利品与命中粒子均单独检查精确视线。盲射仍然结算伤害。击败计数在观察到击败或发现遗体后更新。高威胁敌人的方向提示和守卫冲击落点可以在看不到攻击者时提供预警。
- 基地使用独立场景渲染。Canvas 回退使用投影后的遮挡多边形。触屏保留近身辅助、自主转向及现有开火键。
- PC/手机采集使用软件图形后端。本轮没有物理 iPhone、Android 或独立显卡的热稳定性和帧率记录。

## 战斗回归

针对六种武器、三档距离、静止与移动目标的 36 组对照，以及 5 单位持续暴露与多人组合，复跑上一版测量。完整 JSON 与 V1.1A-3 最终数据逐字节一致，SHA-256 为 `255fd6a8ab0bde2dd4410aed07fffb8b251a61951fef416c5ff935a231e44c5b`。无遮蔽普通双人组平均存活 4.69 秒，Boss 混合组为 5.233 秒。[原始输出](threat.json)

## 复现

`npm ci`、`npm test`、`npm run build`、`REQUIRE_WEBGL=1 npm run test:browser`。通过开发服的 `/?qa` 运行 tests/vision-gallery.mjs、tests/vision-corner.mjs 与 tests/vision-benchmark.mjs。画廊支持 QA_URL、EVIDENCE_DIR、VISUAL_ONLY、PHONE、SHOTS 和 VARIANTS，性能脚本还需要 BASE_URL 指向旧版本开发服。采集图像时固定角色位置，实际性能测试独立运行模拟和渲染。

## 专项检查

- 本地单元及集成回归 93 项通过。地图验证记录 252×252、91 个建筑分翼、18 间可探索建筑、100 个搜索点、78 名敌人、3 个出口及 203784 个连通的半单位采样格。
- 在四个固定位置对照了每个方位的遮挡纹理和实际弹道，共 1024 条射线。最大允许误差为 0.064 场景单位，即 8 位距离纹理的半个量化间隔。
- 医院走廊中，敌人在 (23,77)，角色从 (26.5,82) 的墙后移至 (23.5,81.5) 的门口，再背转并回到墙后。模型、自动锁定和曳光四步结果均为隐藏、显示、隐藏、隐藏，生命值始终为 60。[浏览器实测](corner.json)
- 手动盲射专项验证了伤害结算、远端击败提示隐藏、发现遗体后只确认一次击败。Canvas 路径通过独立的无 WebGL 启动检查。[回退截图](canvas.jpg)

## 同条件性能对照

在同一云主机上固定 Chromium/SwiftShader、CPU 亲和性、种子 806、视口、画质及往返移动输入。每个样本保留 78 名敌人和 AI。预热 10 帧，测量 40 帧。帧耗时包含游戏逻辑、绘制、小地图以及强制等待渲染完成的单像素读回。下表中的毫秒值用于比较此次软件渲染测试；手机列使用触屏模拟视口。

| 条件 | 平均耗时，旧 → 新（ms） | P95，旧 → 新（ms） | 绘制调用，旧 → 新 | 纹理，旧 → 新 |
| --- | ---: | ---: | ---: | ---: |
| 桌面 1024×640，中档 | 2145.4 → 2179.4 | 2946.4 → 2864.4 | 110 → 110 | 20 → 22 |
| 横屏 844×390，低档 | 332.0 → 223.7 | 546.0 → 358.2 | 108 → 109 | 18 → 21 |

中档复用原有全屏合成，低档增加一个全屏三角形。软件测试中的桌面平均耗时上升约 1.6%，手机视口的采样耗时下降。每种条件仅采集一轮，真机 FPS、持续发热及数分钟后的 iPhone 卡顿仍待设备验收。[逐项数据](performance.json)

## 发布

GitHub Actions 在游戏提交 `4908003` 上通过 npm ci、npm test、生产构建与 REQUIRE_WEBGL=1 浏览器回归。云工作区访问 Actions 产物存储时返回 403，发布包由同一提交和锁文件在本地重新构建。Pages 发布提交为 `f4f0abc`，范围限于现有 combat 试玩目录；Vercel 从该固定发布提交同步。原分支保留，改动在 PR #5 审查。[GitHub 验证](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/48162035591) · [源码评审](https://github.com/zhanghaoyu49/ember-quarantine/pull/5)

[GitHub Pages 试玩](https://zhanghaoyu49.github.io/ember-quarantine/combat/) · [Vercel 备用试玩](https://ember-quarantine-combat-review.vercel.app/)

已在干净浏览器会话核对两站的 version.txt，分别使用桌面鼠标和横屏触控从公开首页进入战局。两次均进入透视 WebGL，首发弹药从 30 降至 29，页面异常计数为 0。[Pages 实测](live-pages.json) · [Vercel 实测](live-vercel.json)

同一云主机上与截图任务并行的初次本地浏览器回归出现 2 项桌面超时，另有 3 个 WebKit 项目因运行库识别失败未执行。补齐运行库后，桌面拾取、撤离并再次出击通过；WebKit 的音频恢复和连续 100 次触屏开火通过，双拇指协议用例按项目配置仅在 Chromium 执行。

### 基地出击后的首次鼠标瞄准

在本地软件 WebGL 的基地建设 → 出击流程中，曾出现首次鼠标转向的 15 秒断言超时。固定鼠标、不重发移动事件并继续观察，角色仍会转向。开发态观测记录为屏幕 (820,370) 投影到地面 (11.257,237.635)，角色朝向约 −1.025 弧度。更新了生产版浏览器回归，仅首次瞄准给冷启动保留较长观察时限；随后反方向移动鼠标必须在常规时限内转过 90°，两次移动均不耗弹，点击后才消耗弹药。该用例在本地真实 WebGL 通过。此追加提交只修改测试和报告，两个试玩入口继续提供已验证的游戏提交。
