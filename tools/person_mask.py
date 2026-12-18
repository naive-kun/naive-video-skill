#!/usr/bin/env python3
"""Render alpha-only sprite sheets for the requested talking-head intervals."""
from __future__ import annotations

import json
import math
import subprocess
import sys
from pathlib import Path

from student import MODEL, check_model

COLS, ROWS = 6, 4
COUNT = COLS * ROWS


def generate(video, output, spec):
    import cv2
    import mediapipe as mp
    import numpy as np

    if not check_model():
        raise ValueError("分割模型未安装或校验不通过。")
    w, h = (384, 216) if spec["wide"] else (216, 384)
    fps = spec["fps"]
    rate = spec["rate"]
    options = mp.tasks.vision.ImageSegmenterOptions(
        base_options=mp.tasks.BaseOptions(model_asset_buffer=MODEL.read_bytes()),
        running_mode=mp.tasks.vision.RunningMode.IMAGE,
        output_confidence_masks=True,
    )
    # Positive = a foreground cutout. Negative = display type only in the background.
    # Each interval starts at its own source frame, independent of the previous seek.
    measured = []
    with mp.tasks.vision.ImageSegmenter.create_from_options(options) as segmenter:
        for event in spec["events"]:
            if event["type"] not in ("behind", "aside", "compare"):
                continue
            first = math.floor(event["start"] * rate)
            stop = min(math.ceil(event["end"] * rate), spec["frames"])
            prefix = f"mask-{first}"
            cmd = ["ffmpeg", "-nostdin", "-v", "error", "-ss", f"{first/rate:.9f}", "-i", str(video), "-an",
                   "-frames:v", str(stop-first), "-vf", f"fps={fps},scale={w}:{h}",
                   "-pix_fmt", "rgb24", "-f", "rawvideo", "-"]
            positive = event["type"] == "aside"
            atlas = np.zeros((h * ROWS, w * COLS, 4), dtype=np.uint8)
            with subprocess.Popen(cmd, stdout=subprocess.PIPE) as pipe:
                try:
                    for i in range(stop - first):
                        buf = pipe.stdout.read(w * h * 3)
                        if len(buf) != w * h * 3:
                            raise ValueError(f"画面在第 {first + i} 帧提前结束，请核对时间轴。")
                        frame = np.frombuffer(buf, dtype=np.uint8).reshape(h, w, 3)
                        masks = segmenter.segment(mp.Image(image_format=mp.ImageFormat.SRGB, data=frame)).confidence_masks
                        if not masks or len(masks) != 1:
                            raise ValueError("需要单通道人像置信度。")
                        probability = masks[0].numpy_view().reshape(h, w)
                        alpha = np.clip((probability - .08) * (255 / .84), 0, 255).astype(np.uint8)
                        coverage = float((alpha >= 128).mean())
                        if coverage < .008 or coverage > .98:
                            raise ValueError(f"第 {first+i} 帧没有可靠人物轮廓，请缩短区间或改用普通布局。")
                        measured.append(coverage)
                        idx = i % COUNT
                        if not idx:
                            atlas.fill(0)
                        x, y = idx % COLS * w, idx // COLS * h
                        atlas[y:y+h, x:x+w, 3] = alpha if positive else 255 - alpha
                        if idx == COUNT - 1 or i == stop-first-1:
                            ok, png = cv2.imencode(".png", atlas)
                            if not ok:
                                raise ValueError("蒙版图集生成失败。")
                            (output / f"{prefix}-{i // COUNT}.png").write_bytes(png.tobytes())
                finally:
                    pipe.stdout.close()
                if pipe.wait():
                    raise ValueError("FFmpeg 读取蒙版区间失败。")
    if not measured:
        raise ValueError("计划中没有 behind、aside 或 compare 镜头，未执行人物分割。")
    print(f"本地人物分割完成：{len(measured)} 帧，面积占比 {min(measured):.1%}–{max(measured):.1%}。请检查发丝与手势。")


if __name__ == "__main__":
    video, output, spec = map(Path, sys.argv[1:])
    generate(video, output, json.loads(spec.read_text(encoding="utf-8")))
