# Naive Video Skill 3.3 · 鼠标动效、智能运镜与相对时间轴

把一段口播交给 Codex，先看 20 秒，再决定怎么改。新电脑上先做一次 10 秒自测，全程不需要学员自己敲命令。

[下载 10 秒示范](examples/classroom-demo.mp4) · [动效画廊](examples/gallery/index.html) · [8 个课堂模板](examples/effects.html) · [课堂操作手册](references/classroom.md) · [更新记录](CHANGELOG.md)

## 先看点击之前和之后

完整解压后打开[动效画廊](examples/gallery/index.html#q=屏幕操作)，搜索“屏幕操作”。R20 看箭头按下后怎样让开菜单，R21 看入口和结果怎样一起留在画面里，R22 比较改字前后的点击时刻。每段 5 秒，可慢放和导出选镜清单。

演示操作时，鼠标沿弧线移动，镜头在它靠近目标时推近，给展开的菜单留出阅读时间。更改演示文字后，后续动作跟着移动。已有录屏只做取景，保留原来的点击、等待、结果和声音。

[怎样用和验证](references/screen-motion.md) · [可编辑示范](examples/screen-motion/MOTION_PLAN.json) · [已有录屏示例](examples/screen-motion/recording.json)

```text
用 $talking-head-video-pipeline 帮我剪这段录屏。点加号时带近一点，
让我能同时看见加号和菜单。等人看清再拉回，不要挡字或多画鼠标。
```

## 先试试同一张单据的两种走法

在画廊搜「机械桌面」，先选 R14 和 R15 并排重播。第一遍单据直通仓库，第二遍闸杆落下。观众能看出多了哪一步。R12 和 R17 适合把字放到人物身后，让手势带出重音。R13、R16、R18、R19 分别演示翻牌、换档、进纸和按键。

[八段分镜用法](references/desk-motion.md) · [可改字的三维场景](examples/desk-3d/README.md)。离线画廊使用独立绘制的五秒动画，三维工作页使用本机已有的 Three.js，按需生成。

```text
用 $talking-head-video-pipeline 打开动效画廊，搜机械桌面。
把 R14 和 R15 放到我讲同一流程前后变化的两句话上，
保留原声，让我先看这两处。文件已达标又经我确认时，直接给我原文件。
```

## 先挑动作

[下载主分支整包](https://github.com/naive-kun/naive-video-skill/archive/refs/heads/main.zip)，解压后双击 `examples/gallery/index.html`。已经安装的用户可以直接说「打开动效画廊」。画廊能离线运行，无需先安装视频渲染环境。请保留整个解压目录，GitHub 网页里的 HTML 链接显示源码。

1. 在 **39 段中文示范** 和 **150 个配方示意** 中搜索「口播」「转场」「对比」「影视飓风」或编号。点画面放大、慢放、拖动进度。配方来自 [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft) 的 124 张卡，离线示意独立绘制。想看原站短片，点「对照原版（联网）」。
2. 点「选用」，进「已选」并排比较，点「一起重播」。按选择顺序复制清单发给 Codex，也可导出 TXT 稍后拖进对话。
3. 例如「用 R02 让人物退到角落，再用 P064 跟着我的口播逐条出清单，先给我看试片」。Skill 按编号读动作，用你的画面、文字和时码重做。想直接套用可编辑模板，点右上角「课堂模板」。

[动效使用说明](references/gallery.md) · [来源与授权](examples/gallery/NOTICE.md)

## 第一次用，复制到 Codex

在电脑上用 Codex 打开一个空文件夹。把下面这段话发给它。首次准备会下载工具和中文字体。优先使用本机已有的浏览器，缺少时可能还需下载渲染浏览器，建议课前准备。

```text
我是新手，请帮我安装口播课堂。
从 https://github.com/naive-kun/naive-video-skill 获取主分支最新版，核对 VERSION 为 3.3.0 或更新版本，
先读 README 和 references/classroom.md，按 tools/student.py 的复制安装方式操作。
先检查是否已安装，保留旧版。按我的操作系统检查环境，缺什么先说明并征得同意。
帮我完成依赖准备并实际生成 10 秒示范 MP4，打开动效画廊。
没跑出视频就告诉我卡在哪。轮到我操作时一次只说一个动作。
不要上传我的素材或调用付费服务。
```

看到能播放的 10 秒动画、中文字幕和人物让位，表示基础渲染可用。示范人物是插画。真人分割另有本地模型，需要用你自己的素材试一次。若学校网络访问 GitHub 困难，请老师提前发同版本 ZIP，解压后在 Codex 里打开该目录，让它从本地安装。

## 换成自己的视频

把剪好的视频放进一个新文件夹。已有 SRT 字幕也一起放进去。在 Codex 打开这个文件夹并新建会话，发送：

```text
用 $talking-head-video-pipeline 口播课堂包装这个文件夹里的视频。
先核对文件名和时长，保留原片、人声和音乐。
按我说的话挑两三个合适的镜头，先做前 20 秒的可播放预览。
能用真人蒙版就试试字在人后，做不到请说明原因。等我看完再继续。
```

- 有好几条视频时，直接把想剪的那条拖进会话。没有字幕时，Codex 会先核对本地转写能力。
- 想直接选课堂模板，打开安装目录下的 `examples/effects.html`。它和动效画廊可以互相切换，两处清单分开复制。
- 只改一处时可以说「保留别的地方，开头推近一点」。看过试片后说「做整版预览」，看过整版再说「确认，按原画质出成片」。
- 技能列表里应只有一个 `talking-head-video-pipeline`。找不到时先重启 Codex，别重复装。

## 课堂版有什么

| 你想做什么 | 模板动作 |
|---|---|
| 同时提到多个工具 | 图标或短词落下、相撞、弹开 |
| 强调一个问题 | 人物后面出大字、轻推近再拉回 |
| 解释步骤或数字 | 人物缩到角落、分步列表、数字递增 |
| 对照两个观点 | 左右分拍揭晓 |
| 切换话题或展示截图 | 章节提示、完整原图展示 |

模板使用通用配色和独立示范，支持常规 16:9、9:16 恒定帧率素材。真实标识、截图由使用者提供。人像模型适合单人近景。未开启分割时用普通图文布局和矩形窗口。自定义画幅、内嵌字幕、复杂商业片可走下方通用流程。原始音轨以导出验收为准，预览可能重编码。

## 老师与助教

先把同一份代码放进 **独立的下载目录**。下一次升级用新包重跑安装，确认后加 `--upgrade`，旧安装先归档。以下命令供排查，学员可直接让 Codex 执行。Windows 原生用 `py -3.12` 替换 `python3`，不要求 Bash。

```bash
python3 tools/student.py install
python3 tools/student.py doctor
# 用户同意下载后再执行
python3 tools/student.py prepare
python3 tools/classroom.py demo --output "./课堂自测"
# 可选：需另行同意本地安装分割依赖和下载模型
python3 tools/student.py prepare --person
```

推荐 Python 3.12，Node.js 22+ 和 npm、FFmpeg、ffprobe。课堂运行时放在 `~/.naive-video/runtime/3.3.0`（已有 3.2.0 的安装可沿用原缓存），不要把个人素材放入技能目录。自测输出需选一个不存在的新目录。安装完成、示范能播、真人效果通过、用户验收、正式发布分别确认。系统工具与 Codex 本身可能涉及各自费用和联网要求；这个模板无需购买额外动效账号。

---

## 原有通用流程

习惯旧版命令的用户可以保留 Bash 安装方式。与上面的学员安装方式二选一。

```bash
git clone https://github.com/naive-kun/naive-video-skill.git
cd naive-video-skill
bash install.sh --codex
```

### WorkBuddy 用户

新版本整个仓库只暴露一个 `SKILL.md`，所以 WorkBuddy 新安装时只应出现一个技能：

```text
talking-head-video-pipeline
```

初始化、粗剪、字幕、设计、预览和导出都是这个技能内部的工作流，不会再显示成十几个独立开关。如果旧版已经出现多个 `naive-video-*` 技能，请在 WorkBuddy 里停用或卸载这些旧条目，只保留 `talking-head-video-pipeline`；更新后的仓库不会再次创建它们。

### 在素材目录打开 Codex

把原视频放在任意本地目录，然后在该目录打开 Codex。你不需要先创建工程。

### 通用流程启动口令

```text
用 $talking-head-video-pipeline 初始化视频项目，这是我的口播视频：<视频路径>
```

Skill 会检查环境、读取视频参数、询问最少量的风格问题，并告诉你下一句该说什么。你可以什么都不准备直接用默认风格，也可以补一张喜欢的截图，让 Skill 参考它的配色、层级、卡片和构图。

## 新手会经历什么

```text
初始化
  -> 可选粗剪（原片才需要）
  -> 字幕轴
  -> 口播逻辑组与关键词时间
  -> 截图 / 录屏插入方式
  -> 风格与插入时间表
  -> 可选镜头参考
  -> 静态关键帧检查
  -> 官方预览链接
  -> 你确认
  -> 最终成片
  -> 可选复盘与长期规则
```

默认不改原视频、不改变主音频时钟；只有你明确同意粗剪策略后，才会把新生成的粗剪版作为后续工作时钟。它也不会用低清代理冒充最终成片，或让截图被字幕和卡片盖住。

## 原片也能开始：可选 Video Use 粗剪

如果你拿来的是多次重拍、带口误和长停顿的原片，Skill 会先问：`这段视频已经粗剪好了吗？`

- 已经粗剪好：直接进入字幕和设计，不会拿一堆转写选项打断你。
- 还没粗剪：可选调用独立的 [`video-use`](https://github.com/browser-use/video-use) Skill，先盘点素材、提出保留/删除策略，得到你确认后再生成一个不覆盖原片的粗剪版。
- 没安装 `video-use`：会告诉你它是可选能力，并在你同意后再教你安装；不会偷偷装依赖。

需要靠转写找口误和剪切点时，会说明两条路，但不强制选择：

- 云端词级转写：精准粗剪的推荐路线，尤其适合口误、重复和多 take；通常需要自己的 API Key，并可能产生费用。
- 本地词级转写：可离线、可避免云端转写费，但速度、机器要求、口头语保留和时间戳稳定性取决于模型与设备。

已有 SRT、CSV 或词级 JSON 会优先复用，不会重复花钱转写。原片始终保留；确认后的粗剪只会作为后续字幕、动效和成片的工作视频。

## 截图、录屏和产品图怎么插

在设计前，Skill 会问有没有需要展示的截图、录屏、产品图、图表或演示视频，然后让你选择：

- `semantic`：你只给素材，由 Skill 根据字幕语义决定飞入、停留和飞出时间，适合不熟悉时间轴的新手。
- `exact`：你指定第几秒，或者指定“说到哪句话时出现”；这种方式更精准。
- `hybrid`：重要素材由你定，其余交给 Skill。

如果你直接说“你帮我定”，就走语义插入；如果你给了秒数或原话，就按精准锚点执行。所有素材都会在 `EDIT_PLAN.md` 里记录原始要求和换算后的时间。

## 常用说法

```text
初始化视频项目，这是主视频：<path>
这还是原片，先帮我删掉口误、重复和明显停顿
只抽字幕轴，不动视频
用现有 SRT 做动效预览
这些截图你按字幕语义帮我安排飞入飞出：<paths>
说到“这里就是最终效果”时插入 <image-path>，停留 2 秒
参考这张截图设计视频风格：<image-path>
根据字幕语义自动匹配 GSAP 动效，动效密度 balanced
启用 ShotCraft 镜头推荐，最多 3 个；只借镜头语言，截图和演示段禁用
进度到哪了
体检这个视频项目
这个风格以后都这样，记住
复盘这条成片，把确认的问题变成下次的检查项
预览没问题，出最终成片
```

公开安装只会出现一个根 Skill。初始化、粗剪、字幕、设计、预览、导出等步骤是它内部按需读取的工作流，不会在 WorkBuddy 里展开成一排独立技能。完整示例见 [examples/prompts.md](examples/prompts.md)。

## 旧版 Bash 安装选项

```bash
bash install.sh --codex          # 默认：符号链接，更新仓库后立即生效
bash install.sh --codex --copy   # 冻结复制，更新后需重新安装
bash install.sh --claude         # 安装到 Claude Code
bash install.sh --all            # 两边都安装
bash install.sh --codex --force  # 无交互升级，但仍会先备份旧安装
```

卸载：

```bash
bash uninstall.sh --codex
```

安装器不会复制你的素材，也不会写入项目目录，也不会批量清除已有文件：

- 首次安装只创建一个根 Skill。
- 升级时，旧安装先移动到 `~/.naive-video-skill/backups/<客户端>/<时间戳>/`。
- 旧版 `naive-video-*` 多入口会移动到同一备份的 `legacy/` 目录。
- 安装失败时会恢复先前版本；失败副本会保留在 `~/.naive-video-skill/failed/` 供检查。
- 卸载不是永久清除，而是移动到 `~/.naive-video-skill/uninstalled/`，可以恢复。

这些目录位于 Codex、Claude Code 和 WorkBuddy 的技能发现目录之外，因此备份中的旧 `SKILL.md` 不会再次显示成技能卡片。

安装器本身不会创建 `/tmp/naive-video-skill` 或 `_audit_naive_video` 之类的审计副本；这类目录通常来自外部安装器或安全审计。如果用户取消了清理，它们只是额外的仓库副本，可以先保留，不影响 Skill 使用。

真正开始任务时，内部初始化工作流才会在你的视频项目中创建状态和输出目录。

## 环境体检

```bash
bash scripts/doctor.sh
```

至少需要：

- `ffmpeg` / `ffprobe`
- `python3`
- `node` / `npm` / `npx`（使用 HyperFrames 时）

macOS 常用安装：

```bash
brew install ffmpeg node python
```

HyperFrames 可按需运行：

```bash
npx --yes hyperframes --help
```

转写能力不绑定某一个收费 API。Skill 会优先复用已有 SRT/CSV/词级 JSON。只有原片需要粗剪或确实需要重新转写时，才会说明云端词级转写与本地词级转写的差别：精准粗剪优先推荐云端词级方案并明确费用可能性，本地方案保持可选。都没有时会明确告诉你缺什么，而不是假装已经完成。

## 四种风格起点

- `clean`: 白色轻卡片，适合教程和专业复盘。
- `dark`: 深色高对比，适合技术和产品演示。
- `sticker`: 贴纸式动效，适合轻松口播。
- `minimal`: 只保留字幕和少量重点提示。

颜色、字幕、卡片、动效密度和安全区域都写入项目自己的 `DESIGN.md`。公开仓库不包含作者个人品牌规则。

## 截图参考风格

第一次用时可以直接说：

```text
参考这张截图设计视频风格：<图片路径>
按它的视觉语言做，但不要复制品牌和内容。参考强度 medium。
```

- `low`: 只参考配色和气质。
- `medium`: 还参考层级、卡片、间距和构图，适合大多数新手。
- `high`: 尽量贴近视觉语言，但仍不会复制 Logo、水印、人物、原文或完整品牌 UI。

提取结果写入当前视频项目的 `STYLE_REFERENCE.md`。静态截图不能证明原视频怎么运动，因此由截图推断的动效会明确标记为 `inferred`，并通过官方预览让你确认。

## GSAP 语义动效

Skill 会把字幕里的数字、列举、对比、警告、流程、因果、任务转移、确认、结果和提问映射到本地 GSAP 配方，而不是给整条视频反复套同一种角落卡片。

动效密度可选：

- `restrained`: 克制，优先证据可读性。
- `balanced`: 默认，语义节点和留白兼顾。
- `energetic`: 更丰富，但仍避开人脸、字幕和截图；15 秒展示建议至少 6 个独立语义节点，长视频按时长缓慢增加。

详细计划写入项目的 `MOTION_PLAN.json`，预览前由离线检查器验证配方、时间、字幕证据和安全区域。默认只使用项目已有 GSAP；插件缺失时自动走 core fallback，不会让整个预览失败。

在动效计划之前，Skill 还会生成 `CONTENT_LOGIC.json`：它不按句号机械切段，而是按“观众正在理解的完整论证”分组。字幕保留说了什么，逻辑组只保留观众要记住什么。输入、关系和结果按口播逐层累积，结论讲完后整组退出，不再听到一个词就弹一张卡、下一句话又全部清空。

如果只有 SRT，Skill 会明确标记为 `cue-level`，不会拿整句开始时间冒充词级时间；已有可靠词级数据时，会规范成 `edit/word-timeline.json` 用于精准关键词触发。

如果项目使用 npm，推荐安装官方包：

```bash
npm install gsap
```

如果已经下载了官方浏览器分发包，也可以只把当前项目需要的 `gsap.min.js` 和插件复制到项目自己的 runtime 目录。先检查版本和许可证头：

```bash
python3 tools/gsap_check.py <gsap-directory>
```

视频常用的可选插件是 SplitText、Flip、ScrambleText、DrawSVG、MorphSVG 和 MotionPath；其中 ScrambleText 只用于很短的系统状态，DrawSVG 不能拿来做廉价手绘箭头。GSDevTools 只用于开发。ScrollTrigger、ScrollSmoother、Observer、Draggable 等网页滚动/交互插件通常不进入固定时间轴视频，视频仍由一个暂停、可 seek 的 GSAP timeline 驱动。

本仓库不会直接打包个人下载目录里的 GSAP 文件。GSAP 文件保留自己的版权和标准许可证，MIT 只覆盖本仓库自行编写的内容。

## 可选 ShotCraft 镜头参考

ShotCraft 不是第二套剪辑流程，也不是必装渲染器。它只为少量高价值语义节点提供镜头语言参考；字幕、主音频时钟、安全区、HyperFrames 官方预览和最终导出仍由本 Skill 管理。

新项目默认使用第一种，新手也可以随时切换：

- `automatic`（推荐）：根据字幕语义自动选择少量镜头，用本地 HyperFrames + GSAP 重做，不需要安装 ShotCraft 或 Remotion；`balanced` 最多 3 个。
- `gallery`：你在 ShotCraft 里挑好卡片名，再交给 Skill 适配。
- `skip`：只使用基础 GSAP 语义配方，不加精选镜头层。

即使本机没装 ShotCraft，离线映射仍可给出 `reference-only` 建议，原生动效不会中断：

```bash
python3 tools/shotcraft_catalog.py --semantic list --density balanced --json
```

初始化后，自动模式会在原生 `MOTION_PLAN.json` 通过基础检查后运行：

```bash
python3 tools/shotcraft_default_plan.py <project-dir>/MOTION_PLAN.json --in-place
python3 tools/motion_plan_check.py <project-dir>/MOTION_PLAN.json
```

它只匹配“字幕语义 + 原生 recipe_id”都一致的节点，会避开截图、演示、人脸和字幕安全区；数量上限不是完成指标，找不到合适节点时可以一个都不加。旧项目已有设计不会被升级过程自动改写。

画廊浏览与按编号选镜都能离线完成。需要让工具从本地读取上游完整配方源码时，可以另外安装该仓库。

```bash
git clone --depth 1 https://github.com/Vincentwei1021/video-shotcraft.git \
  ~/.naive-video/providers/video-shotcraft
```

Skill 不会替你静默执行这条命令。默认把参考改写成 `gsap-adapted` 或 `hyperframes-custom`，预览和导出不依赖上游仓库。

复杂 `remotion-subclip` 只有明确同意后才使用。Skill 内置的是安装管理工具，不是打包好的 `node_modules`：

```bash
# 只检查或看计划：不会写文件、不会联网
python3 tools/remotion_runtime.py --project <project-dir> --check
python3 tools/remotion_runtime.py --project <project-dir> --plan

# 用户明确同意下载和许可证后，才执行项目内安装
python3 tools/remotion_runtime.py --project <project-dir> --install --yes
```

运行时只写入该视频项目的 `runtime/remotion/`，不会污染全局 Node 环境。Remotion 子片段必须预渲染静音、保留原生 fallback、不能改变主音频时间轴；商业使用前还要单独查看 [Remotion License](https://www.remotion.dev/license)。

适配层只包含自行编写的语义映射和上游链接，不复制 ShotCraft 代码、音频、预览或模板。ShotCraft 本身使用 Apache-2.0；本仓库自有内容继续使用 MIT。

## 视觉质量与通用组件

公开版不会内置作者个人的颜色、字体或固定卡片系统。每个项目必须在 `DESIGN.md` 里明确字体、真实字重、字幕最大行数、换行策略、文本基线、组件类型和最长标签适配，再通过离线检查：

```bash
python3 tools/design_check.py <project-dir>/DESIGN.md
```

通用组件包括：

- `structured card`：解释、步骤和对比。
- `glass notification`：短状态、提醒、确认和 CTA。
- `focus-frame`：在稳定容器内切换关键词焦点。
- `seekable-type`：由视频时间轴驱动的短文本输入效果。
- `split-reveal`：卡片标题、步骤和警告的逐词或克制逐字入场。

这些组件只规定信息角色和质量门槛，不规定某个创作者的配色。GSAP 负责运动，字体、间距、对齐、表面和层级仍由设计契约负责。

网页组件里的 `setInterval`、随机打字速度、`IntersectionObserver` 和 `ScrollTrigger` 不会直接搬进视频。Skill 会把它们改成暂停、可 seek、任意时间点都能稳定复现的 GSAP timeline。

默认拒绝未经要求的手绘感箭头、粗糙框线、细体大字、倾斜正文、错位基线和无规则的单双行字幕切换。

## 项目状态与恢复

初始化后，项目中会出现：

```text
.naive-video-state.json
EDIT_PLAN.md
DESIGN.md
CONTENT_LOGIC.json       # 口播逻辑组、语义节拍与时间精度
STYLE_REFERENCE.md   # 使用参考图时创建
MOTION_PLAN.json     # 使用语义动效时创建
VIDEO_LESSONS.md
VIDEO_RETRO.md
edit/
  rough-cut.mp4          # 需要粗剪时才有
  rough-cut-edl.json     # 可选剪切决策记录
preview/
final/
qa/
  KEYFRAME_REVIEW.md     # 静态关键帧审查记录
```

状态文件让新任务知道已经做到字幕、预览还是导出阶段。渲染中断时，Skill 会先检查进度和产物，不会无故推倒重来。

## 先核对构图，再做动态预览

第一次使用、新风格或逻辑关系复杂时，Skill 会先检查代表性构图：开场、每个主要逻辑组的峰值、信息最密集画面、截图/演示/PiP、主要转场和结尾。允许静态审查时使用关键帧；用户或个人偏好明确不抽帧时，不生成截图、不强制关键帧审查，改用 DOM 几何、时间轴检查及必要的短视频。构图检查通过不代表动效时间已经通过，动态预览仍然需要确认。

修改时推荐这样说：

```text
12.4-14.0 秒：右侧结果卡现在遮住截图正文，请缩小并移到左上安全区。
只改这一处，先给我受影响关键帧或前后各 3 秒短片段，其他已确认部分保持不变。
```

Skill 会先修改最小责任层，再局部验证，不会因为一句“整体优化”把已经确认的画面全部重做。

## 自我迭代

当你明确说“这个风格以后都这样”或“以后不要再这样”，Skill 才会把规则写进项目的 `VIDEO_LESSONS.md`。成片交付后，内部复盘工作流会把成功项、失败根因和预防检查写入 `VIDEO_RETRO.md`，但不会擅自把推测变成长期偏好。

需要跨视频复用时，确认后的脱敏规则会保存到本机私有配置：

```text
~/.naive-video/profiles/default.json
```

新项目会检测并复用它；你也可以要求某个项目忽略旧风格。

长期规则带有稳定 ID、启用状态和确认时间；规则冲突时可以显式替代或停用旧规则。新项目会把当前启用规则导入自己的 `VIDEO_LESSONS.md`，所以“记住”会真正影响下一条视频。

反馈分三层：

- 当前视频专用
- 当前用户长期风格
- 可脱敏的通用产品改进

个人路径、品牌名、截图、客户信息和素材内容不会自动回流到公开仓库。

## 隐私与发布检查

```bash
bash scripts/doctor.sh --privacy-scan .
python3 tools/validate_skill.py .
bash tests/smoke.sh
```

CI 会执行同样的无密钥检查。不要提交 `.env`、真实客户素材、转写缓存、渲染文件或本机绝对路径。

## 仓库结构

```text
naive-video-skill/
├── SKILL.md                 # 总路由与硬规则
├── references/              # 状态、质量、视觉规则、精选镜头包及内部工作流
├── templates/               # 项目初始化模板
├── migrations/              # 状态 schema 迁移
├── tools/                   # 检查、初始化和课堂工具，分割依赖按需安装
├── scripts/                 # 安装、体检入口
├── tests/                   # 干净环境冒烟测试
└── agents/openai.yaml
```

仓库中只能存在根目录这一个 `SKILL.md`。CI 会检查这个约束，避免 WorkBuddy 等递归扫描器把内部工作流误装成多个技能。

## English Summary

Naive Video Skill is a beginner-first, stateful Codex workflow for talking-head video production. It routes optional non-destructive rough cutting, captions, asset placement, semantic motion, optional ShotCraft shot references, preview, export, revision, diagnosis, explicit-feedback learning, and state migration while preserving originals, evidence readability, and privacy.

## License

仓库原创代码使用 MIT 许可。外部运行依赖按各自条款使用。运行时按需获取 [HyperFrames](https://www.npmjs.com/package/hyperframes)、[GSAP](https://gsap.com/standard-license/)、[Noto Sans SC](https://fontsource.org/fonts/noto-sans-sc)、[MediaPipe](https://ai.google.dev/edge/mediapipe/solutions/vision/image_segmenter)。不得把他人的人像、标识或私密项目当作公开样例。
