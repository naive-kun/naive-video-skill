# R14 / R15 桌面传送带

同一张纸单从工作室出发。R14 穿过抬起的闸杆进入仓库。R15 的闸杆在 1.18 秒开始放下，约 2.2 秒时纸单和滚轴一起停住。两段共享物件和机位。拖到 2.7 秒切换按钮，就能看清两种结果。

## 离线看和改

只挑镜头时，直接打开[画廊](../gallery/index.html)看独立绘制的简图。要用真三维镜头时，准备 Python 3、自有的本地 `three@0.180.0` 包及支持 WebGL 2 和导入映射的浏览器。下例在 Skill 根目录运行，替换两个路径。输出选项目里尚不存在的文件。

```bash
python3 examples/desk-3d/build.py \
  --three "/path/to/node_modules/three" \
  --out "/path/to/project/desk.html" \
  --shot R15 --width 1920 \
  --left 工作室 --right 仓库 --paper 出库单 \
  --pass-label 直接通行 --hold-label 人工复核
```

双击生成的 `desk.html`。按「播放」或拖动下方时间轴，切换 R14 / R15 会保留当前进度。单段 5 秒，画幅 16:9。宽度可选 1280、1920、3840，默认 1280。标签各 1–8 个可见字符，优先 2–4 个字。缩略图下请检查最长一行是否清晰。纸单是示意道具，不应用作实际交付证明。

生成器仅读取指定目录中可信的本地 Three.js 版本、所需的两个附加模块及 MIT 许可证，连同场景代码一起写入新页面。页面不需联网。保留许可证，勿把生成页放回公共安装包。`page.html` 是组装用模板。

## 接到视频时间轴

录制时在工作页地址末尾加 `?clean=1` 隐藏控件，等待 `window.desk` 就绪。要输出 4K，用 `--width 3840`，将浏览器视口设为 3840×2160，像素比为 1。先在各帧绘制前调用下式，再采集 `desk.canvas`。不要点击「播放」让浏览器计时。

```js
// 在工作页上下文中执行。frame 是片段内从 0 开始的帧号。
const fps = 30;
const frame = 81;
window.desk.seek(frame / fps, "R15");
```

推荐先把两段各自渲成静音素材，再作为 HyperFrames 的视频层插入。30 fps 时采集第 0–149 帧。项目如果是 60 fps，按同一时间公式采集 300 帧，或把 30 fps 素材按原时长放入。镜头切换只在画面层完成，保留口播音轨时钟。

如果已有同页面的 GSAP 时间轴，也可将以下代码接入既有的暂停时间轴 `tl`。使用属性写入触发绘制，拖动时即使跳过事件回调也能更新。由主工程按镜头区间控制画布的显隐。独立演示页不需要 GSAP。

```js
const layer = {
  get seconds() { return window.desk.time; },
  set seconds(value) { window.desk.seek(value, "R15"); }
};
const start = 12;
tl.fromTo(layer, { seconds: 0 }, {
  seconds: 5, duration: 5, ease: "none", immediateRender: false
}, start);
```

检查入场、闸杆落下、停住及退出。在片段内按 0 → 2.7 → 5 → 2.7 秒来回拖动，第二次的闸杆、纸张和机位应与第一次相同。如果 WebGL 2 不可用，保留可读的原画或画廊图形方案，勿把静态截图当作三维成片。
