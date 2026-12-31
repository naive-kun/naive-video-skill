#!/usr/bin/env python3
"""Build a local, plan-bound JS asset or a silent comparison for the bundled example."""
from __future__ import annotations

import argparse
import json
import hashlib
import shutil
import sys
from pathlib import Path

from motion_plan_check import validate
from screen_motion import compile_plan

ROOT = Path(__file__).resolve().parents[1]
EXAMPLE = ROOT / "examples" / "screen-motion"


def compile_asset(path):
    raw = path.read_bytes()
    plan = json.loads(raw.decode("utf-8-sig"))
    if not isinstance(plan, dict):
        raise ValueError("Expected a motion plan object")
    errors, warnings = validate(plan)
    if errors:
        raise ValueError("\n".join(errors))
    for warning in warnings:
        print("Warning:", warning, file=sys.stderr)
    data = compile_plan(plan)
    if not data["tracks"]:
        raise ValueError("No screen_motion nodes found")
    encoded = json.dumps(data, ensure_ascii=True, allow_nan=False, separators=(",", ":"))
    encoded = encoded.replace("<", "\\u003c")
    parts = ["// MOTION_PLAN sha256 " + hashlib.sha256(raw).hexdigest()]
    for name in ("screen-motion.js", "screen-track.js"):
        parts.append((ROOT / "templates" / name).read_text(encoding="utf-8"))
    parts.append("globalThis.ScreenTracks = ScreenTrack.build(" + encoded + ");")
    return "\n;\n".join(parts) + "\n", data


def save_new(path, content):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("x", encoding="utf-8", newline="\n") as dest:
        dest.write(content)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("plan", type=Path, nargs="?")
    group = cli.add_mutually_exclusive_group(required=True)
    group.add_argument("--out", type=Path, help="New .js file for your own HyperFrames project")
    group.add_argument("--verify", type=Path, help="Require an exact match to the current plan and runtime")
    group.add_argument("--demo", type=Path, help="New folder for the bundled comparison composition")
    cli.add_argument("--gsap", type=Path, help="Local gsap.min.js used by --demo")
    args = cli.parse_args()
    if not args.demo and not args.plan:
        cli.error("Supply MOTION_PLAN.json for --out or --verify")
    path = args.plan or EXAMPLE / "MOTION_PLAN.json"
    asset, data = compile_asset(path)
    if args.verify:
        if args.verify.read_bytes() != asset.encode("utf-8"):
            raise ValueError("Stale screen asset. Build a fresh version and check it again.")
        print("Verified", args.verify)
    elif args.out:
        if args.out.suffix.lower() != ".js":
            raise ValueError("--out requires a new JavaScript file")
        save_new(args.out, asset)
        print("Built", args.out)
    else:
        if not args.gsap:
            from student import GSAP
            args.gsap = GSAP
        if not args.gsap.is_file() or "gsap" not in args.gsap.name.lower():
            raise ValueError("Supply an existing local --gsap path/to/gsap.min.js")
        if [t["node_id"] for t in data["tracks"]] != ["short", "long"]:
            raise ValueError("--demo uses the two illustrated nodes in the bundled example")
        for i, track in enumerate(data["tracks"]):
            fields = ("mode", "width", "height", "start", "end", "fps")
            if tuple(track[k] for k in fields) != ("illustration", 1080, 648, i*6, i*6+6, 30):
                raise ValueError("Use --out for custom tracks. The example has two 6 s, 30 fps illustrated shots.")
            required = {"title":"type", "approach":"move", "press":"click", "menu":"feedback", "away":"move"}
            events = {e["id"]: e for e in track["events"]}
            if any(events.get(k, {}).get("kind") != v for k, v in required.items()):
                raise ValueError("Use the event names from the example when building --demo")
            if len(events["title"]["text"]) > 13:
                raise ValueError("Example title does not fit. Use up to 13 characters.")
        duration = data["tracks"][-1]["end"]
        html = (EXAMPLE / "page.html").read_text(encoding="utf-8")
        args.demo.mkdir(parents=True, exist_ok=False)
        save_new(args.demo / "screen.js", asset)
        save_new(args.demo / "index.html", html.replace("{{DURATION}}",str(duration)))
        shutil.copyfile(EXAMPLE / "scene.js", args.demo / "scene.js")
        shutil.copyfile(path, args.demo / "MOTION_PLAN.json")
        shutil.copyfile(args.gsap, args.demo / "gsap.min.js")
        print("Built", args.demo / "index.html")


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, KeyError, TypeError) as exc:
        sys.exit("Screen motion: " + str(exc))
