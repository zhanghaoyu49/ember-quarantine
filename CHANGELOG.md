# Changelog

## V1.0A · 滨河城市关卡

- 取消每区六行三列的建筑生成方式。六个多边形街区使用 60 个命名地块、七种平面组合和五档尺度。
- 弯曲河道、三座可通行桥梁、高架轨道和军事封锁线串联河岸公园、站前广场、夜市和装卸场。
- 中央候车厅、医院急诊楼和北港保税仓开放全进深空间。增加双入口、病房隔断、检票设施和货运侧线。同步调整巡逻点、物资、地铁入口和撤离位置。
- [新旧对照、区域地图与测试](docs/v10a/REPORT.md)

## V0.9 手机界面适配

- iPhone 尺寸的安全屋使用单行导航，点左上角可进入仓库、配装、商人、情报等页面，现金和仓库估值常驻。
- 横屏时，生命和弹药靠近小地图，背包和暂停靠右。背包按装备、携行和搜索分页，打开面板后仍可移动与射击。
- [横竖屏对照与测试尺寸](docs/phone/README.md)

## V0.9 · 战局情报、长期建设与装备保养

- 五种战局事件按行动种子生成。避难所情报、街区物资和换防守卫使用同一份预案。
- 新增探索档案、收藏柜、八项可选委托和设施前置条件。带出建设材料可解锁商人付费补货。
- 六种武器共用四类配件槽位，加入十二种原创配件、装备损耗与保养。卸下弹匣配件时退回超出的实弹。
- 武器有新的距离衰减与护甲表现。北港守卫在 70% 与 30% 生命切换阶段，蓄力与散热提供反击窗口。
- 地铁维修支线加入可搜索的控制室，医院细分病房与药房，货运区设置吊装广场。
- [完整路线、经济模型、实机图与性能限制](docs/v09/REPORT.md)

## V0.8 · 六区封锁城

- 将单张地图扩至 252×252，新增医疗隔离区、旧城居民区、三处相通的地下出入口和带凭证的密库。108 栋建筑中有 18 处可以进入。
- 95 个补给点具有稳定 ID。地图保留本局发现记录，局部位置和高级容器随行动种子变化。
- 36 名巡逻兵、15 名重装和一名守卫分区活动。生命调整为 100、210 和 1200。降低普通敌人缴获装备的可售估值。
- 测试后将出生点到西岸出口的直线距离从 42 调至 87，并将两处起步补给的合计估值限定为 135。医院与夜市加入可穿行侧门、引导线和摊位照明。
- 为重复灯具使用实例化渲染，按 42 米区块加载和释放城市建筑与道具。战局持有物资、死亡与门禁记录。
- [实机图、经济采样和性能实测](docs/v08/REPORT.md)

## V0.7 · 战局换装与手机战斗

- 容器、敌人遗物与随身背包支持直接换装，可卸下四类装备并选择快捷医疗品。换枪保留弹匣和射击冷却，替换背包先验证网格。
- 手机战斗区单独处理触屏手势。横屏并排搜刮、竖屏切换页签，加入浮动摇杆、控制区大小与边距、透明度、自动瞄准及视口恢复。
- 六种武器具有独立轮廓、声响和后坐表现。命中材质使用共享粒子池，镜头震动可关闭。巡逻、近距离后撤、重装预警和守卫强攻阶段对应实际遗物。
- [战斗、装备和触屏验收](docs/v07/REPORT.md)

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
