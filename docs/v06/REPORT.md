# V0.6 界面与操作验收

[公开游戏](https://zhanghaoyu49.github.io/ember-quarantine/) · [完整物品图鉴](catalog.jpg) · [设计规范和生产脚本](DESIGN.md)

## 画面对照

左列来自 V0.5D 提交 `24203b3`，右列为 V0.6。在修改运行时代码前，使用同一条种子 414 的检查站路线重新采集了基线。战场截图保留实时行动，拍摄帧和时间可能有差异。

[安全屋、配装、仓库和结算的并排对照图](comparison.jpg)

| 界面 | V0.5D | V0.6 |
| --- | --- | --- |
| 安全屋 | [原画面](before/shelter.jpg) | [新画面](shelter.jpg) |
| 角色配装 | [原画面](before/loadout.jpg) | [新画面](loadout.jpg) |
| 物资仓库 | [原画面](before/stash.jpg) | [新画面](stash.jpg) |
| 局内搜索 | [原画面](before/search.jpg) | [新画面](search.jpg) |
| 局内背包 | [原画面](before/backpack.jpg) | [新画面](backpack.jpg) |
| 商人 | [原画面](before/shop.jpg) | [新画面](shop.jpg) |
| 设施初级 | [原画面](before/facility-before.jpg) | [新画面](facility-before.jpg) |
| 仓库升级后 | [原画面](before/facilities.jpg) | [新画面](facilities.jpg) |
| 撤离成功 | [原画面](before/settlement.jpg) | [新画面](settlement.jpg) |
| 手机横屏 | [原画面](before/landscape.jpg) | [新画面](landscape.jpg) |
| 手机竖屏 | [原画面](before/portrait.jpg) | [新画面](portrait.jpg) |

| 物品详情 | 高稀有度拾取 | 行动失败 |
| --- | --- | --- |
| [![物品详情](detail.jpg)](detail.jpg) | [![拾取加密硬盘](rare.jpg)](rare.jpg) | [![超时结算](failure.jpg)](failure.jpg) |

[横屏大厅](landscape-lobby.jpg) · [竖屏大厅](portrait-lobby.jpg) · [旧版失败结算](before/failure.jpg)

## 回归与实际操作

- A、B、C、D 分阶段运行逻辑测试和生产构建。A 检查全部物品图像的格式、路径与内容唯一性。C 使用旧版满仓存档检查所有实例 ID、溢出、原文备份与故障恢复。
- 最终运行 npm ci、npm test、npm run build、npm run test:browser，24 项逻辑用例、7 项适用的浏览器用例通过。逻辑测试及地图可达性通过，浏览器设置 REQUIRE_WEBGL=1。桌面与移动项目只执行对应输入方式的场景，跳过的设备组合在日志内列明。
- 新增浏览器回归实际验证槽位和预设、缺货补给、整理、锁定、出售二次确认、商人数量报价、建设缺料、迁移、刷新持久化、实时搜索、触控拾取、按键焦点与双拇指保留区。
- 从检查站短线完成正常两局间成长循环。测试进入配装台，从医疗柜和工具箱拾取，实际击败敌人，铜线进入安全箱，整理后转回背包，然后撤离、出售铜线、升级仓库、换脉冲短铳并再次出击。
- 第二局之后的稀有和失败画面使用开发态情景设置：为角色配置门禁物品并定位到密库，验证满背包的失败反馈与物品保留，恢复容量后使用真实拾取操作获得硬盘，最后将时间推进至超时。公开构建没有该调试入口。

[各阶段日志 A](A.log) · [B](B.log) · [C](C.log) · [D](D.log) · [最终回归 E](E.log) · [实际操作流水](journey.json)

首局耗时 40.7 秒、击败 1 名敌人、净增估值 ¥131。现金在撤离时仍为 ¥1,200，售出铜线后为 ¥1,255。升级仓库后为 ¥1,105，购买二次出击缺少的战备后为 ¥145。

## 资源和性能

| 项目 | 实际结果 |
| --- | --- |
| 48 张透明物品 WebP | 260.1 KiB |
| 15 张设施等级 WebP | 649.4 KiB |
| 大厅环境 | 217.6 KiB |
| 3 张角色护甲底片 | 215.4 KiB |
| 大厅页面切换至随后两个动画帧，10 次 | 中位数 578.8 ms，范围 31.2–957.9 ms |
| 检查站 1280×800 低档，连续 20 帧 | 平均 670.0 ms，1.49 FPS |
| 采样位置的 Three.js 计数 | 162 次绘制，22,672 个三角形，463 份几何体，46 张纹理 |

测试使用无头 Chromium 和 SwiftShader 软件 WebGL。页面切换测量包含浏览器调度及绘制等待。手机使用 844×390、390×844 的触控视口模拟。真实桌面显卡、物理 Android 和 iOS Safari 均待测，以上帧率仅描述本次测试机。当前主 JS 构建体积仍触发 Vite 默认的 500 kB 提示。

## 画面检查与修正

查看第一轮配装图后，调高了头盔，缩小了枪身并收回背包轮廓。仓库放大检查发现宽物品的图像受网格内部布局裁切，改为按物品格独立定位图像。横屏局内面板限制在摇杆上方，内容独立滚动，关闭键和反馈保持可见。高稀有度拾取留下品质文字和价值，附短促双音。竖屏大厅底部战备信息改为两行网格，按钮保持单行。物品详情的大图限制在照片区内。交互测试还发现不同装备候选的 DOM 键冲突，已用槽位和物品类型共同标识候选，补测了六件主武器选项。

## 复现

```sh
npm ci
npm test
npm run build
npx playwright install chromium
REQUIRE_WEBGL=1 npm run test:browser
npm run dev -- --port 4186 --strictPort
# 在另一终端运行截图及完整路线
node tests/v06-journey.mjs
```

在已安装系统 Chromium 的 Linux 上可以设置 PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium。下一步优先在真机测量触控距离、横竖屏滚动和长时间浏览仓库的响应。
