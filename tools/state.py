#!/usr/bin/env python3
"""Safely read and update Naive Video Skill project state."""

from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

from final_delivery_check import INPUT_OUTPUT_FIELDS, check_final_delivery, validate_target


STAGES = (
    "initialized",
    "captions_ready",
    "design_ready",
    "preview_ready",
    "approved",
    "rendering",
    "final_ready",
)
APPROVAL = ("pending", "approved", "skipped_by_user")


def now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def load(project: Path) -> tuple[Path, dict]:
    path = project / ".naive-video-state.json"
    if not path.exists():
        raise FileNotFoundError(f"state not found: {path}")
    return path, json.loads(path.read_text(encoding="utf-8"))


def save(path: Path, state: dict) -> None:
    state["updated_at"] = now_iso()
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(json.dumps(state, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    json.loads(temp.read_text(encoding="utf-8"))
    temp.replace(path)


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--project", required=True)
    subparsers = parser.add_subparsers(dest="command", required=True)

    subparsers.add_parser("show")

    stage = subparsers.add_parser("stage")
    stage.add_argument("value", choices=STAGES)
    stage.add_argument("--force", action="store_true", help="Allow an intentional stage regression")

    approval = subparsers.add_parser("approval")
    approval.add_argument("value", choices=APPROVAL)
    approval.add_argument("--url")

    output = subparsers.add_parser("output")
    output.add_argument("name")
    output.add_argument("path")

    target = subparsers.add_parser("export-target", help="Record the requested target before export")
    target.add_argument("--width", required=True, type=int)
    target.add_argument("--height", required=True, type=int)
    target.add_argument("--fps", required=True, help="Frame rate, preferably a fraction such as 30000/1001")
    target.add_argument("--duration", required=True, type=float)

    working_video = subparsers.add_parser("working-video")
    working_video.add_argument("path")

    audio_mix = subparsers.add_parser("audio-mix", help="Record an already user-approved complete audio reference")
    audio_mix.add_argument("--path", required=True)
    audio_mix.add_argument("--reason", required=True, help="Explain retained narration and unchanged timeline")
    audio_mix.add_argument("--approved", required=True, action="store_true",
                           help="Record explicit user authorization; this flag does not obtain consent")
    subparsers.add_parser("audio-original", help="Restore audio from the current timeline base")

    style = subparsers.add_parser("style")
    style.add_argument("name")
    style.add_argument("value")

    error = subparsers.add_parser("error")
    error.add_argument("message", nargs="?")
    error.add_argument("--clear", action="store_true")
    return parser


def main() -> int:
    args = build_parser().parse_args()
    project = Path(args.project).expanduser().resolve()
    try:
        path, state = load(project)
    except (OSError, json.JSONDecodeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2

    if args.command == "show":
        print(json.dumps(state, ensure_ascii=False, indent=2))
        return 0

    if args.command in {"audio-mix", "audio-original"} and state.get("stage") == "final_ready":
        print("ERROR: regress the stage before changing delivered audio", file=sys.stderr)
        return 2

    if args.command == "stage":
        current = state.get("stage", "initialized")
        if current not in STAGES:
            print(f"ERROR: current state has invalid stage: {current}", file=sys.stderr)
            return 2
        if STAGES.index(args.value) < STAGES.index(current) and not args.force:
            print("ERROR: stage regression requires --force", file=sys.stderr)
            return 2
        if args.value == "final_ready":
            errors = check_final_delivery(project, state)
            if errors:
                print("ERROR: final delivery gate failed: " + "; ".join(errors), file=sys.stderr)
                return 2
        state["stage"] = args.value

    elif args.command == "approval":
        approval = state.setdefault("approval", {})
        approval["status"] = args.value
        approval["approved_at"] = now_iso() if args.value in {"approved", "skipped_by_user"} else None
        if args.url:
            approval["preview_url"] = args.url
        if args.value == "approved" and state.get("stage") == "preview_ready":
            state["stage"] = "approved"
        if args.value == "pending" and state.get("stage") in {"approved", "rendering", "final_ready"}:
            state["stage"] = "preview_ready"

    elif args.command == "output":
        state.setdefault("outputs", {})[args.name] = args.path

    elif args.command == "export-target":
        target = {"width": args.width, "height": args.height, "fps": args.fps, "duration": args.duration}
        try:
            validate_target(target)
        except ValueError as exc:
            print(f"ERROR: {exc}", file=sys.stderr)
            return 2
        state["export_target"] = target

    elif args.command == "working-video":
        working = Path(args.path).expanduser().resolve()
        if not working.exists() or not working.is_file():
            print(f"ERROR: working video not found: {working}", file=sys.stderr)
            return 2
        state["working_video"] = str(working)
        state["master_audio"] = "working_video"
        state.pop("audio_policy", None)
        state.pop("audio_mix_approval", None)
        state.setdefault("outputs", {})["rough_cut"] = str(working)

    elif args.command == "audio-mix":
        reference = Path(args.path).expanduser().resolve()
        if not reference.is_file() or reference.stat().st_size == 0:
            print(f"ERROR: complete audio reference is missing or empty: {reference}", file=sys.stderr)
            return 2
        if not args.reason.strip():
            print("ERROR: audio mix reason must not be empty", file=sys.stderr)
            return 2
        state["master_audio"] = str(reference)
        state["audio_policy"] = "approved_mix"
        state["audio_mix_approval"] = {
            "status": "approved", "approved_at": now_iso(), "reason": args.reason.strip(),
        }

    elif args.command == "audio-original":
        selector = "working_video" if state.get("working_video") else "main_video"
        value = state.get(selector)
        if not isinstance(value, str) or not value.strip():
            print(f"ERROR: {selector} is not recorded", file=sys.stderr)
            return 2
        reference = Path(value).expanduser()
        reference = (reference if reference.is_absolute() else project / reference).resolve()
        if not reference.is_file() or reference.stat().st_size == 0:
            print(f"ERROR: timeline audio source is missing or empty: {reference}", file=sys.stderr)
            return 2
        state["master_audio"] = selector
        state.pop("audio_policy", None)
        state.pop("audio_mix_approval", None)

    elif args.command == "style":
        state.setdefault("style_profile", {})[args.name] = args.value

    elif args.command == "error":
        state["last_error"] = None if args.clear else args.message

    # Do not silently leave an already delivered state pointing at a new artifact.
    affects_delivery = (args.command in {"export-target", "working-video", "approval"} or
                        (args.command == "output" and args.name in
                         {"final", "final_video", "final_verification", *INPUT_OUTPUT_FIELDS}))
    if state.get("stage") == "final_ready" and affects_delivery:
        errors = check_final_delivery(project, state)
        if errors:
            print("ERROR: revise the stage before changing delivered artifacts: " + "; ".join(errors), file=sys.stderr)
            return 2

    save(path, state)
    print(f"Updated: {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
