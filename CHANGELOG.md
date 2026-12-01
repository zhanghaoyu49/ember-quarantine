# Changelog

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
