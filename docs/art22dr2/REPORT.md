# 北部货运港 · Art Upgrade 2.2-D R2

[独立试玩](https://zhanghaoyu49.github.io/ember-quarantine/art22dr2/) · [45 组滑动对照](https://zhanghaoyu49.github.io/ember-quarantine/art22dr2/review/) · [北港全图](after/port.svg) · [工业模块与材料](ASSETS.md) · [PR #13](https://github.com/zhanghaoyu49/ember-quarantine/pull/13)

北港在本轮开始时已有 [首轮 2.2-D](../art22d/REPORT.md)。R2 在 8a0c963 上继续，避免重复建设。由旧港吊桥向北通过检查线，沿东侧低温月台跨双线铁路，经过 B03 两座装卸门，北上至机修厂和 G07。西侧地磅、密库和油料站沿用既有实体。未重新生成城市，未变更敌人、收益、物品、存档或主线发布配置。

## 画面与空间

- [原始城区与首轮升级](https://zhanghaoyu49.github.io/ember-quarantine/art22d/review/) 保留 2.2-C 到 2.2-D 的连续建设记录。R2 对比页中 21 组桌面和 21 组手机横屏为 2.2-D 到 R2 实机。另三组图纸为 2.2-C 到 R2 的累计布局对照，沿用首轮地块图并更新标题，R2 未移动建筑、敌人和资源点。[总图](after/port.svg) · [北线吊场](after/yard.svg) · [仓储与铁路](after/warehouses.svg)
- 首轮检查在 [G07 西北柱](pass1/phone-pier.jpg) 发现柱套和横梁叠加遮住角色，[铁路空位](pass1/phone-transfer.jpg) 缺乏用途标识。拆开立柱和灯组，保留真实遮挡物，校正西道口绘制宽度，补上 [T3 装卸标线和排水沟](pass2/phone-transfer.jpg)。
- 第二轮放大 [同一支柱](pass2/phone-pier.jpg) 后，角色肩部仍受多层淡化构件干扰。分别调整遮挡瞬间柱、梁的目标不透明度，复查 [最终手机图](after/phone-pier.jpg) 和 [桌面图](after/pc-pier.jpg)。玩家远离后恢复原材质。守卫参与遮挡判断的前提是本来就能被玩家看见。
- 横屏与桌面都用种子 806、相同方位和镜头，关闭震动及前视，固定渲染时间，待贴图就绪后采样。仓内切顶、冷链月台、机修院、北排箱垛、铁路、门架、港务、能源和守卫战斗区的原始 JPG 见 [基准](before/) 与 [成品](after/)。这些是定位检查，不计为自然通关。

## 测试结果

[正式代码 CI](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/49110254758/job/151068116991) 基于 1d546a0 执行 npm ci、npm test、npm run build、REQUIRE_WEBGL=1 npm run test:browser。单元与集成 115 项通过，浏览器 18 项通过、8 项按项目跳过，0 失败。覆盖 Chromium、触屏模拟与 WebKit 手势。另用本地 Chromium WebGL 逐场景验证。构建主包 877.98 kB，gzip 273.04 kB，仍有超过 500 kB 的警告。Actions 的 Node 20 兼容警告待处理。

| 项目 | 记录 |
|---|---|
| [地图核对](audit.json) · [占地](footprints.json) | 41 条路共 3266 米，阻塞 0 米，建筑分翼 91，掩体 47，设施 108。关键位置未变。核验 18 个独立设备位置及与车道、步道的退界 |
| [种子走查](walk.json) | 250 个种子、34 套碰撞布局，25,000 次物资检查和 19,500 次敌人检查，三桥、三个楼梯口及三个出口。252 × 252，100 个搜索点，78 名敌人 |
| [自动撤离](exits.json) | 4 条路线 × 3 种子共 12 次成功，包含不同出口与两个地下走向。另对吊桥、道口、仓门、冷链和守卫通道逐段取样 |
| [守卫专项](warden.json) | 隔离其他敌人的 4 次追击及 24 次三阶段明暗面与避让判定通过。立柱保护不因淡化消失 |
| [完整自动路线](routes.json) | 8 次中短途 2 胜，跨区 2 败，北港方向 4 败，后者均经地下线抵达北港，在 warden 阶段阵亡。bossSeconds 只在完成击败后写入。与首轮逐条相同。没有取得完整击败守卫并撤离的样本，不把孤立测试当作通关 |

## 性能

Chromium SwiftShader 软件 WebGL，桌面 1280 × 800 均衡档，手机模拟 844 × 390 性能档，78 名敌人正常更新。每帧模拟 1/30 秒，执行渲染、小地图及同步读回一个像素，单位为毫秒。每个场景先预热 6 帧后采 20 帧，P95 使用升序第 19 帧。绘制和资源计数取末帧 WebGLRenderer.info，受场景驻留、异步素材及渲染通道影响。下表是 [桌面基准](before/pc.json) → [桌面成品](after/pc.json)、[手机基准](before/phone.json) → [手机成品](after/phone.json)。

| 视口与区域 | 均值 | P95 | P95 变化 | 绘制调用 | 三角面 | 几何 | 纹理 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 桌面 · B03 外 | 1336.33 → 1285.06 | 1782.2 → 1390 | -22.0% | 92 → 91 | 32317 → 32165 | 197 → 196 | 39 → 29 |
| 桌面 · B03 内 | 1491.73 → 1420.49 | 1654.8 → 1815.2 | +9.7% | 75 → 73 | 29963 → 28935 | 199 → 196 | 39 → 29 |
| 桌面 · G07 守卫 | 997.99 → 973.23 | 1093.4 → 1137.2 | +4.0% | 154 → 162 | 35977 → 35293 | 324 → 332 | 43 → 37 |
| 手机 · B03 外 | 115.93 → 104.07 | 171 → 159.2 | -6.9% | 88 → 87 | 32015 → 31863 | 184 → 183 | 19 → 19 |
| 手机 · B03 内 | 131.28 → 114.53 | 181.5 → 164 | -9.6% | 71 → 69 | 29291 → 28631 | 184 → 182 | 18 → 18 |
| 手机 · G07 守卫 | 76.42 → 90.02 | 90.6 → 105.5 | +16.4% | 149 → 156 | 36133 → 35621 | 288 → 299 | 26 → 26 |

### 手机模拟复测

[同一浏览器按版本分上下文复测](phone-repeat.json)，每场景 10 帧预热、80 帧采样，P95 取第 76 帧。实际渲染缓冲区为 565 × 261。

| 视口与区域 | 均值 | P95 | P95 变化 | 绘制调用 | 三角面 | 几何 | 纹理 |
|---|---:|---:|---:|---:|---:|---:|---:|
| B03 外 | 104.17 → 100.62 | 134.3 → 134.4 | +0.1% | 87 → 86 | 32015 → 31863 | 151 → 150 | 17 → 17 |
| B03 内 | 113.09 → 106.07 | 142 → 144.9 | +2.0% | 70 → 68 | 29291 → 28631 | 150 → 148 | 17 → 17 |
| G07 守卫 | 80.32 → 76.35 | 106.5 → 92 | -13.6% | 148 → 151 | 35877 → 34445 | 219 → 222 | 20 → 20 |

B03 室外短测改善，手机长样本 P95 基本持平，不能据此宣称解决所有移动端卡顿。G07 手机短测增加 16.4%，超过 10% 建议值。拆分吊柱后，可见批次增加，单场景长测多 3 次绘制。复测中三处均在预算内，G07 下降 13.6%。短测和复测在场景访问顺序和缓存状态上有差异，均保留。优先核对真机持续帧耗时、灯具分批和透明叠画。

21 个固定机位首次调用 scenery.update 的最大耗时桌面从 104.1 至 59.8 毫秒，手机从 86.6 至 105.3 毫秒，活跃块峰值分别维持 24 和 22。机位跳转不等同正常步行，峰值位置也不同。下一步需拆分大批次冷加载并实测实际设备连续往返的资源曲线。未取得实体 iPhone、Android 或 PC 独显帧率、发热及显存数据。

## 复测和回退

为 8a0c963 和 1d546a0 准备独立 Vite 服务。BASE_URL、QA_URL 分别指向两个服务的 /?qa，CHROME 指向 Chromium 可执行文件。用独立目录留存样本，避免替换历史报告。

```sh
EVIDENCE_DIR=/tmp/port-before QA_URL="$BASE_URL" node tests/art22d.mjs
EVIDENCE_DIR=/tmp/port-after node tests/art22d.mjs
PHONE_REPORT=/tmp/port-phone.json node tests/port-repeat.mjs
ARENA_REPORT=/tmp/port-warden.json node tests/port-warden.mjs
ROUTE_REPORT=/tmp/port-routes.json node tests/v09-routes.mjs
```

代码分支 art/upgrade-2-2d-port-r2。回退游戏仅需反向应用 [1d546a0](https://github.com/zhanghaoyu49/ember-quarantine/commit/1d546a0)，上一版为 8a0c963。[独立发布](https://github.com/zhanghaoyu49/ember-quarantine/actions/runs/49111218196) 在 gh-pages 仅增加 art22dr2/ 下 320 个文件。如需下线只反向应用 [b0d0a67](https://github.com/zhanghaoyu49/ember-quarantine/commit/b0d0a67)。未合并 main。未来正式版全量 rsync --delete 可能清理独立目录，合并正式版前需保护历史入口。所有同源页面共享浏览器本地存档，隔离评审可用单独的浏览器配置。

## 公网复核

[桌面 1024 × 640](live-desktop.json) 和 [触屏模拟 844 × 390](live-mobile.json) 两个独立上下文均收到 HTTP 200。版本匹配 1d546a0，开局进入 PerspectiveCamera 和 WebGL，鼠标及触屏分别开火，弹药 30 → 29，脚本异常为零。对比页在桌面 1180 × 760 和手机竖屏 390 × 844 逐一切换 45 组内容，两图解码、等宽、滑块响应和页面宽度检查通过。正式版、art-port、art2、art21、art22、art22b、art22c、art22d 及 R2 的线上版本文件分别与本地发布树一致。复核了首轮和 R2 的 operations.webp 及 R2 的 quay.webp 字节一致。云端网络结果不能保证所有运营商与内嵌浏览器的可用性。
