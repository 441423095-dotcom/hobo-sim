# 流浪汉模拟器 — 交给下一个 AI 的交接文档

这份文档写给接手这个项目的 AI。读完这一份就该能动手，不用翻历史。
`NOTES.md` 是旧的一页速查（拆模块的规矩、大场景的分节顺序），内容仍然有效，
两份一起读。

---

## 1. 这是个什么项目

俯视 2D 的街头生存游戏：你在一条由九个街区接成的城市里流浪，翻垃圾桶、
乞讨、偷东西、捡废品、合成、卖给店铺，攒精力、攒钱、熬过一天一天，
最后要么当上流浪汉之王（四人支持后选举），要么攒够十万。

- 版本 `0.12.0`（`game.json`）。能正常跑，没有报错。
- 用户在 iPhone 上玩，通过应用里的 Run 按钮，看的是手机面板里的网页预览。
- 远端仓库 `https://github.com/441423095-dotcom/hobo-sim.git`，
  线上地址 `https://441423095-dotcom.github.io/hobo-sim/`（GitHub Pages）。

## 2. 怎么运行、怎么"打包"

**这个项目没有构建步骤，也没有 npm、没有 package.json、没有 node_modules。**

- `index.html` 只做三件事：引样式、引 `vendor/phaser.min.js`（经典脚本，
  定义全局 `Phaser`）、引 `src/main.js`（ES 模块）。
- 改完文件就能跑。不需要编译、不需要打包、不需要终端。
- 交付方式就是提交并推送：`git_commit` 然后 `git_push`。
  推送成功后 GitHub Pages 上的地址就是最新的。
- 推送经常因为 GitHub 登录失效被拒（报错大意是 sign-in revoked）。
  这只能由用户本人在 App 设置里重新登录 GitHub，不要反复重试，
  用中文告诉用户去登录一次，然后他说一声再推。

## 3. 红线（违反任何一条都会白屏或坏档）

1. **不要 import Phaser。** 它是全局变量，从 `vendor/phaser.min.js` 来。
2. **不要动 `vendor/`。** 不要加 CDN、不要加 npm 包、不要加 TypeScript、
   不要加打包工具。所有东西必须已经在项目里。
3. **所有 import 路径必须以 `.js` 结尾**，并且文件真实存在。写错一个，
   整个模块图断掉，页面全黑，没有任何提示。
4. **新场景必须登记在 `src/main.js` 的 `scene` 数组里**，否则永远不跑。
   `this.scene.start('Key')` / `launch('Key')` 的 key 必须和场景类里完全一致。
5. **Phaser 4 不是 3。** 最容易踩的一条：`group.children` 现在是原生 `Set`，
   没有 `.iterate()` 也没有 `.each()`，要用 `group.children.forEach(...)`
   或 `group.getChildren()`。`Point` 改叫 `Vector2`，画布渲染器已废弃。
6. **不要手改 `src/haptics.js`。** 它由工具生成，改它会被覆盖。
   游戏里所有震动都从 `src/feedback.js` 的 `haptic(name)` 走。
7. **不要整份重写两个大场景。** 定点替换，一次一件事。

## 4. 体量与文件地图

总计约 23,800 行。两个场景文件占约 60%，但都按功能分节，
改功能只要定位那一节，不用读整个文件。

| 文件 | 行数 | 干什么 |
| --- | --- | --- |
| `src/scenes/StreetScene.js` | ~6,950 | 街道本身：建造、行走、拾荒、偷窃、帮派、时间、天气、警察 |
| `src/scenes/HudScene.js` | ~7,450 | 全部界面：摇杆、按钮、面板、对话、地图、背包、商店、设置 |
| `src/art/scenery.js` | 3,493 | 街道美术，一张张贴图画出来的函数 |
| `src/art/sprites.js` | 804 | 人物与道具的像素图 |
| `src/shops.js` | 722 | 每家店的位置、商品、价格、店主 |
| `src/audio.js` | ~800 | 全部音乐与音效，Web Audio 代码合成，没有音频文件 |
| `src/districts.js` | 406 | 九个街区的数据：色调、路人、垃圾桶、地面垃圾、地标 |
| `src/errands.js` | 373 | 每个店主的私事（三步） |
| `src/counter.js` | 357 | 买卖：买货、卖废品、卖赃物、回收、当场吃 |
| `src/ganglines.js` | 240 | 三个帮派的小主线 |
| `src/food.js` | 226 | 食物与摊位菜单 |
| `src/lines.js` | 199 | 台词：路人、拒讨、店主语 |
| `src/shopkeepers.js` | 167 | 店主私事的运行逻辑 |
| `src/gangs.js` | 161 | 帮派数据（老鸦、铁皮、长椅会） |
| `src/goals.js` | 134 | 老周的每日目标 |
| `src/loot.js` 118 / `src/repair.js` 174 | | 赃物、工具耐久与修理 |
| `src/street*.js` `city.js` `trade.js` `craft.js` … | 10–100 | 各系统一个小文件 |

### 两个大场景的分节顺序

两个文件都用 `// ------ 标题` 分节。**行号会变，标题不会，所以用搜索标题。**

- `StreetScene.js`：chapter one → the gangs → building → public → the counters →
  crafting → the city → gameplay → begging → weather, city → the bag →
  tester extras → things on the street → the bus stops → the bus depot →
  the night market → the slot machine → the bench → the machines → old Zhou →
  the shopkeepers' business → police → walkers → frame → layout
- `HudScene.js`：construction → the QTE → a mugging → things on the street →
  peddling → tester panel → tester bits → begging style → backpack → the seasons →
  today's jobs → first time in → talking head → old Zhou's lore → king of hobos →
  layout → input → shop → the stalls → the city map → the bench → the nook →
  the vending box → the slot machine → end of a run → frame

### 拆模块的固定写法

模块导出函数，第一个参数是场景 `scene`，用 `scene.run`、`scene.player`、
`scene.floatText(...)`；场景里留一个同名方法转发。这样调用方完全不用改。
场景给模块留了两个只读上限：`scene.hungerMax`、`scene.energyMax`。

**一次只拆一块，拆完立刻跑一遍再往下。** 一口气拆完就是之前反复卡死的原因。

## 5. 布局与绘制的规矩

- 画布是 `Phaser.Scale.RESIZE`，手机面板可能竖着、横着或变宽。
  **永远不要写死宽高**，读 `this.scale.gameSize`，并在
  `this.scale.on('resize', ...)` 里重摆。
- `src/layout.js` 的 `layoutFor(w, h)` 说明：没有控制条，
  HUD 直接盖在街道上，游戏区就是整个面板。
- 街道是**绝对坐标**画的，高度 1440：每个街区是一条 640 宽的长条，
  九个街区左右、上下拼起来（`src/streets.js` 的 `CITY` 3×3 网格，
  `DISTRICT_ORDER` 的九个 id：market / square / alley / park / camp /
  slum / commerce / nightlot / depot，各带一个 `busStop`、`mapPos`、`mapColour`、
  `unlockAfter`、`cops`、`pedKinds`、`junk`、`bins`、`litter`、`mats`、
  `vending`、`slots`、`benches`、`landmarks`）。
- 深度用 y 当深度（`setDepth(y)`），靠下的人盖住靠上的，这是俯视感的关键。
- **不许遮挡交互物。** `StreetScene.spotBlocked(strip, x, y, w, h)` 是唯一的
  占位查询：它把垃圾桶、乞讨垫、售货机、老虎机、长椅、地面垃圾、公交牌、
  树和绿篱算作"已被占用"，外面留 26 像素的边。装饰（斑马线、灯、停着的车、
  遮阳棚、花箱、木箱、自行车、路桩、草、花）先问一遍，占了就让。
- **地面垃圾要先查再画。** 上一轮踩过的坑：先画垃圾、再检查占位，
  被判定冲突的垃圾不再挂交互但图还留在地上，于是满地瓶子却点不动。
  任何可拾取的东西，占位检查必须在 `this.add.image` 之前。
- 装饰层最后画，这样它不会盖住任何能点的东西。
- 面板一律缩放淡入淡出，按钮要够拇指点，文字必须在自己框里不溢出。

## 6. 状态与存档

- 所有玩法状态挂在 `run` 对象上（金钱、精力、饱食、背包、天数、时段、
  通缉、口碑、帮派声望、家、家具、私事进度……）。存档就是把它 JSON 化。
- `src/save.js`：`saveGame(payload)` / `loadGame()` / `clearGame()` /
  `hasGame()` / `savedInfo()`，localStorage 键 `hobosim.save.v1`。
- 剧情、目标、私事、帮派主线、遭遇全都是**纯数据模块**
  （`story.js` `goals.js` `errands.js` `ganglines.js` `encounters.js`），
  进度存在 `run` 上，所以存档天生就能带上。
- 同类要素共用同一套步骤种类：`go`（去某区/某段/某天气）、
  `bring`（交物品）、`pay`、`wanted`。`errands.js` 里的 `errandMet()`
  被帮派主线复用。
- 任务只有玩家在面板里选了"接下"（`started` 标记）之后才开始推进，
  否则路过就自己完成了。

## 7. 音频与震动

- 没有任何音频文件。`src/audio.js` 用 Web Audio 合成音乐、天气声和音效。
- 三个总线：`musicBus`（音乐）、`ambienceBus`（雨雪，跟着音乐开关走）、
  `sfxBus`（音效）。音乐有四档 关 / 小 / 中 / 大（`MUSIC_LEVELS`），
  天气声是极轻的一层（`RAIN_LEVEL`、`SNOW_LEVEL`），天气声在关的时候
  要真的 `stop()` 掉声源，只把增益降到底还会留一丝嘶声。
- 设置面板：音乐（点击循环四档）、音效、震动、恢复默认、测试面板。
- iOS 上网页没有震动 API，预览里不会有任何震感；不要向用户承诺能感觉到。

## 8. 现在的已知问题（用户最在意的）

1. **物品贴图还会堆叠重合。** 已经加了占位检查，但仍有残留。
   新加任何东西，先查 `spotBlocked`（或扩展它）再画。
2. **九张地图差异化不够。** 九张图是同一个模板：640 宽长条、中间一条马路、
   两边人行道、同一套立面算法，只有色调和道具在换。已经做过一轮
   "每区自己的地面材质 + 进入时弹出大地名 + 占位"，仍然不够。
   下一步最有效的是：**每张图一件占屏幕三分之一以上的大件地标**，
   其次是**街道结构本身不一样**（公园没有马路、场站是水泥空地、后巷窄一半）。
3. **地图太长。** 现在是 1440 高，一屏只能看一半多，中段常有空路。
   缩短到 1080 是可行的，但要同时改一百多个散落的 y 坐标
   （垃圾桶、垫子、垃圾、长椅、售货机、公交站、店铺、营地、帐篷、老周、
   工作台、斑马线、停车、火盆、出口），而且最容易在这一步生出新的重叠。
   所以**缩图要单独一轮做，不要和别的改动混在一起**。
4. **用户抱怨过"卡住"。** 原因是一次改一大片、中间没有反馈点。
   每轮只做一件事，做完就提交推送，让用户先看到效果。
5. 一些历史细节已经修好，别再改坏：公交站可以快速移动、火盆都在角落、
   路面已经不放红凳子、废弃场站只留两台车、长椅上的人是坐在椅面前面。

## 9. 怎么和这个用户配合

- **说中文。** 代码和注释用英文，界面文字用中文。
- 他经常连着发同一条消息好几遍（网络重发），不要因此重复干活，
  也不要问"你是不是发了五次"。
- **每轮结束都要提交并推送**，不用等他说；推送失败就告诉他去重新登录。
- 大的改动先聊再动。他明确说过"你先跟我沟通再改"以及
  "不要动工，等我下令再改"。小 bug 修不用问。
- 他不喜欢空洞的列表，喜欢具体到"改哪个文件、变成什么样"。
- 不要用 emoji。不要贴大段代码到聊天里，代码放文件里，聊天只说改哪一段。
- 他关心三件事从没变过：界面不能盖住游戏区、文字不能出框、
  按钮要能用拇指点、对话要具体不要模板腔。

## 10. 还挂着的待做（路线图里的未完成项）

1. 每日废品行情与传闻：当铺和旧货摊每天收货价不同，市场街口一块黑板写当天价，
   老周和摊主偶尔提一句哪条街有货。
2. 城管班次与巡逻路线：固定路线和班次，胡同口公告栏能看到今天怎么排，
   被记过的街区班次更密。把躲城管从靠运气变成看时间。
3. 街边的猫和狗：街角、车底、垃圾桶后面有猫狗，能喂剩菜；喂熟了跟着走、
   夜里壮胆、降低被打劫概率、冷天能抱着取暖；喂不熟就冲你呲牙。
4. 向店主赊账：钱不够可以跟熟店赊一顿饭或小件，欠条记账，老周和店主会提一句；
   拖着不还掉好感、当街催债，还清后信用更好、额度更高。
5. 维修店与会坏的工具（用户点名要做的那一条）：后巷开一家维修店，
   师傅叫老修，退休钳工，手稳嘴臭，半开卷帘门底下堆着拆下来的自行车轮子。
   开锁器、刀片、小撬棍、手推车用几次会磨损或坏掉，拿到店里花点钱和零件能修，
   比重新买便宜得多。老修自己也有麻烦：城管扣了他的工具箱、
   缺一个从旧电扇上拆下来的马达，帮他把东西弄回来就能便宜修。

## 11. 踩过的坑（省得再踩一遍）

- 在车流循环里引用了一个不存在的函数（`shopHeightHalf`），整页白屏。
  改完一轮一定要把新加的名字全都核对一遍是否存在。
- 先画垃圾后查占位 → 满地能看不能捡。
- 靠 `group.children.iterate()` 在 v4 里直接抛错。
- 一轮里改太多，工具调用拖得太长就会卡住；宁可多轮。
- Phaser 报错不会出现在界面上，只会白屏。改完要自己逐条核对：
  导入路径、导出名字、场景注册、纹理 key、动画 key。

## 12. 一个能用的自检清单

每轮提交前过一遍：

1. 新加的 import 路径带 `.js`，文件真的存在。
2. 从那个模块导入的名字，确实被 `export`。
3. 新模块能从 `src/main.js` 顺着 import 图找到。
4. 删掉的文件没有任何地方还在引用。
5. 新场景在 `src/main.js` 的 `scene` 数组里。
6. 用的纹理、音频、动画 key 都是真的加载过的。
7. 引用的 `assets/` 文件都存在。
8. 新摆的东西都先过了 `spotBlocked`。
