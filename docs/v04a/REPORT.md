# V0.4A 视觉与玩法验收

**对照版本**为线上原版 444882c 与本轮开发版。所有截图均由 Chromium 实际进入 WebGL 地图后采集。下图每行左右两侧使用同一世界坐标、等距方向与视口。新版按角色辨识度需求收紧取景，投影宽度有所变化。

![南侧入口、门架与西南边界的实机对照](comparison.jpg)

## 实机图集

| 机位或状态 | 原版 | V0.4A |
| --- | --- | --- |
| 入口与运输车 (8,75) | [原图](before-pc-entry.jpg) | [高](after-pc-entry.jpg) · [中](after-pc-entry-medium.jpg) · [低](after-pc-entry-low.jpg) |
| 门架与撤离口 (8,68) | [原图](before-pc-gate.jpg) | [高](after-pc-gate.jpg) |
| 营房与岗楼 (16,70) | [原图](before-pc-barracks.jpg) | [高](after-pc-barracks.jpg) |
| 西南角 (1,82) | [原图](before-pc-boundary.jpg) | [高](after-pc-boundary.jpg) |
| 东缘、北缘、南缘 | [东](before-pc-east-edge.jpg) · [北](before-pc-north-edge.jpg) · [南](before-pc-south-edge.jpg) | [东](after-pc-east-edge.jpg) · [北](after-pc-north-edge.jpg) · [南](after-pc-south-edge.jpg) |
| 手机竖屏 390×844 | [原图](before-portrait-entry.jpg) | [低](after-portrait-entry.jpg) |
| 手机横屏 844×390 | [原图](before-landscape-entry.jpg) | [低](after-landscape-entry.jpg) |
| 战斗 | | [枪口与命中](after-pc-combat.jpg) · [重装守卫预警](after-pc-boss.jpg) |

首轮观察发现，简单延长地面后，西南角仍是一大片空路，水坑轮廓过硬，暖光覆盖了角色身体。第二轮在勤务道路另一侧布置低矮车间、窗带和路面标线，改用冷色主光，降低岗楼照度，并调整反射层的混合与凹凸。实机复查覆盖三处样板构图、四侧边缘与手机横竖屏。湿地反射采用检查站一次性局部立方体捕获，无法精确反映移动人物或任意视点的遮挡。

## 软件 WebGL 性能

Debian 13，系统 Chromium 156，ANGLE SwiftShader，容器 CPU 配额为 2 核，无硬件 GPU 设备。桌面视口 1280×800，DPR 1。实际游戏帧循环在运行，固定出生点与角色位置，冻结游戏模拟以保证场景一致，保留雨和渲染动画。每档预热后记录连续 20 个 requestAnimationFrame 间隔。平均 FPS 为 1000 除以平均帧间隔，非仅 GPU 绘制耗时。

| 画质 | 平均 FPS | 平均帧时间 ms | Draw Calls | 三角面 | 已上传几何 / 纹理 / 着色程序数 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 高 | 0.50 | 2004.92 | 350 | 42463 | 488 / 43 / 33 |
| 中 | 0.58 | 1726.60 | 159 | 22587 | 812 / 47 / 34 |
| 低 | 1.68 | 595.81 | 158 | 22586 | 812 / 46 / 33 |

统计包含当前帧的阴影、主场景和后处理。资源计数是采样当时 Three.js 已分配的对象数。低、中两档在巡视其他机位后采集，因此驻留资源数高于首次入口截图。未测量显存字节数。逐帧数据见 [performance.json](performance.json)。

低档在此环境中最快，仍低于实时动作游戏所需帧率。软件设备默认低档；桌面硬件先用中档，自动模式每 48 个有效帧按第 75 百分位帧时间判断是否升降档。手动选档在本次会话中优先。物理显卡、Android 和 iOS 真机均未测，手机图来自 Chromium 的触屏视口模拟。

## 自动验证与发布来源

- npm ci、npm test、npm run build。地图 25 个物资点、2 个出口与 Boss 可达。8 项逻辑测试覆盖移动、搜集、射击、换弹、治疗、死亡、超时、Boss 两阶段、撤离取消、胜利与重开。
- 浏览器使用 REQUIRE_WEBGL=1。桌面用键盘走到物资箱、撤离、重开、射击并换弹，刷新后检查 eq-bank。手机验证摇杆、触控 HUD 与搜集。
- 开发态 QA 将现有 Boss 放在射程内并设置二阶段血量。实际游戏循环产生预警和命中，通过 Q 治疗、空格射击，检查守卫核心估值 3500。生产构建不提供 raidQA。
- 旧工作流的构建和测试都通过。GitHub 的 deploy 作业在运行步骤前被环境规则拒绝，检查注释明确指出 main 不能部署到 github-pages。仓库现有 Pages 来源为 gh-pages 根目录，使用分支构建。新版工作流只在自动验证通过后更新该静态分支。首轮发布观察到分支推送和显式请求都触发构建，已移除显式请求，只保留分支自动发布。
- Vite 仍提示主 JavaScript 包大于 500 kB。发布后的美术评价及硬件性能验收由制作人完成。

本地最终回归结果：8/8 逻辑用例通过，生产构建通过，桌面及移动模拟共 4 项适用浏览器测试通过，另外 2 项因平台不适用跳过。构建后检查生产 JS 未包含开发态 QA 句柄。
