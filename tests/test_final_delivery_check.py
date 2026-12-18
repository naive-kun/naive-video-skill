"""Contract tests only: tiny binary fixtures are NOT media-acceptance evidence."""

import copy
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


TOOLS = Path(__file__).resolve().parents[1] / "tools"
sys.path.insert(0, str(TOOLS))
from final_delivery_check import (  # noqa: E402
    INPUT_OUTPUT_FIELDS, REQUIRED_CHECKS, check_final_delivery, collect_delivery_inputs, file_sha256, validate_report,
)


class FinalDeliveryTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.project = Path(self.temp.name)
        for name in ("source.mp4", "final.mp4", "composition.html", "captions.srt"):
            (self.project / name).write_bytes(("synthetic hash fixture: " + name).encode())
        self.target = {"width": 1920, "height": 1080, "fps": "30/1", "duration": 2.0}
        self.state = {
            "stage": "rendering", "main_video": "source.mp4", "working_video": None,
            "master_audio": "main_video", "export_target": self.target.copy(),
            "approval": {"status": "approved", "approved_at": "2026-01-01T00:00:00+00:00"},
            "outputs": {"final_video": "final.mp4", "final_project": "composition.html",
                        "final_verification": "verification.json"},
        }
        self.layout = {
            "kind": "final-layout-verification", "schema_version": "1.0", "ok": True,
            "composition": self.bind("composition.html"),
            "target": {"width": 1920, "height": 1080}, "time": 1.0, "errors": [],
            "checks": [{"code": code, "ok": True} for code in (
                "target-size", "options", "viewport-size", "root-count", "root-size",
                "root-not-clipped", "container-coverage", "required-visible-count")],
        }
        self.write("layout.json", self.layout)
        audio = {"sha256": "a" * 64, "packets": 95, "codec": "aac", "sample_rate": 48000,
                 "channels": 2, "start_time": 0.0, "duration": 2.0}
        self.report = {
            "kind": "final-delivery-verification", "schema_version": "1.0", "ok": True,
            "generated_at": "2026-01-01T00:01:00+00:00",
            "final": self.bind("final.mp4"), "main_video": self.bind("source.mp4"),
            "timeline_base": self.bind("source.mp4"), "target": self.target.copy(),
            "video": dict(self.target, frame_count=60),
            "timeline": {"width": 1920, "height": 1080, "duration": 2.0},
            "audio": {"reference": self.bind("source.mp4"), "method": "packet_sha256",
                      "source": audio.copy(), "final": audio.copy()},
            "decode": {"final_sha256": self.bind("final.mp4")["sha256"], "exit_code": 0,
                       "completed": True, "video_frames": 60},
            "layout": {"strategy": "dom", "report": self.bind("layout.json"),
                       "composition": self.bind("composition.html")},
            "inputs": [self.bind("captions.srt"), self.bind("composition.html")],
            "checks": {key: True for key in REQUIRED_CHECKS},
        }

    def bind(self, name):
        return {"path": name, "sha256": file_sha256(self.project / name)}

    def write(self, name, value):
        (self.project / name).write_text(json.dumps(value))

    def save(self):
        self.write(".naive-video-state.json", self.state)
        self.write("verification.json", self.report)

    def run_state(self, *args):
        return subprocess.run([sys.executable, str(TOOLS / "state.py"), "--project", str(self.project), *args],
                              capture_output=True, text=True)

    def errors(self):
        return validate_report(self.project, self.state, self.report)

    def assertRejected(self, part=None):
        errors = self.errors()
        self.assertTrue(errors)
        if part:
            self.assertIn(part, " ".join(errors))

    def test_valid_contract_and_legacy_output_name(self):
        self.assertEqual(self.errors(), [])
        self.state["outputs"]["final"] = self.state["outputs"].pop("final_video")
        self.assertEqual(self.errors(), [])
        self.state["outputs"]["final_video"] = str(self.project / "final.mp4")
        self.assertEqual(self.errors(), [])
        self.save()
        self.assertEqual(check_final_delivery(self.project), [])

    def test_conflicting_final_aliases(self):
        self.state["outputs"]["final"] = "rejected-old.mp4"
        self.assertRejected("disagree")

    def test_no_output(self):
        del self.state["outputs"]["final_video"]
        self.assertRejected("required")

    def test_report_path_must_be_selected_final(self):
        self.report["final"] = self.bind("source.mp4")
        self.assertRejected("different file")

    def test_missing_or_empty_final(self):
        (self.project / "final.mp4").write_bytes(b"")
        self.assertRejected("missing or empty")
        (self.project / "final.mp4").unlink()
        self.assertRejected("missing or empty")

    def test_stale_bound_artifacts(self):
        for name in ("source.mp4", "final.mp4", "captions.srt", "composition.html", "layout.json"):
            with self.subTest(name=name):
                path = self.project / name
                original = path.read_bytes()
                path.write_bytes(original + b"changed")
                self.assertRejected("SHA256 mismatch")
                path.write_bytes(original)

    def test_working_video_required_and_selects_audio(self):
        self.state["working_video"] = "working.mp4"
        self.state["master_audio"] = "working_video"
        (self.project / "working.mp4").write_bytes(b"derived fixture")
        self.report["timeline_base"] = self.bind("working.mp4")
        self.report["audio"]["reference"] = self.bind("working.mp4")
        self.assertEqual(self.errors(), [])
        (self.project / "working.mp4").unlink()
        self.assertRejected("missing or empty")

    def test_original_required_even_with_working_video(self):
        self.state["working_video"] = "final.mp4"
        self.state["master_audio"] = "working_video"
        self.assertRejected("overwrite")

    def test_approval_required_and_report_not_older(self):
        self.state["approval"]["status"] = "pending"
        self.assertRejected("approval")
        self.state["approval"]["status"] = "skipped_by_user"
        self.assertEqual(self.errors(), [])
        self.state["approval"]["approved_at"] = "2026-01-02T00:00:00+00:00"
        self.assertRejected("predates")

    def test_checks_empty_missing_or_nonboolean(self):
        original = copy.deepcopy(self.report["checks"])
        for bad in ({}, {"anything": True}, dict(original, duration="true"),
                    dict(original, duration=1), dict(original, duration=False)):
            self.report["checks"] = bad
            self.assertRejected()

    def test_old_report_cannot_act_as_new_contract(self):
        self.report = {"ok": True, "checks": {"resolution": True}}
        self.assertRejected("contract")

    def test_measurements_not_just_pass_flags(self):
        original = copy.deepcopy(self.report)
        for field, value in (("width", 1280), ("height", 720), ("fps", "25/1"),
                             ("duration", 1.0), ("frame_count", 20), ("frame_count", True)):
            with self.subTest(field=field):
                self.report = copy.deepcopy(original)
                self.report["video"][field] = value
                self.assertRejected()

    def test_target_must_be_predeclared_and_match(self):
        self.state["export_target"]["width"] = 3840
        self.assertRejected("target differs")
        self.state.pop("export_target")
        self.assertRejected("export_target")

    def test_nan_bool_and_invalid_rate_rejected(self):
        for key, value in (("duration", float("nan")), ("width", True), ("fps", "0/0")):
            self.state["export_target"] = self.target.copy()
            self.state["export_target"][key] = value
            self.assertRejected()

    def test_audio_hash_packets_and_clock(self):
        original = self.report["audio"]["final"].copy()
        for key, value in (("sha256", "b" * 64), ("packets", 40), ("start_time", 0.5),
                           ("duration", 1.5), ("sample_rate", 44100)):
            with self.subTest(key=key):
                self.report["audio"]["final"] = dict(original, **{key: value})
                self.assertRejected()

    def test_legitimate_approved_mix(self):
        (self.project / "mix.wav").write_bytes(b"approved complete audio fixture")
        self.state["master_audio"] = "mix.wav"
        self.state["audio_policy"] = "approved_mix"
        self.state["audio_mix_approval"] = {"status": "approved", "approved_at": "2026-01-01T00:00:00+00:00",
                                            "reason": "Retain master narration and timing; mix demonstration audio."}
        self.report["audio"]["reference"] = self.bind("mix.wav")
        self.report["audio"]["method"] = "decoded_pcm_sha256"
        self.report["audio"]["source"]["codec"] = "pcm_s16le"
        self.report["audio"]["source"]["packets"] = 24
        self.assertEqual(self.errors(), [])
        self.state["audio_mix_approval"]["status"] = "pending"
        self.assertRejected("not approved")

    def test_incomplete_decode_and_stale_decode(self):
        original = self.report["decode"].copy()
        for key, value in (("completed", False), ("exit_code", False), ("exit_code", 1),
                           ("video_frames", 59), ("final_sha256", "b" * 64)):
            self.report["decode"] = dict(original, **{key: value})
            self.assertRejected()

    def test_dom_requires_real_checks_and_final_geometry(self):
        original = copy.deepcopy(self.layout)
        for change in ("empty", "failed", "target", "composition"):
            self.layout = copy.deepcopy(original)
            if change == "empty":
                self.layout["checks"] = []
            elif change == "failed":
                self.layout["checks"][0]["ok"] = False
            elif change == "target":
                self.layout["target"]["width"] = 1280
            else:
                self.layout["composition"] = None
            self.write("layout.json", self.layout)
            self.report["layout"]["report"] = self.bind("layout.json")
            self.assertRejected()

    def test_non_dom_requires_explanation_and_final_binding(self):
        reason = "Full-resolution media and overlays composed without a browser DOM."
        self.layout = {"kind": "final-layout-verification", "schema_version": "1.0", "ok": True,
                       "strategy": "non_dom", "reason": reason, "final": self.bind("final.mp4"),
                       "target": {"width": 1920, "height": 1080},
                       "checks": {"composition_bounds": True, "inputs_original_quality": True}}
        self.write("layout.json", self.layout)
        self.report["layout"] = {"strategy": "non_dom", "reason": reason, "report": self.bind("layout.json")}
        self.assertEqual(self.errors(), [])
        self.report["layout"]["reason"] = ""
        self.assertRejected()

    def test_state_gate_failure_is_atomic_even_with_force(self):
        self.report["checks"] = {}
        self.save()
        path = self.project / ".naive-video-state.json"
        before = path.read_bytes()
        result = subprocess.run([sys.executable, str(TOOLS / "state.py"), "--project", str(self.project),
                                 "stage", "final_ready", "--force"], capture_output=True, text=True)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("gate failed", result.stderr)
        self.assertEqual(path.read_bytes(), before)

    def test_state_gate_passes_and_blocks_stale_output_mutation(self):
        self.save()
        command = [sys.executable, str(TOOLS / "state.py"), "--project", str(self.project)]
        result = subprocess.run(command + ["stage", "final_ready"], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        path = self.project / ".naive-video-state.json"
        before = path.read_bytes()
        result = subprocess.run(command + ["output", "final_video", "old.mp4"], capture_output=True, text=True)
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual(path.read_bytes(), before)

    def test_old_state_is_readable(self):
        self.state.pop("export_target")
        self.save()
        result = subprocess.run([sys.executable, str(TOOLS / "state.py"), "--project", str(self.project), "show"],
                                capture_output=True, text=True)
        self.assertEqual(result.returncode, 0)

    def test_delivered_dependency_output_change_is_atomic(self):
        self.state["stage"] = "final_ready"
        self.save()
        path = self.project / ".naive-video-state.json"
        before = path.read_bytes()
        (self.project / "revised-input.txt").write_text("not present in approved dependency set")
        for field in INPUT_OUTPUT_FIELDS:
            with self.subTest(field=field):
                result = self.run_state("output", field, "revised-input.txt")
                self.assertNotEqual(result.returncode, 0)
                self.assertEqual(path.read_bytes(), before)

    def test_delivered_approval_refresh_cannot_leave_stale_final(self):
        self.state["stage"] = "final_ready"
        self.state["approval"]["approved_at"] = "1900-01-01T00:00:00+00:00"
        self.report["generated_at"] = "1900-01-02T00:00:00+00:00"
        self.save()
        path = self.project / ".naive-video-state.json"
        before = path.read_bytes()
        for value in ("approved", "skipped_by_user"):
            with self.subTest(value=value):
                result = self.run_state("approval", value)
                self.assertNotEqual(result.returncode, 0)
                self.assertEqual(path.read_bytes(), before)
        self.assertEqual(self.run_state("approval", "pending").returncode, 0)
        self.assertEqual(json.loads(path.read_text())["stage"], "preview_ready")

    def test_audio_mix_command_records_explicit_approval_atomically(self):
        self.save()
        reference = self.project / "complete-mix.m4a"
        reference.write_bytes(b"synthetic complete audio reference; not media QA")
        reason = "Keep all narration and timeline positions; blend demonstration sound."
        result = self.run_state("audio-mix", "--path", str(reference), "--reason", reason, "--approved")
        self.assertEqual(result.returncode, 0, result.stderr)
        state = json.loads((self.project / ".naive-video-state.json").read_text())
        self.assertEqual(state["master_audio"], str(reference.resolve()))
        self.assertEqual(state["audio_policy"], "approved_mix")
        self.assertEqual(state["audio_mix_approval"]["status"], "approved")
        self.assertEqual(state["audio_mix_approval"]["reason"], reason)
        self.assertRegex(state["audio_mix_approval"]["approved_at"], r"T.*\+00:00$")
        self.assertEqual(state["stage"], "rendering")
        self.assertEqual(state["main_video"], "source.mp4")
        self.assertIsNone(state["working_video"])

    def test_audio_mix_rejects_bad_inputs_without_state_write(self):
        self.save()
        reference = self.project / "complete-mix.m4a"
        reference.write_bytes(b"synthetic reference")
        empty = self.project / "empty.m4a"
        empty.write_bytes(b"")
        path = self.project / ".naive-video-state.json"
        before = path.read_bytes()
        invalid = [
            ["--path", str(reference), "--reason", "preserve narration"],
            ["--path", str(reference), "--reason", "   ", "--approved"],
            ["--path", str(self.project / "missing.m4a"), "--reason", "preserve narration", "--approved"],
            ["--path", str(empty), "--reason", "preserve narration", "--approved"],
        ]
        for args in invalid:
            with self.subTest(args=args):
                result = self.run_state("audio-mix", *args)
                self.assertNotEqual(result.returncode, 0)
                self.assertEqual(path.read_bytes(), before)

    def test_audio_original_restores_actual_timeline_and_clears_mix(self):
        for working in (None, "working.mp4"):
            with self.subTest(working=working):
                if working:
                    (self.project / working).write_bytes(b"synthetic approved working video")
                self.state.update(working_video=working, master_audio="previous-mix.m4a",
                                  audio_policy="approved_mix", audio_mix_approval={"status": "approved"})
                self.save()
                result = self.run_state("audio-original")
                self.assertEqual(result.returncode, 0, result.stderr)
                state = json.loads((self.project / ".naive-video-state.json").read_text())
                self.assertEqual(state["master_audio"], "working_video" if working else "main_video")
                self.assertNotIn("audio_policy", state)
                self.assertNotIn("audio_mix_approval", state)
        (self.project / "working.mp4").unlink()
        before = (self.project / ".naive-video-state.json").read_bytes()
        self.assertNotEqual(self.run_state("audio-original").returncode, 0)
        self.assertEqual((self.project / ".naive-video-state.json").read_bytes(), before)

    def test_working_video_change_clears_previous_mix(self):
        self.state.update(master_audio="previous-mix.m4a", audio_policy="approved_mix",
                          audio_mix_approval={"status": "approved"})
        self.save()
        working = self.project / "working.mp4"
        working.write_bytes(b"synthetic approved working video")
        result = self.run_state("working-video", str(working))
        self.assertEqual(result.returncode, 0, result.stderr)
        state = json.loads((self.project / ".naive-video-state.json").read_text())
        self.assertEqual(state["master_audio"], "working_video")
        self.assertEqual(state["working_video"], str(working.resolve()))
        self.assertNotIn("audio_policy", state)
        self.assertNotIn("audio_mix_approval", state)

    def test_delivered_audio_requires_explicit_stage_regression(self):
        self.state["stage"] = "final_ready"
        self.save()
        path = self.project / ".naive-video-state.json"
        before = path.read_bytes()
        for args in (["audio-original"], ["audio-mix", "--path", str(self.project / "source.mp4"),
                                         "--reason", "preserve narration", "--approved"]):
            with self.subTest(args=args):
                result = self.run_state(*args)
                self.assertNotEqual(result.returncode, 0)
                self.assertIn("regress the stage", result.stderr)
                self.assertEqual(path.read_bytes(), before)
        self.assertEqual(self.run_state("stage", "rendering", "--force").returncode, 0)
        self.assertEqual(self.run_state("audio-original").returncode, 0)

    def test_invalid_json_and_duplicate_keys_fail_cleanly(self):
        self.save()
        for text in ('{"ok": true, "ok": false}', '{"ok": NaN}', '[]', '{bad'):
            (self.project / "verification.json").write_text(text)
            self.assertTrue(check_final_delivery(self.project))

    def test_registered_caption_cannot_be_omitted_or_later_changed(self):
        self.state["outputs"]["caption_srt"] = "captions.srt"
        self.report["inputs"] = [self.bind("composition.html")]
        self.assertRejected("inputs missing current dependencies")
        self.report["inputs"].append(self.bind("captions.srt"))
        self.assertEqual(self.errors(), [])
        (self.project / "captions.srt").write_text("revised approved caption")
        self.assertRejected("SHA256 mismatch")

    def test_existing_standard_files_are_required_without_registration(self):
        (self.project / "edit").mkdir()
        names = ["edit/script-aligned.srt", "edit/caption-table.csv", "edit/script-text.txt",
                 "EDIT_PLAN.md", "DESIGN.md"]
        for name in names:
            (self.project / name).write_text("current project dependency")
        self.assertRejected("inputs missing current dependencies")
        self.report["inputs"].extend(self.bind(name) for name in names)
        self.assertEqual(self.errors(), [])
        (self.project / "EDIT_PLAN.md").write_text("new timing instruction")
        self.assertRejected("SHA256 mismatch")

    def test_input_discovery_is_bounded_and_handles_local_media_urls(self):
        (self.project / "demo clip.mp4").write_bytes(b"direct media hash fixture")
        (self.project / "composition.html").write_text(
            '<video src="demo%20clip.mp4?version=2#t=0"></video>'
            '<img src="https://example.invalid/remote.png"><img src="data:image/png;base64,AA==">'
            '<script src="dynamic.js"></script>')
        self.state["outputs"].update(render_log="nonexistent.log", qa_report="qa.json",
                                     final_pixel_verification="historical-qa.json")
        discovered = set(collect_delivery_inputs(self.project, self.state))
        self.assertEqual(discovered, {(self.project / name).resolve()
                                     for name in ("composition.html", "demo clip.mp4")})

    def test_source_adjacent_caption_paths_are_discovered_without_recursion(self):
        source_dir = self.project / "raw"
        (source_dir / "edit").mkdir(parents=True)
        (source_dir / "source.mp4").write_bytes(b"raw source fixture")
        adjacent = source_dir / "edit" / "script-text.txt"
        adjacent.write_text("approved transcript text")
        self.state["main_video"] = "raw/source.mp4"
        discovered = collect_delivery_inputs(self.project, self.state)
        self.assertIn(adjacent.resolve(), discovered)

    def test_no_caption_project_and_unrelated_outputs_remain_legal(self):
        self.report["inputs"] = [self.bind("composition.html")]
        self.state["outputs"].update(render_log="missing.log", historical_final="old.mp4", qa_report="qa.json")
        self.assertEqual(self.errors(), [])
        # A newly introduced standard input must invalidate older evidence, too.
        (self.project / "DESIGN.md").write_text("new declared layout")
        self.assertRejected("inputs missing current dependencies")


if __name__ == "__main__":
    unittest.main()
