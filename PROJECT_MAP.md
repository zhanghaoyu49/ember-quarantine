# 余烬封锁区工程导航

## Art Upgrade 2.3

- 静态环境从 `art/paving.js` 经 `art/bake-paving.mjs` 烘焙两张城市纹理。地砖与维修线地坪见 `art/transit-textures.py`。不要为改灯色重烘全城。
- `src/game/cityLighting.js` 控制全局过渡，`practicalLights.js` 提供灯具清单和固定光源池，`wetStreet.js` 消费地表灯位，`src/world/fixtureShadows.js` 使用设施碰撞轮廓。最终输出在 `postProcess.js` 和 `visionPass.js`。逻辑可见性仍在 `playerVision.js`。
- 先运行 `node --test tests/lighting23.test.mjs`，再按 [报告](docs/art23/REPORT.md) 跑受影响机位与配对。

入口为 `index.html` 和 `src/game/main.js`。Vite 使用相对路径，正式版挂在仓库子目录。局外先读 `src/ui/shelter.js`，局内先读 `src/game/engine.js`。本轮证据见 [V1.0D 报告](docs/v10d/REPORT.md)。

| 修改范围 | 入口与依赖 | 最小验证 |
| --- | --- | --- |
| 中央站与地下维修线 | stationPlan.js 与 fixtures.js 定义站前和站内实体，stationKit.js 组装厅体。transit.js 提供层间位置、通道和设备，tunnelShell.js 与 transitArt.js 拼合地下。改占地后运行 art/transit-textures.py 重烘。 | tests/station.test.mjs、tests/art22c.mjs、tests/station-layout.mjs，[资源及约束](docs/art22c/ASSETS.md) |
| 医疗与旧城 | `neighbourhoodParts.js` 组合 `clinicKit.js` 与 `oldTownKit.js`，`fixtures.js` 及 `yardFixtures.js` 定义碰撞，`campusPaving.js` 描述局部铺装。床位改动须复核 `art/clinic-atlas.py` 的地胶和 `detailAssets.js` 挂点。 | `tests/neighbourhood.test.mjs`、`tests/art22b.mjs`、`tests/clinic-layout.mjs`，[资产目录](docs/art22b/ASSETS.md) |
| 南岸和霓虹街市 | `cityScenery.js` 按分区装配 `frontageKit.js`，共用件在 `frontageParts.js`。门洞读取 `access.js`，柜台读取 `fixtures.js`，设备挂接见 `detailAssets.js`。可见敌人切顶由 `renderer3d.js` 处理。 | `tests/frontages.test.mjs`、`tests/art22.mjs`，[资产及挂点](docs/art22/ASSETS.md) |
| 镜头、摇杆、瞄准 | `cameraController.js` 管理镜头、地面射线、遮挡。输入由 `input.js` 采集，`viewBasis.js` 定义相机和引擎共用的地面基向量。三者位于 `src/game/`。 | `node --test tests/camera.test.mjs`，浏览器复测鼠标和双拇指 |
| 战局时钟、枪械、医疗 | `game/main.js → frameClock.js → engine.js`。射线首次接触在 `shotContact.js`，武器属性由 `raid/fieldEquipment.js` 刷新，治疗在 `game/treatment.js` 完成时扣物。 | `tests/runtime.test.mjs`、`tests/field-equipment.test.mjs` |
| AI、视野、声音 | `game/enemyCombat.js` 处理追击、搜索与返回，`engagement.js` 处理 Boss，`perception.js` 统一自动瞄准、地图和人物显隐，`audio/events.js` 计算声音距离与遮挡，`audio/manager.js` 管理音频总线、声部与缓存。 | `tests/perception.test.mjs`、固定病房转角的 `tests/v10c-sight.mjs` |
| 渲染、资源、帧耗时 | `game/renderer3d.js` 绑定世界和 Three.js，`postProcess.js` 管理画质，`actors3d.js / outfitArt.js` 组合角色，`world/cityScenery.js / spatial.js` 加载与卸载视觉区块。`frameMonitor.js` 记录 CPU 时间。 | `tests/spatial.test.mjs`、`tests/v10c-benchmark.mjs`、`tests/v10c-live-metrics.mjs` |
| 地图及搜索物 | `world/geography.js / parcels.js / plan.js` 定义结构和点位。`fixtures.js / access.js / transit.js` 定义可走表面及房间，`atlas.js` 绘地图，`raid/containerArt.js` 绘可搜物件。 | `node tests/verify-map.mjs`，发布时运行 `tests/v10b-walk.mjs` |
| 美术资产 | 物品清单 `art/catalog.json`，静态图标 `public/art/`。场景 GLB 清单 `src/world/detailAssets.js`，生成器 `art/city-models.mjs`。共享材质见 `world/finishes.js`。 | `node --test tests/city-assets.test.mjs`、目标区域实拍 |
| 物品、所有权与存档 | 定义在 `raid/items.js`，容器在 `containers.js / raidPack.js`，网格移动在 `inventory.js`，局内交换在 `fieldEquipment.js`。出击与结算分别经 `loadout.js / settlement.js`，持久化集中在 `save.js`。 | `npm test` 覆盖幂等结算、迁移、仓库和安全箱 |
| HUD、局外、移动端 | `ui/shelter.js`、`ui/raidInventory.js`、`ui/styles/`。修改触屏交互需同时检查 `game/input.js / gestures.js / controlSettings.js`。 | `npm run test:browser`，`gestures.spec.js` 同时运行 Chromium 与 WebKit |

## 可行走基地

`src/base/layout.js` 定义设施位置及通行范围。`sceneManager.js` 更新独立基地场景与角色。`art.js`、`floor.js` 和 `furnishingArt.js` 负责设施三级外观、地面、装饰和展品。`construction.js` 维护槽位与实物归属。`src/ui/baseBuild.js` 通过原有 save.transact 和 hideout.upgrade 完成建设。验证入口为 `tests/base.test.mjs`、`tests/browser/immersion.spec.js` 和 `tests/v10d-transitions.mjs`。

城市道具通过 `art/interior-kits.mjs` 与 `art/city-models.mjs` 重建。用 `QA_URL=http://127.0.0.1:4371/?qa node art/bake-reflections.mjs` 重新采集检查站反射贴图。采样命名、映射及许可见 [资产库](docs/v10d/ASSETS.md)。

## 街道、屋面与场景材质

`src/world/streetscape.js` 从道路折线、道路宽度和建筑占地计算断面、过街线、路灯位置和排水口。`frontages.js` 依据实际入口保留缘石开口。`parcelGround.js` 按同一地块的建筑分翼铺地。`marketFrontage.js` 是摊位碰撞、灯串和 GLB 挂件的共同坐标来源。

`roofSections.js` 提供共享坡屋面与采光屋面截面，`finishes.js` 给出材质的物理参数和米制纹理尺度，`fixtureShadows.js` 从室内功能物件的占地生成接触阴影。调整点位后运行 `tests/streetscape.test.mjs`、`tests/verify-map.mjs` 与多种子走查。[固定机位与复验方法](docs/environment/REPORT.md)

## 场景资产接入

GLB 使用米和 Y 向上，模型原点设在安装点。模型文件自包含，使用项目原创几何与 PBR 材质。用 `node art/city-models.mjs` 重建首批四种模型。Blender 导出相同约定的 glTF 2.0 二进制即可替换。静态重复件复用模型和材质，首次接近时请求文件，离开高细节距离后保留街区的程序化基础外形。清单的实例 ID、资源名、楼层、坐标、比例、显示距离独立于玩法。装饰件不定义可搜索物；有物理或交互用途的新增道具须分别在家具或容器配置中声明占地和 ID。本轮导入的是静态件，带骨骼角色的动作绑定需另行接入。

## 测试层级

局部修改先运行对应文件。阶段结束运行集成测试和受影响浏览器用例。合并前运行锁文件安装、单测、构建及完整 Playwright 回归。发布时补跑多种子全图、自动玩家完整路线、同机位前后图以及冷启动和稳定性能采样。基准和发布使用同一实例顺序运行 GPU 测试。固定机位允许调试定位，实走计时从正常出生点开始。

开发服加 `?qa` 提供 `raidQA`，另加 `&lens=A`、`B`、`C` 或 `ortho` 对照镜头。生产构建不开放此入口。`main` 通过唯一验证工作流更新 `gh-pages`。完整关卡编辑器留待后续规划。

## 敌方交战与掉落

`world/plan.js` 维护原巡逻 ID 和新增的具名驻点，`game/city.js`、`operations/events.js` 验证本局落点。`game/aiWeapons.js` 从玩家武器表派生敌方武器与角色风格。`enemyCombat.js` 负责视线采样、最后观察点、开火名额、弹匣和返回驻地。`hostileFire.js` 将实际射线首碰送入伤害、弹道、空间音频及受击方向提示。尸体使用敌人当前弹匣和备弹创建唯一容器。种子压测、六区实测及截图入口见 [战斗报告](docs/combat/REPORT.md)。

等级分配和区域攻击上限在 `src/game/encounterRanks.js`。调整 AI 武器后运行 `tests/threat-lab.mjs`，用 `tests/verify-threat-samples.mjs` 对照旧版同种子数据；`tests/threat-survival.mjs` 单测玩家还击、掩体、护甲和治疗策略。[V1.1A-3 数据](docs/v11a3/REPORT.md)

### 玩家视野与迷雾

| 入口 | 职责 |
| --- | --- |
| src/game/playerVision.js | 玩家扇形与近身感知、精确目标遮挡、分楼层极坐标距离缓存 |
| src/game/visionPass.js、postProcess.js | 从场景深度和摄像机反投影恢复世界坐标，按画质应用冷灰渐变 |
| src/game/render.js、renderer3d.js、src/world/atlas.js | 实体、粒子、弹道、标签、地面遮罩及小地图 |
| tests/player-vision.test.mjs、tests/vision-corner.mjs | 边界、门禁、楼层、换向、触控锁敌及医院墙角 |

## Art Upgrade 1.0 北港标杆

- `src/world/cityScenery.js` 按 `freight-bonded` 选用 `bondedWarehouse.js`，`portKit.js` 提供货架、门棚与机械部件。墙体与货架读取现有 `access.js` 和 `fixtures.js`。
- `src/game/buildingFade.js` 只剔除标记为 `shelteredStock` 的静态货物。其他建筑不必添加该标记。保税仓切顶时恢复显示。
- `art/bake-port.py` 生成三张离线贴图。修改布局前读 [美术规范](docs/art-direction.md)，修改后运行 `node --test tests/port.test.mjs` 和 [固定机位测试](docs/art-upgrade/REPORT.md)。

## Art Upgrade 2.0

| 修改内容 | 入口与依赖 | 验证 |
| --- | --- | --- |
| 共享贴图和物理参数 | `src/world/materials.json` → `art/bake-pbr.py` → `public/art/pbr/`。运行时用 `finish(key)` 取共享材质，画质切换用 `materialQuality` 和 `pavement` | `node --test tests/art2.test.mjs` |
| 地块、路缘和湿痕 | `art/paving.js` 读取地图和共享材质，`node art/bake-paving.mjs` 重烘焙。积水几何由 `src/game/wetStreet.js` 读取同一排水口配置 | 道路或建筑移位须重烘焙并复跑占地和地图走查 |
| 光、雾色和阴影 | `src/game/cityLighting.js` 的 `CityLighting.update` 与 `lampColour`，渲染器管理灯池和方向光，`src/world/fixtureShadows.js` 负责室内接触影。玩家视野另由原有系统处理 | [同机位流程和报告](docs/art2/REPORT.md)，截图脚本 `tests/art2.mjs` |

## Art Upgrade 2.1

- 地图控制点和转弯采样在 `src/world/geography.js`，步道、前场、绿带和路面标记在 `publicRealm.js`。两者供 `cartography.js` 与 `art/paving.js` 共用。静态入口坡面在 `entryWedge.js`。铁路和嵌板道口坐标在 `quay.js`。
- `parcels.js` 生成分翼。修改有体积的物件时同步检查 `plan.js`、`game/city.js`、`fixtures.js` 和 `access.js`。改动道路、灯位或地块后执行 `node art/bake-paving.mjs` 更新两张城市贴图。
- 运行 `node --test tests/art21.test.mjs` 检查道路净空及门洞，`node tests/art21-exits.mjs` 复测三个出口。增量对照与多种子复测见 [2.1 报告](docs/art21/REPORT.md)。

## Art Upgrade 2.2-D · 北港

- R2 的箱体三面图集由 `art/freight_skin.py` 生成，经 `art/bake-yard.py` 写入 operations.webp。道口与轨枕共享 `quay.js`，支柱与灯具按 `freightYard.js` 独立批次进入 `buildingFade.js`，B03 的 `pavementTiers` 只在画质变化时更换材质。[复测步骤及结果](docs/art22dr2/REPORT.md)。

- `src/world/portPlan.js` 提供设备中心与工作面，`yardFixtures.js` 接入实体，`art/bake-yard.py` 同步烘焙作业面与标牌。共享组件在 `portKit.js`、`freightParts.js`，建筑入口在 `cityScenery.js`。B03 单独由 `bondedWarehouse.js` 处理，其余由 `freightBuildings.js`、`freightYard.js` 装配。
- 修改切顶或吊臂遮挡后运行 `node --test tests/port*.test.mjs`。修改实际占地还需执行点位对照与全图走查。截图库、短采样、手机复测及图纸复现见 [北港报告](docs/art22d/REPORT.md)。
