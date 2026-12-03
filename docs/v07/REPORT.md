# V0.7 战斗、换装与手机操作验收

[公开游戏](https://zhanghaoyu49.github.io/ember-quarantine/) · [V0.6E 基准](https://github.com/zhanghaoyu49/ember-quarantine/commit/72d065e)

## 制作人反馈与复现结果

在 V0.6E 的原始生产构建中，用 Playwright 的触屏输入在 Chromium 和 WebKit 各点按开火键 100 次。另做短间隔连点。四次基准采样均未触发制作人遇到的整页放大。在这些条件下，视口、画布 CSS 尺寸和绘图缓冲区都保持稳定，不能据此认定制作人设备上的具体成因。代码检查发现旧版开火键和摇杆自身的 touch-action 是 none，父级 .touch 和 .actions 是 auto，页面缺少异常视口恢复入口。

| 横屏 844×390 | V0.6E 连点间隔中位数 | V0.7 连点间隔中位数 | V0.7 事件计数 |
| --- | --- | --- | --- |
| Chromium 触屏模拟 | 114.3 ms | 120.1 ms | 按下、松开、失去捕获各 100 次，取消 0 次 |
| WebKit 触屏模拟 | 45 ms | 27 ms | 按下、松开、失去捕获各 100 次，取消 0 次 |

短间隔实验中，Chromium 暂缓下一游戏帧以排除软件光栅化对点击速度的限制，浏览器继续分派原生触屏输入；WebKit 正常绘制。另有两个引擎开启战斗渲染的完整 100 次连点记录。上述四组短间隔记录的缩放均为 1，偏移均为 (0,0)，画布 CSS 尺寸为 844×390，绘图缓冲为 565×261。每个 JSON 保留实际指针类型、事件时间戳、缩放及前后画布测量。

[旧版完整渲染记录](before/) · [新版完整渲染记录](after/) · [旧版短间隔](before/rapid/) · [新版短间隔](after/rapid/)

战斗区使用明确的手势样式、指针捕获和局部非被动监听。每个触点独立释放，切换焦点、冻结、转屏和换装时会清理输入。异常缩放出现后可点「恢复视野」，浏览器保留缩放时，游戏会适配实际可视区域。回归通过 Chromium 的页面缩放接口人为设成 1.65 倍，再点恢复并检查画布与可视区尺寸。这个受控实验验证恢复路径。

## 换装与实际战局

测试从安全屋初始仓库出发，以种子 414 进入南侧检查站。路线用键盘移动及射击，用鼠标搜索和穿戴。开发态接口读取人物和容器坐标来操纵按键，核对身上装备、角色模型与结算前后实例。仓库、容器及战斗均走游戏正常入口。旧主武器和旧护甲自动进入背包，敌方装备保持原 ID，敌枪的剩余弹量随枪转移。撤离后核对全部四件装备在仓库或待领取区各出现一次。

[敌人遗物](corpse.jpg) · [属性对比](comparison.jpg) · [换装完成](equipped.jpg) · [用新枪再次交战](second-engagement.jpg) · [撤离后的仓库](warehouse.jpg) · [实例及结算流水](journey.json)

| 手机布局 | 战斗 | 局内装备 | 搜索 |
| --- | --- | --- | --- |
| 844×390 横屏 | [实拍](landscape-combat.jpg) | [三个区域](landscape-equipment.jpg) | [医疗柜](landscape-search.jpg) |
| 390×844 竖屏 | [实拍](portrait-combat.jpg) | [装备页签](portrait-equipment.jpg) | [搜索页签](portrait-search.jpg) |

首次截图中桌面遗物列表占据了背包上方空间，长列表需要滚动才能看到已穿戴装备。复核后改成两栏，让遗物与身上装备并排。横屏面板限定在拇指控制区上方，竖屏用页签切换。检查两种尺寸的局外五个页面，主内容没有横向溢出，导航均达到 44×44 CSS 像素，实际滑动可滚动设施页。[局外触屏测量](shelter-touch.json)

首局耗时约 85 秒，击败 2 名敌人，带入估值 ¥970，撤离净增估值 ¥744。缴获的脉冲短铳带 8 发，第二次交战后以 5 发入库。原卡宾枪入库时仍有 27 发。两件布面护甲分别保留原实例，整局共消耗 6 发。现金由独立账本管理。

## 自动验证与边界

- 运行 npm ci、npm test、npm run build、npm run test:browser。33 项逻辑测试及 10 项适用的浏览器测试通过，6 个不适用的设备组合跳过。[最终测试日志](tests.log)逻辑回归覆盖装备所有权、空间不足、确认放回或掉落、取消与缩容、弹匣与射击冷却、护甲与头盔、医药选择、遗物等级、实际伤害、撤离与死亡结算。
- 浏览器回归包含 100 连点、长按松开、双触点、旋转视口、暂停继续、背包关闭、UI 不误射、操作设置持久化和异常视野恢复。保留已有局外交易、旧档迁移和撤离流程。按平台跳过不适用的鼠标或触屏用例。
- 额外使用有窗口的 Chromium 在虚拟显示器上实际切换标签页，收到 blur 和 focus，回到战局时按住的开火已释放，再次轻触可以正常射击。该测试中 document.visibilityState 仍报告 visible。冻结处理另用生命周期事件模拟覆盖。[标签页记录](background.json)
- 画面来自 Linux Chromium 软件 WebGL；手机使用触屏视口模拟，WebKit 使用 Linux 版 Playwright 浏览器。iOS Safari、Android Chrome、应用内 WebView 的系统双击策略、锁屏返回、浏览器工具栏和刘海安全区仍需在真机复测。此轮没有物理 GPU 或手机帧率数据。Vite 仍报告主 JS 超过默认 500 kB 提示值。

## 复现入口

从仓库根目录执行，浏览器用例默认测试生产构建。

```sh
npm ci
npm test
npm run build
npx playwright install --with-deps chromium webkit
REQUIRE_WEBGL=1 npm run test:browser
GESTURE_FAST=1 npm run test:browser -- gestures --grep '100 rapid'
npm run dev -- --port 4186 --strictPort
```

开发服运行期间另开终端执行以下实际路线。有可用显示器时可直接运行最后一项。

```sh
node tests/v07-journey.mjs
node tests/v07-shelter.mjs
xvfb-run -a node tests/v07-background.mjs
```
