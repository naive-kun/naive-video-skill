#!/usr/bin/env python3
"""Validate hash-bound delivery evidence; this does not run or replace media QA.

The report producer must measure the actual media. This gate rejects missing,
inconsistent and stale evidence, not a malicious producer fabricating measurements.
It deliberately performs no frame extraction, screenshots, or media subprocesses.
"""

from __future__ import annotations

import argparse
from datetime import datetime
from fractions import Fraction
import hashlib
from html.parser import HTMLParser
import json
import math
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit


REQUIRED_CHECKS = frozenset({
    "resolution", "frame_rate", "duration", "master_audio", "complete_decode",
    "final_layout", "inputs_bound",
})
TIME_TOLERANCE = 0.05
INPUT_OUTPUT_FIELDS = (
    "caption_srt", "caption_csv", "script_text", "caption_text", "transcript_json",
    "final_project", "edit_plan", "design",
)
CAPTION_FILENAMES = ("script-aligned.srt", "caption-table.csv", "script-text.txt")


def _require(condition: bool, message: str) -> None:
    if not condition:
        raise ValueError(message)


def _object(value, name: str) -> dict:
    _require(isinstance(value, dict), f"{name} must be an object")
    return value


def _text(value, name: str) -> str:
    _require(isinstance(value, str) and bool(value.strip()), f"{name} must be a non-empty string")
    return value


def _number(value, name: str, *, positive: bool = False) -> float:
    _require(type(value) in (int, float) and math.isfinite(value), f"{name} must be a finite number")
    _require(not positive or value > 0, f"{name} must be positive")
    return float(value)


def _integer(value, name: str) -> int:
    _require(type(value) is int and value > 0, f"{name} must be a positive integer")
    return value


def _rate(value) -> Fraction:
    _require(type(value) in (int, float, str), "fps must be a number or fraction")
    try:
        rate = Fraction(str(value))
    except (ValueError, ZeroDivisionError):
        raise ValueError("fps must be a finite positive rate") from None
    _require(rate > 0, "fps must be positive")
    return rate


def _timestamp(value, name: str) -> datetime:
    try:
        timestamp = datetime.fromisoformat(_text(value, name).replace("Z", "+00:00"))
    except ValueError:
        raise ValueError(f"{name} must be an ISO timestamp with timezone") from None
    _require(timestamp.utcoffset() is not None, f"{name} requires a timezone")
    return timestamp


def validate_target(target: dict) -> None:
    _object(target, "export_target")
    _integer(target.get("width"), "export_target.width")
    _integer(target.get("height"), "export_target.height")
    _rate(target.get("fps"))
    _number(target.get("duration"), "export_target.duration", positive=True)


def _path(project: Path, value, name: str) -> Path:
    path = Path(_text(value, name)).expanduser()
    return (path if path.is_absolute() else project / path).resolve()


def collect_delivery_inputs(project: Path, state: dict) -> list[Path]:
    """Collect the current bounded dependency set, never all outputs or folders.

    Auto-discovery follows bootstrap/caption paths and explicitly recorded paths.
    Direct local HTML media are included; dynamic JS/CSS and remote assets still
    need an explicit local --input binding. No network or recursive traversal.
    """
    project = Path(project).resolve()
    _object(state, "state")
    outputs = _object(state.get("outputs", {}), "outputs")
    paths = set()
    for key in INPUT_OUTPUT_FIELDS:
        if outputs.get(key) is not None:
            paths.add(_path(project, outputs[key], f"outputs.{key}"))
    for name in ("EDIT_PLAN.md", "DESIGN.md"):
        path = project / name
        if path.exists():
            paths.add(path.resolve())
    caption_dirs = {project / "edit"}
    for key in ("main_video", "working_video"):
        if state.get(key):
            caption_dirs.add(_path(project, state[key], key).parent / "edit")
    for directory in caption_dirs:
        for filename in CAPTION_FILENAMES:
            path = directory / filename
            if path.exists():
                paths.add(path.resolve())

    if outputs.get("final_project") is not None:
        composition = _path(project, outputs["final_project"], "outputs.final_project")

        class MediaReferences(HTMLParser):
            def handle_starttag(self, tag, attrs):
                if tag not in {"video", "audio", "img", "source"}:
                    return
                src = dict(attrs).get("src")
                if not src:
                    return
                url = urlsplit(src)
                if url.scheme not in ("", "file") or url.netloc not in ("", "localhost"):
                    return
                if not url.path:
                    return
                media = Path(unquote(url.path)).expanduser()
                if url.scheme == "file":
                    _require(media.is_absolute(), "file media URI requires an absolute path")
                elif media.is_absolute() and not media.exists():
                    # A browser-root URL such as /assets/demo.mp4 is relative to
                    # this final project's serving root, not the machine root.
                    media = composition.parent / str(media).lstrip("/")
                elif not media.is_absolute():
                    media = composition.parent / media
                paths.add(media.resolve())

        if composition.is_file():
            MediaReferences().feed(composition.read_text(encoding="utf-8"))
    return sorted(paths, key=str)


def file_sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _digest(value, name: str) -> str:
    _require(isinstance(value, str) and re.fullmatch(r"[0-9a-f]{64}", value) is not None,
             f"{name} must be a lowercase SHA256 digest")
    return value


def _pairs(pairs):
    result = {}
    for key, value in pairs:
        _require(key not in result, f"duplicate JSON key: {key}")
        result[key] = value
    return result


def read_json(path: Path) -> dict:
    def reject_constant(value):
        raise ValueError(f"non-finite JSON value: {value}")
    return _object(json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=_pairs,
                              parse_constant=reject_constant), str(path))


def _checks(value, required: set | frozenset, name: str) -> None:
    checks = _object(value, name)
    _require(required.issubset(checks), f"{name} missing required checks: {sorted(required - checks.keys())}")
    _require(bool(checks) and all(result is True for result in checks.values()),
             f"{name} must contain only explicit boolean true results")


def validate_report(project: Path, state: dict, report: dict) -> list[str]:
    """Read-only contract validation. Return errors instead of mutating state."""
    try:
        project = Path(project).resolve()
        _object(state, "state")
        _object(report, "final verification report")
        approval = _object(state.get("approval"), "approval")
        _require(approval.get("status") in {"approved", "skipped_by_user"}, "explicit export approval is required")
        approved_at = _timestamp(approval.get("approved_at"), "approval.approved_at")
        _require(report.get("kind") == "final-delivery-verification" and report.get("schema_version") == "1.0",
                 "unsupported final verification contract; generate a v1 delivery report")
        _require(report.get("ok") is True, "final report must explicitly pass")
        _require(_timestamp(report.get("generated_at"), "generated_at") >= approved_at,
                 "final verification predates current approval")
        _checks(report.get("checks"), REQUIRED_CHECKS, "checks")

        outputs = _object(state.get("outputs"), "outputs")
        targets = [_path(project, outputs[name], f"outputs.{name}")
                   for name in ("final", "final_video") if name in outputs]
        _require(bool(targets), "outputs.final or outputs.final_video is required")
        _require(len(set(targets)) == 1, "outputs.final and final_video disagree")
        final_path = targets[0]
        _require(final_path.suffix.lower() == ".mp4", "final target must be an MP4")
        main_path = _path(project, state.get("main_video"), "main_video")
        working = state.get("working_video")
        timeline_path = _path(project, working, "working_video") if working else main_path
        audio_selector = state.get("master_audio")
        if audio_selector in ("main_video", "working_video"):
            _require(audio_selector == ("working_video" if working else "main_video"),
                     "master_audio must select the actual timeline base")
            audio_reference = timeline_path
        else:
            audio_reference = _path(project, audio_selector, "master_audio")
            _require(state.get("audio_policy") == "approved_mix", "custom master audio requires approved_mix policy")
            mix_approval = _object(state.get("audio_mix_approval"), "audio_mix_approval")
            _require(mix_approval.get("status") == "approved", "custom audio mix is not approved")
            _text(mix_approval.get("reason"), "audio_mix_approval.reason")
            mix_approved_at = _timestamp(mix_approval.get("approved_at"), "audio_mix_approval.approved_at")
            _require(_timestamp(report.get("generated_at"), "generated_at") >= mix_approved_at,
                     "final verification predates audio mix approval")
        _require(final_path not in {main_path, timeline_path}, "final must not overwrite a source")

        hashes = {}
        def binding(value, name, expected=None):
            item = _object(value, name)
            path = _path(project, item.get("path"), f"{name}.path")
            if expected is not None:
                _require(path == expected, f"{name} points to a different file")
            _require(path.is_file() and path.stat().st_size > 0, f"{name} file is missing or empty: {path}")
            sha = _digest(item.get("sha256"), f"{name}.sha256")
            if path not in hashes:
                hashes[path] = file_sha256(path)
            _require(sha == hashes[path], f"{name} SHA256 mismatch: evidence is stale")
            return path, sha

        _, final_sha = binding(report.get("final"), "final", final_path)
        binding(report.get("main_video"), "main_video", main_path)
        binding(report.get("timeline_base"), "timeline_base", timeline_path)
        inputs = report.get("inputs")
        _require(isinstance(inputs, list), "inputs must be an explicit list of additional file bindings")
        bound_inputs = set()
        for index, item in enumerate(inputs):
            input_path, _ = binding(item, f"inputs[{index}]")
            bound_inputs.add(input_path)
        required_inputs = set(collect_delivery_inputs(project, state))
        _require(required_inputs.issubset(bound_inputs),
                 "inputs missing current dependencies: " + ", ".join(map(str, sorted(required_inputs - bound_inputs))))

        target = _object(state.get("export_target"), "export_target")
        validate_target(target)
        requested = _object(report.get("target"), "target")
        validate_target(requested)
        _require(all(requested[key] == target[key] for key in ("width", "height", "duration"))
                 and _rate(requested["fps"]) == _rate(target["fps"]), "report target differs from state export_target")
        video = _object(report.get("video"), "video")
        for key in ("width", "height"):
            _require(_integer(video.get(key), f"video.{key}") == target[key], f"video {key} differs from target")
        _require(_rate(video.get("fps")) == _rate(target["fps"]), "video frame rate differs from target")
        duration = _number(video.get("duration"), "video.duration", positive=True)
        _require(abs(duration - target["duration"]) <= TIME_TOLERANCE, "video duration differs from target")
        frame_count = _integer(video.get("frame_count"), "video.frame_count")
        _require(abs(frame_count - target["duration"] * float(_rate(target["fps"]))) <= 1.01,
                 "video frame count does not cover the target duration")
        timeline = _object(report.get("timeline"), "timeline")
        _integer(timeline.get("width"), "timeline.width")
        _integer(timeline.get("height"), "timeline.height")
        timeline_duration = _number(timeline.get("duration"), "timeline.duration", positive=True)
        _require(abs(timeline_duration - duration) <= TIME_TOLERANCE, "final duration differs from timeline base")

        audio = _object(report.get("audio"), "audio")
        binding(audio.get("reference"), "audio.reference", audio_reference)
        _require(audio.get("method") in {"packet_sha256", "decoded_pcm_sha256"}, "unsupported master audio comparison method")
        source_audio = _object(audio.get("source"), "audio.source")
        final_audio = _object(audio.get("final"), "audio.final")
        for label, stream in (("source", source_audio), ("final", final_audio)):
            _digest(stream.get("sha256"), f"audio.{label}.sha256")
            for key in ("packets", "sample_rate", "channels"):
                _integer(stream.get(key), f"audio.{label}.{key}")
            _text(stream.get("codec"), f"audio.{label}.codec")
            _number(stream.get("start_time"), f"audio.{label}.start_time")
            _number(stream.get("duration"), f"audio.{label}.duration", positive=True)
        for key in ("sha256", "sample_rate", "channels"):
            _require(source_audio[key] == final_audio[key], f"master audio {key} does not match")
        if audio["method"] == "packet_sha256":
            _require(all(source_audio[key] == final_audio[key] for key in ("codec", "packets")),
                     "master audio packet copy does not match")
        for key in ("start_time", "duration"):
            _require(abs(source_audio[key] - final_audio[key]) <= TIME_TOLERANCE, f"master audio {key} shifted")
        if audio_reference != timeline_path:
            _require(abs(source_audio["duration"] - timeline_duration) <= TIME_TOLERANCE,
                     "approved mix reference must cover the full timeline")
        # Compare source and final timing, not audio-vs-video length: valid clips may
        # intentionally contain a silent tail with no encoded audio packets.
        decode = _object(report.get("decode"), "decode")
        _require(decode.get("final_sha256") == final_sha, "decode evidence belongs to a different final")
        _require(type(decode.get("exit_code")) is int and decode["exit_code"] == 0
                 and decode.get("completed") is True, "complete decode did not succeed")
        _require(_integer(decode.get("video_frames"), "decode.video_frames") == frame_count,
                 "decode did not cover all video frames")

        layout = _object(report.get("layout"), "layout")
        layout_path, _ = binding(layout.get("report"), "layout.report")
        layout_report = read_json(layout_path)
        _require(layout_report.get("kind") == "final-layout-verification"
                 and layout_report.get("schema_version") == "1.0"
                 and layout_report.get("ok") is True, "layout verification contract is missing or failed")
        layout_target = _object(layout_report.get("target"), "layout.target")
        _require(all(type(layout_target.get(key)) is int and layout_target[key] == target[key]
                     for key in ("width", "height")), "layout was not checked at final resolution")
        strategy = layout.get("strategy")
        if strategy == "dom":
            composition, sha = binding(layout.get("composition"), "layout.composition")
            _require("final_project" in outputs, "DOM export requires outputs.final_project")
            _require(composition == _path(project, outputs["final_project"], "outputs.final_project"),
                     "layout composition is not the final project")
            bound = _object(layout_report.get("composition"), "layout report composition")
            _require(_path(project, bound.get("path"), "layout composition path") == composition
                     and bound.get("sha256") == sha, "layout report belongs to a different HTML version")
            snapshots = layout_report.get("snapshots", [layout_report])
            _require(isinstance(snapshots, list) and bool(snapshots), "DOM layout snapshots must not be empty")
            required_codes = {"target-size", "options", "viewport-size", "root-count", "root-size",
                              "root-not-clipped", "container-coverage", "required-visible-count"}
            for snapshot in snapshots:
                snapshot = _object(snapshot, "DOM snapshot")
                _require(snapshot.get("ok") is True and snapshot.get("errors") == [], "DOM snapshot failed")
                _number(snapshot.get("time"), "DOM snapshot.time")
                checks = snapshot.get("checks")
                _require(isinstance(checks, list) and bool(checks), "DOM checks must be a non-empty array")
                _require(all(isinstance(check, dict) and isinstance(check.get("code"), str)
                             and check.get("ok") is True for check in checks), "DOM checks must explicitly pass")
                _require(required_codes.issubset({check["code"] for check in checks}),
                         "DOM checks lack viewport, ancestor clipping, or required-layer coverage")
        elif strategy == "non_dom":
            reason = _text(layout.get("reason"), "layout.reason")
            _require(layout_report.get("strategy") == "non_dom" and layout_report.get("reason") == reason,
                     "non-DOM strategy requires a matching explicit justification")
            _checks(layout_report.get("checks"), {"composition_bounds", "inputs_original_quality"}, "layout.checks")
            binding(layout_report.get("final"), "non-DOM layout final", final_path)
        else:
            raise ValueError("layout strategy must be dom or explicitly justified non_dom")
        return []
    except (OSError, ValueError, TypeError, KeyError, OverflowError) as exc:
        return [str(exc)]


def check_final_delivery(project: Path, state: dict | None = None) -> list[str]:
    """Check the recorded delivery without writing state or historical outputs."""
    try:
        project = Path(project).resolve()
        if state is None:
            state = read_json(project / ".naive-video-state.json")
        outputs = _object(state.get("outputs"), "outputs")
        report_path = _path(project, outputs.get("final_verification"), "outputs.final_verification")
        return validate_report(project, state, read_json(report_path))
    except (OSError, ValueError, TypeError) as exc:
        return [str(exc)]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--project", required=True)
    args = parser.parse_args()
    errors = check_final_delivery(Path(args.project))
    print(json.dumps({"ok": not errors, "errors": errors}, ensure_ascii=False))
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
