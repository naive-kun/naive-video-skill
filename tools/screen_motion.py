#!/usr/bin/env python3
"""Compile optional MOTION_PLAN screen actions to frame ranges. No media is changed."""

from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path


EDGES = {"start": "f0", "peak": "peak", "end": "f1"}
KINDS = ("move", "type", "click", "feedback", "hold", "mark")


def _number(value, name):
    if type(value) not in (int, float) or not math.isfinite(value):
        raise ValueError(f"{name} must be a finite number")
    return value


def _integer(value, name, minimum=None):
    if type(value) is not int or (minimum is not None and value < minimum):
        bound = "" if minimum is None else f" >= {minimum}"
        raise ValueError(f"{name} must be an integer{bound}")
    return value


def _id(value, name):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{name} must be a non-empty string")
    return value


def _geometry(event, width, height):
    def coords(field, size=2):
        vec = event.get(field)
        if not isinstance(vec, list) or len(vec) != size:
            raise ValueError(f"{field} needs {size} coordinates")
        for n in vec:
            _number(n, field)
        x, y = vec[:2]
        if not (0 <= x <= width and 0 <= y <= height):
            raise ValueError(f"{field} is outside the source")
        if size == 4 and not (0 < vec[2] <= width - x and 0 < vec[3] <= height - y):
            raise ValueError(f"{field} must be a positive rectangle inside the source")
        return vec

    if event["kind"] == "move":
        coords("from")
        coords("to")
        _number(event.get("arc", 0), "arc")
    elif event["kind"] == "click":
        px, py = coords("point")
        x, y, w, h = coords("target", 4)
        coords("result", 4)
        if not (x <= px <= x + w and y <= py <= y + h):
            raise ValueError("click point must be inside target")
        if not 1 <= _number(event.get("zoom", 1), "zoom") <= 4:
            raise ValueError("zoom must be between 1 and 4")


def _duration(event):
    if event["kind"] == "type":
        text = event.get("text")
        if not isinstance(text, str) or not text:
            raise ValueError("type needs non-empty text")
        step = _integer(event.setdefault("step", 3), "step", 1)
        return len(text) * step
    if event["kind"] in ("click", "mark"):
        return _integer(event.get("dur", 0), "dur", 0)
    return _integer(event.get("dur"), "dur", 1)


def _time(events, frames, recording):
    # Resolve dependency chains iteratively. A feedback link on a click is a
    # camera hint, not a dependency: the feedback may itself start at the click.
    for key in events:
        chain = {}
        while key not in chain and "f0" not in events[key]:
            event = events[key]
            chain[key] = event
            if "at" in event:
                if any(k in event for k in ("ref", "edge", "offset")):
                    raise ValueError(f"{key}: use at or ref with optional edge/offset, not both")
                break
            if recording:
                raise ValueError(f"{key}: recording events require absolute at frames")
            ref = _id(event.get("ref"), f"{key}.ref")
            if ref not in events:
                raise ValueError(f"{key}: unknown ref {ref!r}")
            if ref in chain:
                raise ValueError(f"cycle in screen events: {' -> '.join([*chain, ref])}")
            key = ref
        for name, event in reversed(chain.items()):
            if "at" in event:
                f0 = _integer(event["at"], f"{name}.at", 0)
            else:
                edge = event.get("edge", "end")
                if not isinstance(edge, str) or edge not in EDGES:
                    raise ValueError(f"{name}.edge must be start, end or peak")
                offset = _integer(event.get("offset", 0), f"{name}.offset")
                f0 = events[event["ref"]][EDGES[edge]] + offset
            f1 = f0 + event["dur"]
            if f0 < 0 or f0 >= frames or f1 > frames:
                raise ValueError(f"{name} [{f0},{f1}) outside fixed node [0,{frames})")
            event.update(f0=f0, f1=f1, peak=f0 + event["dur"] // 2)


def _click_links(events):
    for name, event in events.items():
        if event["kind"] != "click":
            continue
        for field, kind in (("approach", "move"), ("feedback", "feedback")):
            if field not in event:
                continue
            key = _id(event[field], f"{name}.{field}")
            link = events.get(key)
            if not link or link["kind"] != kind:
                raise ValueError(f"{name}.{field} must reference a {kind} event")
            if field == "approach":
                if link["to"] != event["point"] or link["f1"] > event["f0"]:
                    raise ValueError(f"{name}.approach must arrive at the click point by the click frame")
            elif link["f0"] < event["f0"]:
                raise ValueError(f"{name}.feedback cannot precede the click")


def _track(node, duration):
    screen = node["screen_motion"]
    if not isinstance(screen, dict):
        raise ValueError("screen_motion must be an object")
    start = _number(node.get("start"), "start")
    end = _number(node.get("end"), "end")
    if not 0 <= start < end or (duration is not None and end > duration + 1e-9):
        raise ValueError("invalid node interval or exceeds timeline_duration")
    width = _integer(screen.get("width"), "width", 1)
    height = _integer(screen.get("height"), "height", 1)
    fps = _number(screen.get("fps"), "fps")
    if fps <= 0:
        raise ValueError("fps must be positive")
    frames = math.floor(_number((end - start) * fps, "frame span") + 0.5 + 1e-9)
    if frames < 1:
        raise ValueError("node has no available frames")
    mode = screen.get("mode")
    if mode not in ("illustration", "recording"):
        raise ValueError("mode must be illustration or recording")
    raw = screen.get("events")
    if not isinstance(raw, list) or not raw:
        raise ValueError("events must be a non-empty array")
    events = {}
    for index, spec in enumerate(raw):
        if not isinstance(spec, dict):
            raise ValueError(f"events[{index}] must be an object")
        key = _id(spec.get("id"), f"events[{index}].id")
        if key in events:
            raise ValueError(f"duplicate event id {key!r}")
        if spec.get("kind") not in KINDS:
            raise ValueError(f"{key}: unrecognized event kind")
        if mode == "recording" and spec["kind"] == "type":
            raise ValueError(f"{key}: recording cannot synthesize type")
        event = dict(spec)
        # Ignore previously compiled times if this event came from a preview.
        for field in ("f0", "f1", "peak"):
            event.pop(field, None)
        try:
            event["dur"] = _duration(event)
            _geometry(event, width, height)
        except ValueError as exc:
            raise ValueError(f"{key}: {exc}") from exc
        events[key] = event
    _time(events, frames, mode == "recording")
    _click_links(events)
    return dict(node_id=node["node_id"], start=start, end=end, fps=fps, width=width,
                height=height, frames=frames, mode=mode,
                events=sorted(events.values(), key=lambda event: event["f0"]))


def compile_plan(plan):
    """Resolve local screen events without shifting the existing global clock."""
    if not isinstance(plan, dict) or not isinstance(plan.get("nodes"), list):
        raise ValueError("motion plan needs a nodes array")
    tracks = []
    ids = set()
    for index, node in enumerate(plan["nodes"]):
        if not isinstance(node, dict):
            raise ValueError(f"nodes[{index}] must be an object")
        if "screen_motion" not in node:
            continue
        node_id = _id(node.get("node_id"), f"nodes[{index}].node_id")
        if node_id in ids:
            raise ValueError(f"duplicate screen_motion node {node_id!r}")
        ids.add(node_id)
        try:
            duration = _number(plan["timeline_duration"], "timeline_duration") if "timeline_duration" in plan else None
            tracks.append(_track(node, duration))
        except (ValueError, OverflowError) as exc:
            raise ValueError(f"screen_motion {node_id}: {exc}") from exc
    tracks.sort(key=lambda track: track["start"])
    for left, right in zip(tracks, tracks[1:]):
        if left["end"] > right["start"] + 1e-9:
            raise ValueError(f"screen_motion nodes overlap: {left['node_id']}, {right['node_id']}")
    return {"version": 1, "tracks": tracks}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("plan", type=Path, help="MOTION_PLAN.json")
    parser.add_argument("--out", type=Path, help="New JSON file. Omit to check only.")
    args = parser.parse_args()
    try:
        result = compile_plan(json.loads(args.plan.read_text(encoding="utf-8")))
        if args.out:
            payload = json.dumps(result, ensure_ascii=False, indent=2, allow_nan=False)
            args.out.parent.mkdir(parents=True, exist_ok=True)
            with args.out.open("x", encoding="utf-8") as stream:
                stream.write(payload + "\n")
    except (OSError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1
    print(f"Screen motion: {len(result['tracks'])} track(s)" + (f" -> {args.out}" if args.out else " checked"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
