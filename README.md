# 余烬封锁区 · Ember Quarantine V0.4A

[进入封锁区](https://zhanghaoyu49.github.io/ember-quarantine/)

雨夜废城中的单人 PvE 搜打撤。沿南侧检查站出发，在同一张地图搜索物资、对付巡逻队，或挑战货运区的重装守卫。每局最多 20 分钟。带上至少一件物资，在绿色撤离点交互并停留三秒。成功带出的资产继续保存在当前域名的 `eq-bank`。

## 操作与画质

桌面使用 WASD 或方向键移动，鼠标瞄准、左键射击，空格自动瞄准，E 搜索或撤离，R 换弹，Q 治疗，Esc 暂停。手机横放会自动启用双拇指布局，左手移动、右手长按射击；交互用于搜索和撤离。竖屏开始或暂停面板可点「切换横屏」，无法锁定方向的浏览器可直接将手机横放。可在开始或暂停面板选择自动、高、中、低画质，切换时会保留本局进度。

高档使用实时阴影、HDR 高光泛光和画面边缘的轻度失焦。中档降低像素密度，使用烘绘接触阴影和较小的模糊半径。低档直接渲染，保留灯光、接触阴影、雾、色调映射和局部环境反射。自动档从手机或软件 GPU 的低档、桌面中档开始，用实际帧时间决定是否调整。

## 运行与回归

需要 Node.js 22.12+ 和 npm。

```sh
npm ci
npm run dev
npm test
npm run build
npx playwright install chromium
REQUIRE_WEBGL=1 npm run test:browser
```

Linux 可设置 `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium` 使用系统浏览器。生产输出在 `dist/`。要复拍视觉基准，在端口 4180 启动 Vite 开发服务器，再执行 `node tests/visual.mjs`。机位、设备尺寸、采样方式和限制见[验收报告](docs/v04a/REPORT.md)。

## 工程入口

| 模块 | 用途 |
| --- | --- |
| src/game/layout.js、city.js、engine.js | 手工布局、碰撞、战斗和撤离模拟 |
| src/game/renderer3d.js、postProcess.js | 相机、场景组装、质量选择和后处理 |
| src/game/cityBackdrop.js | 仅渲染的外围街道、楼群及封锁设施 |
| src/game/checkpoint.js、wetStreet.js | 门架、岗楼、检疫营房、地表印记与局部反射探针 |
| src/game/art.js、landmarks.js、actors3d.js | 几何合批、地标与角色模型 |
| src/game/render.js、input.js、audio.js、main.js | Canvas 回退、输入、音效、HUD 与结算 |

## 发布

源码位于 main。工作流验证并归档同一份构建，只在检查成功后更新 gh-pages 根目录，由该分支的推送触发 Pages 构建。仓库 Pages 来源为 **Deploy from a branch → gh-pages / (root)**。发布根目录的 version.txt 对应已验证的源码提交。在 GitHub Actions 的 Pages 分支部署记录中核对最终状态和网址。

场景、角色、纹理和音效由项目代码生成。项目未选定开源许可。Three.js 等依赖适用各自许可证。美术参考为 [Cinderwatch](https://kevintngo.github.io/cinderwatch/)。
