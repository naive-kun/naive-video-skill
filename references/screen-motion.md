# 鼠标动效、智能运镜与相对时间轴

让观众知道点哪里、什么变了，再离开。在普通分镜和预览中直接用这套工具。只讲观点、不需要看操作时留给人物。已锁底片、已确认镜头和原声保持原样。

先在[动效画廊](../examples/gallery/index.html#q=屏幕操作)搜索“屏幕操作”或输入 R20、R21、R22。依次查看鼠标、取景、相对时间。选中的编号由[选镜清单工具](gallery.md)读回。

## 先判断素材

1. 查看实际录屏或源工程、字幕和本片 EDIT_PLAN。找到按钮、点击前指针位置、按下、实际反馈首次出现、读完的位置。由助手取帧标注。能从 UI 工程读取坐标就直接用。坐标不确定先保留全景。工具根据这些数据自动取景，不在视频里自动识别按钮。
2. **已有录屏**或已经包含指针的桌面动画使用 `recording`。每个动作写相对于该段起点的真实帧。保留原等待，时间轴不模拟点击、输入或成功反馈，不再画鼠标。只有截图时保留静态证据。若画面已合在有真人或字幕的底片内，不能一起推近。
3. **可编辑示意**使用 `illustration`。按文字长度、移动、按下、面板出现和阅读停顿计算各事件。示意须可辨别，不把演示当操作证据。直接用原声和字幕给定的起止时间。溢出时减少演示文案、改用输入完成态或取消推近，不能移走下一句。
4. 在 EDIT_PLAN 写明素材、时间、入口和反馈保护范围、声音和退路。在已有 MOTION_PLAN 对应节点增加 `screen_motion`。录屏另在 `evidence_intervals` 登记实际区间，保留原有保护区和语义依据。按原分镜使用 `timeline-lock` 或合适的原生配方，不另加外部提供方或装饰卡。显式屏幕节点跳过自动 ShotCraft 补选。没有这个字段的旧项目无需迁移。

## 时间和位置写一次

[可编辑双段示范](../examples/screen-motion/MOTION_PLAN.json) · [真实录屏的标注格式](../examples/screen-motion/recording.json)

- 节点 `start/end` 属于整片，以秒计。局部 `fps` 沿用素材或动画设计帧率，如 30 或 30000/1001 的数值。起点是局部 F0。按最近整帧计算可用长度，区间左闭右开，同时间只能有一个主屏幕镜头。多层画面先确定主操作区。
- `width/height` 是同一套源坐标尺寸。点用 `[x,y]`，矩形用 `[x,y,width,height]`。设计坐标与最终画面可等比缩放，避免把播放器窗口里的黑边算进素材坐标。
- `events` 每条有唯一 `id` 和 `kind`。时间用 `at` 或 `ref` 二选一。后者引用同节点事件，`edge` 取 start、peak 或 end，默认 end。`offset` 为正负整帧。peak 是区间中点向下取整，近似对称移动的速度峰值。真实录屏用观察到的帧校正，不能把近似值当测量值。
- `type` 以文字 Unicode 码点数乘 `step` 计时（默认每字 3 帧）。`move` 指定 `from/to/dur`，`arc` 是中段垂直于路径方向的偏移像素，0 为直线。保持上一移动的终点与下一移动的起点一致。
- `click` 指定 `point/target/result`，分别为鼠标热点、目标和需要保留的反馈范围。`approach` 引用到达该点的移动，`feedback` 引用实际反馈事件。`zoom` 是放大上限，范围 1–4。无回执时把 `result` 限定为原目标区，省略反馈引用，不追加成功标记。
- `feedback` 的 `dur` 覆盖展开与阅读，`hold` 可用于其他停顿，`mark` 是时刻标记。运镜只从点击的 `feedback` 引用得知要停多久。连续点击太近会合用较宽的机位。入口和结果都放不下时自动回全景。
- 示例从输入结束前 4 帧移向加号，从移动中点开始推近，约 0.16 秒到位。按下时箭头绕尖端回弹，按钮可读取 `s.cursor.press`。读完后约 0.25 秒拉回。具体时长服从画面与口播。

## 接入同一条 GSAP 主时间轴

以下从实际 Skill 根目录执行，把示例路径替换成本片已有目录。每个新版本使用新文件名。脚本只写指定产物，不修改项目状态、音轨或原视频。代码只要求 Python 3 标准库和本片已有的 GSAP。

```sh
python3 -B tools/motion_plan_check.py /path/to/MOTION_PLAN.json
python3 -B tools/screen_motion.py /path/to/MOTION_PLAN.json --out /path/to/qa/frames-v1.json
python3 -B tools/screen_build.py /path/to/MOTION_PLAN.json --out /path/to/preview/screen-v1.js
python3 -B tools/screen_build.py /path/to/MOTION_PLAN.json --verify /path/to/preview/screen-v1.js
```

QA 帧表是可选快照，修改只回到原计划。预览里在本地 GSAP 后加载 `<script src="screen-v1.js"></script>`。使用已有的暂停时间轴 `tl` 和已有 clip，clip 按节点的 start/end 显隐。一个节点绑定一次。不要另起播放时钟。

**录屏。** 用同宽高比的外层裁窗加无其他变换的等大内层 `#screen-plane`。内层只放本段的原视频，设置外层 overflow hidden，人物窗、主字幕和其他安全区独立。HyperFrames 继续驱动视频播放。不要在 JS 里 seek 视频。

```js
const shot = ScreenTracks.create("show-menu");
const plane = document.getElementById("screen-plane");
shot.bind(tl, f => shot.place(plane, f));
```

**动画示意。** 将绘制函数传给 `paint`。它在源坐标中绘制内容，恢复变换后再绘制等大的指针。预先把 Canvas 上下文按目标像素尺寸等比缩放。例如 1080 × 648 的设计画布可用 2160 × 1296 的像素画布加 `ctx.scale(2,2)`。每次按给定帧完整重画。可用 `s.text("title")`、`s.progress("menu")` 和 `s.event("press").f0` 读取文字、进度和触发帧。

```js
const shot = ScreenTracks.create("short", {cursorSize: 48, color: "#132838"});
shot.bind(tl, f => shot.paint(ctx, f, (c, s) => {
  drawDesktop(c, s.text("title"), s.cursor.press);
  if (s.frame >= s.event("menu").f0) drawMenu(c, s.progress("menu"));
}));
```

完整画法见[示范源码](../examples/screen-motion/scene.js)。`camera:false` 保留原景，`cursor:false` 禁画指针，`margin` 控制源画布留边。录屏模式始终禁画指针和按压圈。光标已烘在视频里时会与画面一起放大。平移缩放无法修复本来就被挡的字，优先用无遮挡的相邻帧。

## 复现示范与验收

```sh
python3 -B tools/screen_build.py --demo /path/to/new-demo --gsap /path/to/gsap.min.js
```

输出一个可供 HyperFrames 打开的 4K 工程。已准备课堂运行时可省略 `--gsap`。两个 6 秒节点各 180 帧，左侧是直线移动与固定全景的对照，右侧是新模块。第二段只多 6 个字，每字 5 帧，点击从局部 F77 顺延到 F107。自定义镜头用 `--out` 接到自己的工程里。

交付前用 `--verify` 对照实际引用文件。变更过计划、模板或运行时代码时，重新编译并复看。逐帧检查移动峰值、按下、首次反馈、读完、下一句。再倒拖复核同一时刻、同一位置。需要完整反馈时检查目标和结果矩形是否完整，指针避开关键字。最后按原有预览、验收和导出规则执行。
