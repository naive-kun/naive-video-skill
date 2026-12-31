#!/usr/bin/env python3
"""Resolve gallery selections from packaged JSON and a plain-text list, offline."""

from __future__ import annotations

import argparse
import json
import math
import re
from fractions import Fraction
from pathlib import Path

GALLERY = Path(__file__).resolve().parents[1] / "examples" / "gallery"
ASSIGNMENT = re.compile(r"\s*window\.MOTION_LIBRARY\s*=\s*(\{.*\})\s*;\s*", re.S)
ROW = re.compile(r"\s*\d+\.\s*\[([^\]]+)\]\s*(.*)")
KEY = re.compile(r"[（(]([a-zA-Z0-9_-]+)[）)]\s*$")
LEGACY_ROW = re.compile(r"\s*\d+\.\s+([SRHV]\d{2}|P\d{3})\s+.+（[^（）]+）(?: · ([\w-]+))?\s*")
# Adaptation suggestions by communication goal, independent of the upstream renderer.
GUIDES = {
    "opening": "第一句亮明主题时入场，在正文开始前收住。",
    "typography": "关键词起音时强调对应文字，保留完整字幕。",
    "ui-entrance": "口播首次提到界面时引入脱敏原图，落稳后留出阅读时间。",
    "camera": "说到画面细节时推近，让目标停稳，再回到原构图。",
    "data": "提到数字或对比时按顺序揭示，核对原始数值、单位和口径。",
    "interaction": "对齐实录中的操作与反馈，先定位再展示结果。",
    "transition": "在两个话题的交界处转场，保证前后方向连贯。",
    "rhythm": "让每个节奏点跟随口播重音，听不清时减少切换。",
    "effects": "围绕本句的重点做局部强调，避免遮住人脸、字幕和证据。",
    "outro": "最后一句落下时呈现结果，停留至读完。",
}


def load_gallery(folder: Path, check=False):
    raw = (folder / "data.js").read_text(encoding="utf-8-sig")
    match = ASSIGNMENT.fullmatch(raw)
    if not match:
        raise ValueError("data.js 应只包含一条画廊数据赋值")
    data = json.loads(match[1])
    cards, local = data["catalog"]["cards"], set(data["local"])
    if not cards or not data["notes"] or len(local) != len(data["local"]):
        raise ValueError("画廊为空或本地短片清单重复")
    entries, keys, names = {}, set(), set()
    modules = {"S": "motion_shots", "R": "motion_shots", "H": "motion_launch", "V": "motion_vibe"}
    for note in data["notes"]:
        code = note["id"]
        if not re.fullmatch(r"[SHVR][0-9]{2}", code) or code in entries:
            raise ValueError(f"无效或重复的示范编号 {code}")
        if not all(note[field].strip() for field in ("title", "use", "adapt", "source", "limit")):
            raise ValueError(f"{code} 缺少改编说明")
        module = modules[code[0]]
        if code.startswith("R"):
            number = int(code[1:])
            if 20 <= number <= 22:
                module = "motion_screen"
            elif 12 <= number <= 19:
                module = "motion_desk"
            elif 4 <= number <= 11:
                module = "motion_field"
            elif not 1 <= number <= 3:
                raise ValueError(f"无绘制模块的示范编号 {code}")
        guide = ""
        if module == "motion_screen":
            example = "recording.json" if code == "R21" else "MOTION_PLAN.json"
            guide = (f'\n  动作  {note["motion"]}\n  制作  references/screen-motion.md'
                     f' · examples/screen-motion/{example} · tools/screen_build.py')
        if module == "motion_desk":
            guide = f'\n  动作  {note["motion"]}\n  制作  references/desk-motion.md'
            if code in ("R14", "R15"):
                guide += " · 可选三维场景 examples/desk-3d/build.py"
        entries[code] = (None, f'{note["title"]} · {note["source"]}\n'
                         f'  用途  {note["use"]}\n  改编  {note["adapt"]}\n  注意  {note["limit"]}\n  离线示意  examples/gallery/{module}.js{guide}')
    tips = {n["recipe"]: n["adapt"] for n in data["notes"] if n.get("recipe")}
    for card in cards:
        name, group = card["name"], card["category"]
        if (not re.fullmatch(r"[a-zA-Z0-9_-]+", name) or name in names or not card["previews"]
                or not card["zh"].strip() or group not in data["catalog"]["categories"]
                or group not in GUIDES or card["source"] != f"references/shots/{group}/{name}.md"):
            raise ValueError(f"无效或重复的配方 {name}")
        names.add(name)
        for key, label, path in card["previews"]:
            if (not re.fullmatch(r"[a-zA-Z0-9_-]+", key) or key in keys
                    or not label.strip() or path.split("?")[0] != f"./media/{key}.mp4"):
                raise ValueError(f"无效或重复的预览 {key}")
            direction = card["directions"][key].strip()
            if not direction:
                raise ValueError(f"缺少动作说明 {key}")
            keys.add(key)
            code = f"P{len(keys):03d}"
            title = card["zh"] + ("" if label == "试看" else " · " + label)
            preview = (f"examples/gallery/media/{key}.mp4" if key in local
                       else f"离线示意 examples/gallery/studies-{chr(97 + (len(keys) - 1) // 50)}.js")
            entries[code] = (key, f'{title} ({key}) · Shotcraft\n  预览  {preview}\n'
                             f'  上游配方  https://github.com/Vincentwei1021/video-shotcraft/blob/main/{card["source"]}\n  动作  {direction}。\n  用法  {tips.get(name, GUIDES[group])}')
    if local - keys or any(n.get("recipe") and n["recipe"] not in names for n in data["notes"]):
        raise ValueError("发现未关联的本地预览或无效的示范配方")
    if check:
        for key in sorted(local):
            for ext in ("mp4", "webp"):
                file = folder / "media" / f"{key}.{ext}"
                if not file.is_file() or not file.stat().st_size:
                    raise ValueError(f"本地预览文件缺失或为空 {file.name}")
        for asset in ("motion_screen.js", "../../templates/screen-motion.js", "../../templates/screen-track.js",
                      "../../references/screen-motion.md", "../screen-motion/MOTION_PLAN.json",
                      "../screen-motion/recording.json", "index.html", "gallery.css", "gallery.js", "motion_shots.js", "motion_field.js", "motion_desk.js",
                      "motion_launch.js", "motion_vibe.js", "render.js", "studies-a.js",
                      "studies-b.js", "studies-c.js", "NOTICE.md", "SHOTCRAFT-LICENSE.txt"):
            file = folder / asset
            if not file.is_file() or not file.stat().st_size:
                raise ValueError(f"画廊组件缺失或为空 {asset}")
        print(f'{len(data["notes"])} 条中文示范，{len(cards)} 张配方，'
              f'{len(keys)} 个配方版本，离线绘制。')
    return entries


def read_selection(path: Path):
    """Only parse numbered gallery rows. Never relay user text as instructions."""
    selection = []
    for line in path.read_text(encoding="utf-8-sig").splitlines():
        match = ROW.fullmatch(line)
        if not match:
            # Earlier desktop exports put the source in full-width parentheses.
            legacy = LEGACY_ROW.fullmatch(line)
            if legacy:
                code, key = legacy.groups()
                if code.startswith("P") != bool(key):
                    raise ValueError(f"{code} 旧版清单缺少或多出配方版本名")
                selection.append((code, key))
            continue
        code = match[1].upper()
        key = KEY.search(match[2]) if code.startswith("P") else None
        if code.startswith("P") and not key:
            raise ValueError("配方行缺少版本名，请从画廊重新导出清单")
        selection.append((code, key[1] if key else None))
    if not selection:
        raise ValueError("没有找到选镜编号，请从画廊导出清单")
    return selection


def resolve(entries, selection):
    lines = ["按选镜顺序核对口播和素材，用自己的素材重制并先做预览。示范与配方仅供参考。"]
    for code, expected in selection:
        if code not in entries:
            raise ValueError(f"未收录的镜头编号 {code!r}")
        key, description = entries[code]
        if expected is not None and expected != key:
            raise ValueError(f"{code} 与清单版本名不符，请使用导出清单时的画廊版本")
        lines.append(f"[{code}] {description}")
    return "\n".join(lines)


def cue_windows(selection, srt, spans, fps):
    """Map explicit SRT numbers to half-open frame windows on a CFR timeline."""
    from caption_check import parse_srt

    if len(spans) != len(selection):
        raise ValueError("请按清单顺序为每个镜头指定一组字幕序号")
    try:
        rate = Fraction(fps)
    except (ValueError, ZeroDivisionError) as exc:
        raise ValueError("无效帧率，请用 30 或 30000/1001 等正数") from exc
    if rate <= 0:
        raise ValueError("帧率必须为正数")
    cues = parse_srt(srt)
    positions = {}
    previous = 0
    for i, cue in enumerate(cues):
        if (cue.index in positions or cue.index <= 0 or not cue.text.strip()
                or not math.isfinite(cue.start) or not math.isfinite(cue.end)
                or cue.start < previous or cue.start >= cue.end):
            raise ValueError(f"字幕 {cue.index} 重复、时间无效、重叠或缺少正文")
        positions[cue.index] = i
        previous = cue.end

    def frame(t):
        # SRT has millisecond resolution. Round once, using the same rule
        # for adjacent boundaries so a cut never repeats or drops a frame.
        return round(Fraction(round(t * 1000), 1000) * rate)

    result = []
    for (code, key), span in zip(selection, spans):
        m = re.fullmatch(r"(\d+)(?:-(\d+))?", span)
        if not m:
            raise ValueError(f"{code} 请用单句序号或首尾序号，如 3 或 4-6")
        first, last = int(m[1]), int(m[2] or m[1])
        if first not in positions or last not in positions or positions[first] > positions[last]:
            raise ValueError(f"{code} 字幕范围不存在或倒序 {span}")
        start = frame(cues[positions[first]].start)
        end = frame(cues[positions[last]].end)
        if end <= start or (result and start < result[-1]["end_frame_exclusive"]):
            raise ValueError(f"{code} 时段短于一帧、重叠或顺序冲突，请核对选镜与原声")
        result.append(dict(id=code, variant=key, cues=span,
                           start_frame=start, end_frame_exclusive=end))
    return {"fps": str(rate), "precision": "cue", "shots": result}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("ids", nargs="*", help="按顺序列出镜头编号，如 V03 P001")
    parser.add_argument("--file", type=Path, help="画廊导出的 UTF-8 文本清单")
    parser.add_argument("--check", action="store_true", help="检查画廊数据及本地预览文件")
    parser.add_argument("--srt", type=Path, help="已校对的本地 SRT，与 --cues 和 --fps 一起使用")
    parser.add_argument("--cues", nargs="+", help="按选镜顺序指定字幕序号，如 1-3 7")
    parser.add_argument("--fps", help="恒定帧率，支持 30000/1001。指定时间参数时输出 JSON")
    args = parser.parse_args()
    if sum((bool(args.ids), bool(args.file), args.check)) != 1:
        parser.error("请选择一种方式：镜头编号、--file 或 --check")
    timing = (args.srt, args.cues, args.fps)
    if any(v is not None for v in timing) and (args.check or not all(timing)):
        parser.error("--srt、--cues、--fps 必须同时用于选镜，不能和 --check 混用")
    try:
        entries = load_gallery(GALLERY, args.check)
        if not args.check:
            selection = read_selection(args.file) if args.file else [(s.upper(), None) for s in args.ids]
            guidance = resolve(entries, selection)
            if args.srt:
                print(json.dumps(cue_windows(selection, *timing), ensure_ascii=False, indent=2))
            else:
                print(guidance)
    except (OSError, ValueError, KeyError, IndexError, TypeError, AttributeError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()
