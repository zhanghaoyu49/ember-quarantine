# V0.4 首轮接手验证

环境为 Linux、Node.js 24.22.3、系统 Chromium 156，浏览器项目使用 SwiftShader 软件 WebGL。桌面视口为 1280×800，手机为 Chromium 模拟 iPhone 13。真机帧率和 iOS Safari 尚待验收。

原包能构建，但首次绘制办公楼时，缺失的深度参数让材质变成 undefined，游戏循环在第一帧抛错。修复后重新构建并测试。原包截图与修复后截图见 validation 目录。

- npm test 通过，地图包含 25 个可达物资点、两个可达撤离点，Boss 位置可达。
- 直接运行 node tests/game.test.mjs，8 项核心玩法测试通过。
- npm run build 通过。Vite 提示主 JavaScript 包超过 500 kB，gzip 后约 145 kB。
- REQUIRE_WEBGL=1 PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium npm run test:browser 通过。4 项适用用例通过，2 项跨平台用例按配置跳过。两种视口均报告 webgl。桌面完成移动、搜集、撤离，并验证刷新后保留资产；手机模拟完成摇杆移动与搜集。
- 软件渲染下曾出现撤离计时超过测试上限。改为每帧最多推进 0.25 秒、每个模拟步不超过 0.05 秒后，桌面撤离用例通过。
