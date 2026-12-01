# 余烬封锁区 · EMBER QUARANTINE

单人 PvE、45°等距视角的城市搜打撤游戏。程序化 3D 雨夜城市，PC/手机网页端，单局 20 分钟。V0.3 迁移版整合 V0.2 的游戏逻辑和 Three.js 渲染模块，以及 V0.3 的手工布局与地标资产补丁，脱离原 AppDeploy 构建环境。

## 快速开始

需要 Node.js 22.12+（推荐 Node 22 LTS 最新小版本）和 npm。解压后在本目录运行：

```bash
npm install
npm test
npm run dev
```

生产构建：`npm run build`，生成 `dist/`；`npm run preview` 查看构建产物。浏览器测试：先 `npx playwright install chromium`，然后 `npm run build && npm run test:browser`。Linux 如缺系统依赖，请用 `npx playwright install --with-deps chromium`。

## 操作

- PC：WASD/方向键移动；鼠标瞄准、左键射击或空格自动瞄准；E 搜索/撤离，R 换弹，Q 治疗，Esc 暂停。
- 手机：左侧摇杆，右侧射击、搜索/撤离、换弹和治疗按钮。
- 至少获取一份物资，到绿色撤离点交互并停留三秒。击败 Boss 可获得高价值守卫核心，Boss 是可选目标。
- 成功撤离的资产保存在浏览器 localStorage 的 `eq-bank`。不同网站域名的存档不会自动互通。

## 工程结构

| 文件 | 责任 |
| --- | --- |
| `src/game/layout.js` | 四区人工规划地图，建筑、敌人、物资、道具配置 |
| `src/game/city.js` | 布局实例化、地图碰撞、掩体视线与可行走位置 |
| `src/game/engine.js` | 战斗、Boss、生命、弹药、倒计时、物资与撤离 |
| `src/game/art.js` | Three.js 材质、程序纹理、资产批次合并 |
| `src/game/landmarks.js` | 车站、酒店、仓库、夜市、营房、起重机等地标 |
| `src/game/actors3d.js` | 角色模型和部件动画 |
| `src/game/renderer3d.js` | 3D 摄像机、光影、雨、雾、FX 和遮挡处理 |
| `src/game/render.js` | Canvas 等距渲染回退与小地图 |
| `src/game/input.js` | PC / 触控输入 |
| `src/game/audio.js` | Web Audio 合成音效 |
| `src/game/main.js` | UI、游戏循环、本地结算存档、调试快照 |
| `tests/` | 地图、核心玩法及浏览器回归测试 |
| `.github/workflows/pages.yml` | GitHub Actions 自动测试、构建和 Pages 发布 |
| `AGENTS.md` | Codex 持续开发说明及验收规则 |

## GitHub Pages 发布

1. 新建独立公开仓库 `ember-quarantine`，不要覆盖任何其他游戏仓库。
2. 将本项目根目录文件提交到该仓库 `main` 分支（含隐藏目录 `.github`）。
3. 仓库 Settings → Pages → Build and deployment → Source 选 GitHub Actions。
4. Actions 中运行 `Test and deploy to GitHub Pages`（首次推送也会触发）。查看部署任务成功及返回的网址，再对外分享。Vite `base: './'` 适配项目子路径。

若在本地使用 Git，可在解压目录执行（已安装 Git，GitHub 认证完成）：

```bash
git init -b main
git add .
git commit -m "Import Ember Quarantine v0.3"
git remote add origin https://github.com/OWNER/ember-quarantine.git
git push -u origin main
```

## 当前验收状态

- 地图：26 栋建筑，50 个场景道具（26 个实体掩体），25 个可交互物资点，20 个敌人，双撤离点；半单位网格连通检查通过。
- 8 项 Node 核心逻辑测试通过；所有 JavaScript 源码通过语法检查。
- 本包为根据已读取的 V0.2 源码与 V0.3 补丁合并整理的迁移工作树，并非原部署平台的逐字节仓库历史备份。为标准 Vite 项目做了依赖、输入、备用渲染及测试调整。
- 迁移环境无法访问 npm registry，尚未安装依赖、运行完整 Vite 构建或对真实 WebGL 画面进行验收；浏览器测试已编写，待联网环境运行；本地 Chromium 尝试访问临时测试服务器时被环境策略阻止。旧站仍为 V0.2。
- 未选定本项目的开源许可。公开分享仓库并不自动授权他人复制/改作；如需开放授权请项目所有者确定许可证。Three.js 等第三方依赖各自适用其许可证。

参考品质标杆：Cinderwatch（仅学习程序化生产与质量目标；本游戏未复制该项目的代码或素材）。

## V0.4 开发分支

本分支修复办公楼模型导致首帧中断的问题，加入玩家枪口闪光、枪械后坐与敌人受击动作。窄屏、触屏和已识别的软件光栅器自动关闭实时阴影，保留角色脚下的接触阴影。可用系统 Chromium 复测，例如在 Linux 上运行 `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium npm run test:browser`。本轮验证结果见 [开发验证记录](docs/development-validation.md)。
