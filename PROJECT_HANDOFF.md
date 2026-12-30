# 《裂隙觉醒录 · 异能观测手记》作品文档与对话交接手册

> **文档用途**：完整沉淀本项目从立项到当前版本的全部设计决策、对话演进、技术架构、数据结构、避坑记录与跨设备续改指南。  
> **最后同步时间**：2026-12-30  
> **当前体量快照**：**500** 项核心超能力（原创 + 致敬）｜**115** 位跨界彩蛋人物（全附手绘 `32×32` 像素肖像）｜**8** 大种族｜**36** 项像素联动特征｜**134+** 觉醒地点｜**零构建纯静态前端**  
> **线上地址**：<https://fatball0725.github.io/rift-awakening/>

---

## 一、作品定位与不可妥协的核心气质（续改必读）

《裂隙觉醒录》灵感起于 `https://github.com/8b-powers/8b-powers.github.io`，但已在视觉、交互仪式、词库文学性与玩法深度上完成全面重构，形成独立辨识度：

1. **视觉风格（护眼米棕像素手账）**
   - 放弃原参考站的暗黑霓虹 + 旋转罗盘/星盘视觉，采用**暖米色羊皮纸、浅茶色、深焦糖棕、复古印章红/烫金**的极简护眼配色，搭配 `Fusion Pixel SC` 像素字体。
   - 背景舞台为纯 Canvas 渲染的**「复古手账印刻桌台」**（阳光微尘、纸页装订线、温和爆发粒子），无任何外部框架与构建步骤。
2. **文案气质（忧伤、诗意、具体、偶有荒诞幽默）**
   - 约 **1/4** 的核心能力附带手工撰写的**文艺批注**（如 `分身` → *“分身能分走我的一半烦恼吗？”*，`日冕降临` → *“那一刻，我看见了两个太阳。”*）。
   - 偏好**具象而诗意的数值**（如温度为太阳表面的 1/10、蝴蝶扇动翅膀摧毁堪萨斯一座小镇、0.3 秒静止琥珀）与**忧伤克制的发动条件 / 沉重代价 / 增幅异象**。
   - **避免**无聊的生活琐碎实用型能力（如“知道哪里堵车”“知道哪条队快”），保留奇趣、超现实、戏剧性、反差萌或致敬脑洞。
   - **保持克制的数据展示**：卡片区**已删除**“1/N · 约 X 次观测可见一次”文案，不要重新加回。
3. **交互仪式（三段短按逐层揭晓，拒绝长按）**
   - **① 寻访行者**：抽出像素小人、种族、外貌特征、界域、可选身份与觉醒地。
   - **② 揭示异能**：翻开十二星象动态像素徽章、能力名、能力说明与文艺批注。
   - **③ 定格命轨**：展开条件/代价/增幅/异象、觉醒故事、放大版**十档六维雷达**（含 `∞破格` 刺穿外框特效）与**命轨综合测定笺**（危险度、适用场合、破绽、观测员总评）。
   - 支持空格 / 回车逐步推进，也提供「直接全展开」快捷入口。
4. **排版与移动端红线**
   - 桌面端与窄屏手机竖屏（`≤ 520px`）均已专门调优；**不要大幅拉伸卡片宽度**（防止卡片显得空旷扁平），且 `.emblem-box` 必须维持 `aspect-ratio: 100 / 45`，避免星象画布被压扁。

---

## 二、完整对话与迭代演进记录

以下按时间顺序归纳本次从 0 到 1 全部核心需求与落地成果：

| 阶段 | 用户核心诉求 | 落地改动与关键决策 |
| :--- | :--- | :--- |
| **1. 立项与风格重构** | 参考 `8b-powers` 制作同类网页，但要与参考站明显区分；保留像素风，改为米色/棕色护眼极简主题；加入 1/4 比例的文艺批注 | 搭建纯静态像素架构，引入 `Fusion Pixel SC`（8/10/12px），定调暖米纸+焦糖棕手账主题，建立 `js/data.js` 与约 1/4 文艺批注机制。 |
| **2. 角色多样性与觉醒地** | 像素小人发色/肤色/瞳色/服装可大胆随机组合（如白发黑皮黑衣）；新增种族（人类/仿生机器人/精灵等）；把“觉醒时间”改为不限于地球的“觉醒地点” | `js/travelers.js` 实现 8 大种族、高自由度调色板与独立瞳色；觉醒地覆盖地球现实地点与仙女星系、精灵山丘等跨界坐标。 |
| **3. 本地 BGM 与开关** | 将本地《Running Up That Hill 纯音乐 / 巨构の小曲》作为网页 BGM，并增加「开/关背景音乐」按钮；随后排查并修复音乐无声问题 | 音频复制为 `audio/bgm.aac`（~28.1MB）；顶部新增 `#bgmBtn` 淡入淡出控制；修复浏览器大音频加载卡死与自动播放解锁（本地服务改用 1MB 分片 `HTTP 206 Range` 流式响应 + `setInterval` 淡入）。 |
| **4. 告别罗盘 · 三段短按** | 去除长按与罗盘样式，改为短按三次逐层揭晓（行者 → 异能与批注 → 词条与六维） | `js/renderer.js` 重绘复古手账桌台舞台；`js/app.js` 重写 `idle → step1 → step2 → done` 三段短按状态机与进度印记条。 |
| **5. 脑洞能力与十档六维图** | 新增“惊雷（破坏破格）”“猫骗”“看广告复活”等天马行空能力，删除生活化无聊能力；放大六维图拉开“铁头功”与“宇宙寂灭”的区分度；丰富第 ③ 次抽取内容 | 六维升级为 10 档（`F` ~ `SSS` + `∞破格` 刺穿外框）；新增第 ③ 印「命轨综合测定笺」；修复了雷达刻度文字与底部元素的重叠问题。 |
| **6. 职业、地名、代价与诗意数值** | 职业不必人人都有并加入“执行官/披萨品鉴师/警探/海盗”；童话地名不局限于五字且提高现实地点比例；加强眼睛/语言/高阶能力的沉重代价；加入具体诗意数值与“瓶中小人/机械降神/除你武器”等致敬能力 | 约 32% 行者隐藏身份栏；地球现实地点占比提至 ~82%；新增 `E`（眼）/ `V`（言）/ `H`（高阶）专属代价标签优先匹配机制。 |
| **7. 扩容、去 `1/N` 与文学人名** | 扩大能力库体量、删去 `1/N 约 X 次观测可见一次`、提高 `N 寻常` 占比；扩充忧伤文艺条件/代价/增幅；人名去网文感、改按觉醒地关联现实文学风人名（仿生机器人不限） | 移除 `.odds-box`；调整 `TIERS`（34/34/19/8.5/3.5/1.0）与 `RARITIES` 阈值提高 N 阶占比；扩充忧伤文艺词条与地域关联命名系统。 |
| **8. 像素联动【特征】** | 行者便签新增「特征」栏，并与像素头像严格同步（如独眼戴眼罩、白化病全白肤发等），种类丰富少重复 | `js/travelers.js` 与 `js/renderer.js` 实现 36 项像素实时联动视觉特征（且把眼罩从普通随机饰品排除，避免冲突）。 |
| **9. 手机适配与图标封面** | 单独优化手机竖屏字体与换行，避免拉伸过扁或留白太空；绘制与 UI 一致的 1:1 图标和 3:4 封面 | 移动端断点收窄至 `≤ 520px` 并限制卡片最大宽度，`.emblem-box` 锁定 `100/45` 纵横比；生成 `media/icon.png`（1:1）与 `media/cover.png`（3:4）并挂载 favicon / og:image。 |
| **10. 跨界彩蛋人物库与持续扩容** | 设计致敬彩蛋人物（如 `Peter Parker`、`五条悟`、`宇智波佐助`、`Invincible`、后陆续新增 `成龙/龙叔`、`路明非` 等），支持名字输入与随机双触发，配高还原度专属像素画；再扩充 100+ 原创与致敬能力（含 `泡泡星球` 等）并严格去重 | 建立独立模块 `js/easter_eggs.js`，当前拥有 **115 位**彩蛋人物与专属 `32×32` 像素肖像；核心能力库扩充至 **500 项**；同时拓展了人物码查卡（`RF-/SP-/DY-/NM-`）与离线二维码转发海报功能。 |

---

## 三、项目目录结构与模块职责

项目根路径：`d:\agy project\`（零打包、零外部 CDN 依赖，纯 HTML/CSS/Vanilla JS）。

```text
d:\agy project\
├── index.html             # 主页面结构、三段手账台、手记规则弹窗、转发扫码弹窗
├── styles.css             # 暖米棕复古像素主题、三栏手账布局、移动端 <=520px 适配
├── README.md              # 仓库简介文档（GitHub Pages 展示用）
├── PROJECT_HANDOFF.md     # 本交接文档（跨设备续改核心参考）
├── js/
│   ├── data.js            # 500 项核心超能力(CORES) + 12 星象 + 6 阶级/品阶 + 条件(73)/代价(72)/增幅(53)/异象(38)/觉醒故事(31)
│   ├── travelers.js       # 8 种族、36 像素联动特征、14 童话界域、134 觉醒地、30 奇趣身份、地域文学人名与头像基因
│   ├── prng.js            # Mulberry32 确定性伪随机、名字哈希、手记码/人物码编解码、UTC 每日时间工具
│   ├── easter_eggs.js     # 115 位跨界致敬/玩梗彩蛋人物库 + normKey 别名索引 + 115 套手绘 32x32 像素肖像
│   ├── generator.js       # 卡牌生成、彩蛋双触发(名字精准 + 随机约 7.5% 确定性偶遇)、特殊能力专属头像、十档六维与命轨测定
│   ├── audio.js           # 本地 BGM 循环播放与淡入淡出控制 + Web Audio 8-bit 像素音效合成
│   ├── renderer.js        # 纯 Canvas 舞台(手账桌台+粒子)、12 星象徽章、32x32 行者头像(含36特征/彩蛋委派)、十档六维雷达
│   ├── qrcode.js          # 离线二维码生成与扫码海报 PNG 渲染支撑
│   └── app.js             # 三段短按状态机、URL Hash/人物码解析、本地观测手记(localStorage)、转发扫码弹窗与快捷键
├── fonts/                 # Fusion Pixel SC woff2（8px / 10px / 12px）+ OFL.txt（SIL OFL 1.1）
├── audio/
│   └── bgm.aac            # 循环背景音乐（约 28.1 MB，ADTS AAC）
└── media/
    ├── icon.png           # 1:1 像素风作品图标（1024x1024）
    └── cover.png          # 3:4 像素风作品封面（864x1152）
```

> **注意**：`d:\agy project\` 下还有一些你的其他无关实验文件夹（如 `coffee-explainer`、`muscle-explainer`、`xianxia_summit`、`映初圣诞宣传片`、`git-practice`、`my-site` 等），跨设备打包《裂隙觉醒录》时**只需要打包上面目录树列出的文件与目录**（或者直接打包已同步好的 `rift-awakening/` 仓库目录）。

---

## 四、核心数据结构与扩展规范

### 1. 核心超能力数组（`js/data.js` → `CORES`）
每条记录为定长元组：
```js
[tier, aspect, name, desc, stats6, tags, note?]
```
- **`tier`**：`0` 零阶奇趣（权重 34）｜`1` 一阶异闻（34）｜`2` 二阶行者（19）｜`3` 三阶域主（8.5）｜`4` 四阶星渊（3.5）｜`5` 五阶终焉（1.0）
- **`aspect`**（严格限以下 12 个键名，写错会回退或报错）：
  `ember`（烬火）｜`frost`（霜镜）｜`volt`（掣电）｜`chrono`（时砂）｜`void`（折空）｜`dream`（织梦）｜`resonance`（灵律）｜`gear`（机巧）｜`fauna`（万灵）｜`umbra`（渊印）｜`fate`（天命）｜`axiom`（界律）
- **`stats6`**：6 位数字字符串（顺序：`破坏 / 迅捷 / 域界 / 恒定 / 精密 / 蜕变`）
  - 编码映射：`'0'=F`, `'1'=E`, `'2'=D`, `'3'=C`, `'4'=B`, `'5'=A`, `'6'=S`, `'7'=SS`, `'8'=SSS`, `'9'=∞(破格!)`
- **`tags`**：`P` 被动 / `A` 主动 / `O` 需目标 / `E` 眼眸类（易匹配失明/失忆等专属代价）/ `V` 言语声音类（易匹配失声/再也写不了诗等专属代价）
- **`note`**（可选，建议保持约 1/4 覆盖率）：简短文艺批注，不要带书名号或外层引号（渲染层会自动套 `“...”`）。

### 2. 跨界彩蛋人物（`js/easter_eggs.js` → `EGGS` & `drawAvatar`）
新增任意彩蛋人物必须同时完成两处：
1. 在 `EGGS` 数组新增对象：
   - 必填字段：`id`, `aliases`（中英文/俗称数组，查询经 `normKey` 去空格中点转小写匹配）, `name`, `race`, `trait`, `realm`, `job`, `wakePlace`, `aspect`, `tier`, `rarityId`（`N/R/SR/SSR/UR/EX`）, `title`, `powerName`, `powerDesc`, `powerNote`, `stats`, `trigger`, `cost`, `boost`, `phenomenon`, `story`, `scene`, `weakness`, `verdict`。
2. 在 `drawAvatar(canvas, eggId)` 的 `switch (eggId)` 中新增同名 `case '<id>':`，使用 `fillBg`、`baseShoulders`、`baseHead`、`drawEyes`、`px`、`pxLine` 手绘 `32×32` 专属像素肖像。
3. **关键约定**：
   - 彩蛋卡 `core.idx` 固定为 `-1`，`js/app.js` 在统计 `核心收录：X / 500` 时会自动跳过 `idx < 0`，防止污染普通能力池收录进度。
   - 随机彩蛋触发使用 `createRNG(finalSeed).fork('easter')` 确定性派生，因此**分享链接与人物码可以 100% 复现随机抽出的彩蛋卡**。

### 3. 特定能力联动专属像素头像（`js/generator.js`）
普通词库中以下 6 项能力会在抽中时覆盖特殊像素外观（渲染逻辑在 `js/easter_eggs.js` 或 `js/renderer.js` 对应分支）：
- `僵尸`（`jiangshi`）｜`变身恐龙`（`dino_fossil`）｜`变身史莱姆粘液`（`green_slime`）｜`柔情猫娘`（`nekomimi`）｜`大黑天忿怒相`（`mahakala`，锁定觉醒地西藏冈仁波齐）｜`电音rap`（`rapper`）

---

## 五、当前 115 位跨界彩蛋人物完整清单（防重复速查）

新增彩蛋人物前请先对照以下清单检查，避免 ID、姓名或别名撞车：

- **美漫 / 欧美影视科幻**：`Peter Parker(spiderman)`、`Invincible(invincible)`、`Omni-Man(omniman)`、`Tony Stark(ironman)`、`Bruce Wayne(batman)`、`Clark Kent(superman)`、`Doctor Strange(strange)`、`Deadpool(deadpool)`、`Logan(wolverine)`、`Wanda Maximoff(wanda)`、`Captain America(cap)`、`Thor(thor)`、`Hulk(hulk)`、`Venom(venom)`、`Loki(loki)`、`Barry Allen(flash)`、`Magneto(magneto)`、`祖国人(homelander)`、`Joker(joker)`、`Harry Potter(harry)`、`Sherlock Holmes(sherlock)`、`小王子(littleprince)`、`Darth Vader(vader)`、`Yoda(yoda)`、`Gandalf(gandalf)`、`Neo(neo)`、`WALL-E(walle)`、`Rick Sanchez(rick)`、`Jack Sparrow(jacksparrow)`、`John Wick(johnwick)`、`擎天柱(optimus)`、`哥斯拉(godzilla)`、`SpongeBob(spongebob)`
- **日漫 / 特摄**：`五条悟(gojo)`、`乙骨忧太(yuta)`、`两面宿傩(sukuna)`、`宇智波佐助(sasuke)`、`漩涡鸣人(naruto)`、`旗木卡卡西(kakashi)`、`孙悟空(goku)`、`贝吉塔(vegeta)`、`蒙奇·D·路飞(luffy)`、`尼卡路飞 · 五档(nikaluffy)`、`罗罗诺亚·索隆(zoro)`、`波特卡斯·D·艾斯(ace)`、`埼玉(saitama)`、`空条承太郎(jotaro)`、`DIO(dio)`、`灶门炭治郎(tanjiro)`、`Edward Elric(edward)`、`电次(denji)`、`电锯人 · 电次(chainsawman)`、`玛奇玛(makima)`、`帕瓦(power_csm)`、`齐木楠雄(saiki)`、`鲁路修(lelouch)`、`碇真嗣(shinji)`、`哆啦A梦(doraemon)`、`皮卡丘(pikachu)`、`芙莉莲(frieren)`、`利威尔(levi)`、`艾伦·耶格尔(eren)`、`三笠·阿克曼(mikasa)`、`卫宫 · Archer(emiya)`、`金木研(kaneki)`、`坂田银时(gintoki)`、`江户川柯南(conan)`、`黑崎一护(ichigo)`、`蓝染惣右介(aizen)`、`奇犽(killua)`、`西索(hisoka)`、`五代雄介 · 空我(kamenrider)`、`迪迦奥特曼(ultraman)`、`雷姆(rem)`、`影山茂夫(mob)`、`灵幻新隆(reigen)`、`格斯(guts)`、`夜神月(light)`、`L(l_lawliet)`、`Spike Spiegel(spike)`、`02(zero_two)`、`野原新之助(shinchan)`
- **游戏**：`YoRHa No.2 Type B(2b)`、`Link(link)`、`Geralt(geralt)`、`V(cyberv)`、`Mario(mario)`、`Kratos(kratos)`、`Dante(dante)`、`Sans(sans)`、`Steve(mcsteve)`、`Master Chief(chief)`、`Doom Slayer(doomslayer)`、`小骑士(hollowknight)`、`大黄蜂(hornet)`、`隆(ryu)`、`萨菲罗斯(sephiroth)`、`克劳德(cloud)`、`蒂法(tifa)`、`星之卡比(kirby)`、`索尼克(sonic)`
- **国风 / 华语 / 网文 / 玩梗**：`齐天大圣(wukong)`、`猪八戒(bajie)`、`哪吒(nezha)`、`杨戬(yangjian)`、`东方不败(dongfang)`、`罗辑(luoji)`、`古月方源(fangyuan)`、`陈平安(chenpingan)`、`路明非(lumingfei)`、`成龙(jackiechan)`、`阿星(xingye)`、`Donald Trump(trump)`、`Viper(viper)`、`Last炫神 · 许昊龙(xuanshen)`

---

## 六、已知技术避坑与本地运行说明

1. **必须用本地 HTTP 服务预览（勿直接双击 `file://` 打开）**
   - 直接以 `file://` 打开可能导致字体/音频/剪贴板受限。
   - **有 Python 时**：在项目根目录执行 `python -m http.server 8765`，访问 `http://127.0.0.1:8765/`。
   - **纯 Windows 无 Python/Node 时**：可用 PowerShell `System.Net.HttpListener` 起本地静态服务，**务必对开放式 `Range: bytes=X-` 请求做 1MB 分片返回 `HTTP 206 Partial Content`**，否则 28MB 的 `audio/bgm.aac` 容易被 Chromium 中断导致静音。
2. **CSS 隐藏元素防冲突**：`styles.css` 中保留 `[hidden] { display: none !important; }`，防止 `.dossier-row { display: grid; }` 覆盖原生 `hidden` 属性（用于无职业行者隐藏身份栏）。
3. **Canvas 高度同步**：舞台背景渲染器依赖 `ResizeObserver` 监听 `.stage-inner`，不要移除，否则直接全展开卡片时背景纸页会被截断。
4. **改词库后的必做校验**：每次往 `js/data.js` 或 `js/easter_eggs.js` 批量加内容后，务必检查：
   - `CORES` 无重名、所有 `aspect` 属于 12 个合法键、所有 `stats` 为 6 位 `0-9` 数字；
   - `EGGS` 无重复 `id` / `name`、经 `normKey` 归一化后无跨角色别名冲突、每个 `id` 都在 `drawAvatar` 里有对应 `case`。

---

## 七、跨设备打包清单 & 换设备续改提示词

### 1. 打包带走清单
请把以下文件/文件夹一起压缩带走（约 30 MB，主要体积在 `audio/bgm.aac`）：
- `index.html`、`styles.css`、`README.md`、`PROJECT_HANDOFF.md`
- `js/`（全部 9 个 JS 文件）
- `fonts/`（全部字体与 `OFL.txt`）
- `media/`（`icon.png`、`cover.png`）
- `audio/`（`bgm.aac`）

### 2. 在另一台设备开启新对话时可直接粘贴的开场白
> 这是我之前做好的纯静态像素风超能力观测网页作品《裂隙觉醒录》。请先阅读项目根目录的 `PROJECT_HANDOFF.md`，了解它的米棕复古手账视觉规范、三段短按交互、500 项超能力词库与 115 位彩蛋人物结构（注意不要重复已有能力和彩蛋，也不要改动整体护眼手账风格与手机端排版比例）。读完后，帮我继续做以下修改：……
