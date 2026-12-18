#!/usr/bin/env python3
"""Build a portable, local classroom composition. Never publish or overwrite media."""
from __future__ import annotations

import argparse
import json
import math
import re
import shutil
import subprocess
import sys
import tempfile
from fractions import Fraction
from pathlib import Path

from caption_check import parse_srt
from student import ENGINE, FONT, GSAP, MASK_PY, ROOT, browser_environment, doctor

KINDS = {"rain", "behind", "punch", "aside", "count", "evidence", "compare", "chapter"}
DEMO = ROOT / "examples/classroom.json"
DEMO_TEXT = ["先让想法落地", "把自己放回画面", "下一句，靠近一点", "给结果留出位置", "接下来，换你试试"]


def check_text(value, limit):
    if not isinstance(value, str) or not value.strip() or len(value) > limit or not value.isprintable():
        raise ValueError(f"需要 1–{limit} 个可打印字符：{value!r}")
    return value


def load_plan(path, duration, limit, folder):
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict) or not isinstance(data.get("events"), list):
        raise ValueError("镜头计划需包含 events 数组。")
    accent = data.get("accent", "#62E2C0")
    if not isinstance(accent, str) or not re.fullmatch(r"#[0-9a-fA-F]{6}", accent):
        raise ValueError("accent 请写成 #RRGGBB。")
    events, last = [], 0
    for index, row in enumerate(data["events"]):
        if not isinstance(row, dict) or not isinstance(row.get("type"), str) or row["type"] not in KINDS:
            raise ValueError(f"第 {index+1} 个镜头类型无效。")
        kind = row["type"]
        a, b = row.get("start"), row.get("end")
        if (not all(type(x) in (int, float) and math.isfinite(x) for x in (a, b))
                or a < last or b - a < .6 or b > duration + .05):
            raise ValueError(f"第 {index+1} 个镜头时间冲突或越界，每个镜头至少 0.6 秒。")
        last = b
        item = {"type": kind, "start": a, "end": min(b, limit)}
        if kind in ("rain", "behind", "compare", "aside"):
            values = row.get("items", [])
            low, high, size = {"rain":(2,12,5), "aside":(1,3,13), "behind":(2,2,2),
                               "compare":(2,2,4)}[kind]
            if not isinstance(values, list) or not low <= len(values) <= high:
                raise ValueError(f"{kind} 需要 {low}–{high} 个短词。")
            item["items"] = [check_text(v, size) for v in values]
        if kind in ("chapter", "aside", "count", "evidence"):
            item["title"] = check_text(row.get("title"), 12)
        if kind == "count":
            value = row.get("value")
            if type(value) is not int or not 0 <= value <= 9999:
                raise ValueError("count 需要 0–9999 的整数。")
            item.update(value=value, unit=check_text(row.get("unit", "%"), 3))
        if kind == "punch":
            z = row.get("zoom", 1.065)
            if type(z) not in (int, float) or not 1 < z <= 1.18:
                raise ValueError("推镜倍率应大于 1 且不超过 1.18。")
            item["zoom"] = z
        if kind in ("chapter", "count"):
            item["side"] = row.get("side", "left")
            if item["side"] not in ("left", "right"):
                raise ValueError("卡片位置需选 left 或 right。")
        if a >= limit or item["end"] - a < .35:
            continue
        if kind in ("rain", "evidence"):
            images = row.get("images", [])
            if not isinstance(images, list) or (kind == "evidence" and len(images) != 1) or (kind=="rain" and images and len(images)!=len(item["items"])):
                raise ValueError("截图需要一张图。图标数量需与 items 相同，也可只用文字。")
            item["images"] = []
            for j, name in enumerate(images):
                if not isinstance(name, str) or Path(name).is_absolute():
                    raise ValueError("请用相对路径列出图片。")
                src = (path.parent / name).resolve()
                if (path.parent.resolve() not in src.parents or not src.is_file() or
                        src.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}):
                    raise ValueError("只接收方案目录内已授权、已脱敏的本地图片。")
                dest = f"art-{index}-{j}{src.suffix.lower()}"
                shutil.copyfile(src, folder / dest)
                item["images"].append(dest)
        events.append(item)
    return {"accent": accent, "events": events}


def captions(path, duration, limit, wide):
    result, last = [], 0
    for cue in parse_srt(path):
        if not (last <= cue.start < cue.end <= duration + .11):
            raise ValueError(f"字幕第 {cue.index} 行重叠或超时，请先对齐。")
        last = cue.end
        if cue.start < limit:
            text = check_text(" ".join(cue.text.split()), 42 if wide else 27)
            result.append([cue.start, min(limit, cue.end), text])
    if not result:
        raise ValueError("试片范围内没有字幕，请先给成片音轨配字幕。")
    return result


def probe(video):
    raw = subprocess.check_output(["ffprobe", "-v", "error", "-show_streams", "-show_format",
                                   "-of", "json", str(video)])
    data = json.loads(raw)
    stream = next((s for s in data["streams"] if s["codec_type"] == "video" and
                   not s.get("disposition", {}).get("attached_pic")), None)
    if not stream:
        raise ValueError("找不到视频轨。")
    if any(x.get("rotation", 0) % 180 for x in stream.get("side_data_list", [])):
        raise ValueError("素材带旋转元数据，请先用已有流程规范画幅或使用自定义包装。")
    return stream, any(s["codec_type"] == "audio" for s in data["streams"])


def stage_files(folder, spec, source):
    shutil.copyfile(GSAP, folder / "gsap.min.js")
    fonts = folder / "font"
    fonts.mkdir()
    for name in ("index.css", "LICENSE"):
        shutil.copyfile(FONT / name, fonts / name)
    shutil.copytree(FONT / "files", fonts / "files")
    media = ""
    if source:
        media = ('<video id="footage" class="clip" muted playsinline src="' + source.name +
                 '" data-start="0" data-track-index="0" data-duration="DURATION" data-has-audio="false" data-volume="0"></video>')
        if spec["sound"]:
            media += ('<audio id="voice" src="' + source.name +
                      '" data-start="0" data-track-index="1" data-duration="DURATION" data-volume="1"></audio>')
    page = (ROOT / "templates/classroom.html").read_text(encoding="utf-8")
    values = {"WIDTH":spec["width"], "HEIGHT":spec["height"],
              "DURATION":spec["duration"], "FPS":spec["fps"]}
    css = (FONT / "index.css").read_text(encoding="utf-8").replace("./files/", "font/files/")
    page = page.replace("{{FONTS}}", css)
    masks = []
    for sheet in sorted(folder.glob("mask-*.png")):
        key = sheet.stem.replace("mask-", "sheet-")
        masks.append(f'<link rel="preload" as="image" crossorigin="anonymous" href="{sheet.name}">')
        masks.append(f'<style>[data-sheet="{key}"]{{--sprite:url("{sheet.name}")}}</style>')
    page = page.replace("{{MASKS}}", "\n".join(masks))
    page = page.replace("{{MEDIA}}", media.replace("DURATION", str(spec["duration"])))
    for key in ("WIDTH", "HEIGHT", "DURATION", "FPS"):
        page = page.replace("{{" + key + "}}", str(values[key]))
    payload = json.dumps(spec, ensure_ascii=True, allow_nan=False).replace("<", r"\u003c")
    page = page.replace("{{CONFIG}}", payload)
    (folder / "index.html").write_text(page, encoding="utf-8")


def run_engine(folder, spec, render):
    command = [shutil.which("node"), str(ENGINE)]
    def invoke(args, log):
        with (folder / log).open("wb") as output:
            result = subprocess.run(command + args, cwd=folder, env=browser_environment(),
                                    stdout=output, stderr=subprocess.STDOUT)
        if result.returncode:
            raise ValueError(f"检查或渲染失败，保留现场，请看 {folder / log}")
    print("正在检查画面…", flush=True)
    invoke(["check", ".", "--samples", "15"], "check.log")
    if not render:
        print("可编辑工程已检查。尚未导出成片：", folder)
        return
    path = folder / "preview.mp4"
    print("正在本地渲染，进度见", folder / "render.log", flush=True)
    invoke(["render", ".", "--workers", "1", "--fps", spec["fps"], "--output", str(path)], "render.log")
    stream, sound = probe(path)
    if (int(stream["width"]) != spec["width"] or int(stream["height"]) != spec["height"]
            or abs(float(stream["duration"])-spec["duration"]) > .07
            or abs(int(stream["nb_frames"])-spec["frames"])>1 or spec["sound"] != sound):
        raise ValueError("预览的画幅、时长、帧数或音轨不符。")
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i", str(path),
                    "-map", "0:v", "-map", "0:a?", "-f", "null", "-"], check=True)
    print("已生成并完整解码：", path)
    if spec["demo"]:
        print("示范只验证合成、字幕和渲染；未测试真人抠像。")


def build(args):
    demo = args.command == "demo"
    person = not demo and args.person
    if doctor(person):
        raise ValueError("请先修复以上项目，再试一次。")
    if demo:
        output = args.output.expanduser().resolve()
        plan = DEMO
        width, height, rate, duration, sound = 1280, 720, Fraction(30), 10., False
        video = None
        native = False
    else:
        project = args.project.expanduser().resolve()
        state = json.loads((project / ".naive-video-state.json").read_text(encoding="utf-8"))
        video = (project / (state.get("working_video") or state["main_video"])).resolve()
        stream, sound = probe(video)
        width, height = stream["width"], stream["height"]
        if (width*9 != height*16 and height*9 != width*16):
            raise ValueError("课堂模板支持 16:9 和 9:16。其他画幅请走自定义设计。")
        rate = Fraction(stream["avg_frame_rate"])
        if rate != Fraction(stream["r_frame_rate"]) or not 1 <= rate <= 120:
            raise ValueError("请先核对可变帧率素材的时钟，改走自定义设计。")
        duration = float(stream["duration"])
        native = args.command == "build-export"
        if state.get("stage") == "final_ready":
            raise ValueError("已交付项目先走修改流程，保留现有成片和验收记录。")
        if native and state.get("approval", {}).get("status") not in ("approved", "skipped_by_user"):
            raise ValueError("导出工程前请先确认预览。")
        if not native:
            width, height = ((1280,720) if width>height else (720,1280))
        plan = args.plan.expanduser().resolve()
        output = project / ("export" if native else "preview")
        output.mkdir(exist_ok=True)
        output = Path(tempfile.mkdtemp(prefix="classroom-", dir=output))
    if demo:
        output.mkdir(parents=True, exist_ok=False)
    limit = duration if demo or native or args.full else min(duration, 20.)
    frames = round(limit*rate)
    spec = load_plan(plan, duration, limit, output)
    spec.update(wide=width>height, width=width, height=height, fps=f"{rate.numerator}/{rate.denominator}",
                rate=float(rate), frames=frames, duration=frames/float(rate), demo=demo, sound=sound, person=person)
    source = None
    if demo:
        spec["captions"] = [[e["start"],e["end"],x] for e,x in zip(spec["events"],DEMO_TEXT)]
    else:
        spec["captions"] = captions(args.srt.expanduser(), duration, limit, width>height)
        if native:
            source = output / ("source" + video.suffix.lower())
            if video.suffix.lower() not in (".mp4", ".mov", ".webm"):
                raise ValueError("正片需检查原片的浏览器兼容性。请使用原片合成路径。")
            shutil.copyfile(video, source)
        else:
            source = output / "source.mp4"
            subprocess.run(["ffmpeg","-v","error","-nostdin","-n","-i",str(video),"-t",str(limit),
                            "-map",f"0:{stream['index']}","-map","0:a:0?","-vf",f"scale={width}:{height},fps={spec['fps']}",
                            "-c:v","libx264","-g", str(round(float(rate))),"-preset","veryfast","-crf","16","-pix_fmt","yuv420p",
                            "-c:a","aac","-movflags","+faststart",str(source)],check=True)
    if person and not any(e['type'] in ('behind', 'compare', 'aside') for e in spec["events"]):
        spec["person"] = person = False
        print("当前预览区间没有需要分割的镜头，未运行真人分割。")
    if person:
        config = output / "mask-plan.json"
        config.write_text(json.dumps(spec), encoding="utf-8")
        subprocess.run([str(MASK_PY), str(ROOT / "tools/person_mask.py"), str(source),
                        str(output), str(config)], check=True)
    stage_files(output, spec, source)
    run_engine(output, spec, not native)
    if not demo:
        role = "classroom_export_build" if native else "classroom_full" if args.full else "classroom_sample"
        subprocess.run([sys.executable, str(ROOT / "tools/state.py"), "--project", str(project),
                        "output", role, str(output / "index.html")],check=True)
        if not native and not person:
            print("基础版：未做人物分割，使用左右分区和矩形画面。")
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("demo").add_argument("--output",type=Path,required=True)
    for cmd in ("preview", "build-export"):
        p = sub.add_parser(cmd)
        for name in ("project","srt","plan"):
            p.add_argument("--"+name, type=Path, required=True)
        p.add_argument("--person", action="store_true")
        if cmd == "preview":
            p.add_argument("--full", action="store_true")
    build(parser.parse_args())


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, KeyError, ZeroDivisionError, subprocess.SubprocessError) as e:
        sys.exit(f"未完成：{e}")
