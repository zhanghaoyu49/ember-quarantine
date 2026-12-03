# Changelog

## V0.6 · 地下避难所与战备界面

- 48 件原创 Blender 模型离线渲染为独立透明 WebP。大厅使用静态避难所背景，角色随四类装备变化。
- 配装改为槽位与候选装备，仓库增加二维格、物品详情、标记、锁定、堆叠、搜索和出售确认。
- 原 V0.5 仓库迁移保留实例 ID 和原档备份，连续空位不足时转入待整理区。
- 五类设施的三级外观、材料来源、商人报价和行动奖励界面统一更新。局内搜索支持逐件揭示、稀有提示及触屏拾取。
- [界面对照与测试结果](docs/v06/REPORT.md) · [设计规范及资源映射](docs/v06/DESIGN.md)

## V0.5 · 地下避难所

- A 阶段加入 48 种物品、二维背包、安全箱、逐件搜索和敌人战利品。
- B 阶段接入持久仓库、商人、三套战备、绑定救济、剩余弹药、满仓待领取和幂等撤离结算。旧版现金自动迁移。
- C 阶段开放五类三级设施、材料需求、制造与地下避难所首页。
- D 阶段为四区配置掉落、可进入店面、两处上锁储藏点和散落物品。补充横竖屏触控、实机成长流程和逐阶段测试记录。
- [验收记录](docs/v05/REPORT.md) · [经济配置表](docs/v05/BALANCE.md)

## V0.4A · 雨夜检查站

- 向四周延伸城市道路、维修建筑及封锁栏杆，保持可玩边界和可达性。
- 独立三档渲染配置、HDR 泛光、移轴边缘模糊、接触阴影、冷暖分级及基于场景捕获的雨水反射。
- 南侧检查站增设灯箱门架、岗楼光束、车辆及营房细节、道路标线与排水槽。放大角色，区分背包、头盔与重装护肩，收紧手机横竖屏 HUD。
- 复用重开后的静态场景，增加固定机位截图、帧时间采样和 WebGL 回归。统一测试通过后的 gh-pages 分支发布。
- [对照截图与测量](docs/v04a/REPORT.md)

## V0.4 开发中
- 修复办公楼主体尺寸缺失导致的 WebGL 首帧崩溃。
- 加入玩家枪口闪光、平滑后坐和敌人受击动作。
- 移动端与已识别的软件光栅器关闭实时阴影，软件渲染降低内部分辨率。
- 游戏循环在慢帧中分步推进，减少低帧率导致的撤离计时拖延。
- 增加依赖锁文件和系统 Chromium 测试入口。

## 0.3.0 — migration baseline
- Integrate hand-authored city layout, 26 buildings, 25 supply points, 20 enemies, landmark geometry and cover collision.
- Retain V0.2 WebGL rendering, combat, two-phase Warden boss and extraction; preserve local save key.
- Standard Vite project configuration, Codex instructions, deterministic logic tests, browser test definitions and GitHub Pages workflow.
- Fix persistent desktop pointer aim after camera moves and display current boss position on minimap.
- Logic tests passed; full Vite build and WebGL test pending network-enabled environment.

## 0.2.0
- Three.js r170 orthographic city rendering, geometry/material batching, real-time shadows, 3D rain, actor animation and telegraphed boss second phase.

## 0.1.0
- Original Canvas vertical slice with desktop/mobile movement, shooting, supplies, countdown and extraction.

## V0.4A 横屏操作更新

- 手机横放后启用双拇指布局，增大移动、射击、治疗、换弹、交互与暂停的触控区域，适配屏幕安全边距。开局和暂停面板支持请求横屏。
- 角色按站立身高校准，玩家约 1.78 米，重装守卫含护具约 2.04 米。建筑在视线遮挡时单独淡化，离开后恢复原材质。
- [横屏实机图](docs/landscape/landscape.jpg) · [建筑遮挡实机图](docs/landscape/occlusion.jpg)
