"""Check local timing, source coordinates and the standard motion plan gate."""

import copy
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import motion_plan_check
from screen_motion import compile_plan


def plan():
    data = json.loads((ROOT / "templates/MOTION_PLAN.template.json").read_text(encoding="utf-8"))
    actions = [
        {"id": "write", "kind": "type", "at": 3, "text": "编一段"},
        {"id": "go", "kind": "move", "ref": "write", "offset": -4, "dur": 15,
         "from": [20, 30], "to": [800, 420], "arc": -40},
        {"id": "cut", "kind": "mark", "ref": "go", "edge": "peak"},
        {"id": "tap", "kind": "click", "ref": "go", "point": [800, 420],
         "target": [760, 390, 100, 60], "result": [730, 450, 200, 220],
         "approach": "go", "feedback": "menu", "zoom": 2.4},
        {"id": "menu", "kind": "feedback", "ref": "tap", "offset": 6, "dur": 20},
        {"id": "read", "kind": "hold", "ref": "menu", "edge": "start", "offset": 20, "dur": 15},
    ]
    data["nodes"][0].update(
        recipe_id="timeline-lock", semantic_tag="process", start=1, end=5,
        semantic_evidence={"start": 1, "end": 5, "text": "下一步，点击后等待结果", "intent": "process"},
        screen_motion={"mode": "illustration", "width": 1280, "height": 720, "fps": 30, "events": actions},
    )
    return data


def clip(data):
    return data["nodes"][0]["screen_motion"]


class ScreenMotionTest(unittest.TestCase):
    def test_old_plans_and_standard_gate(self):
        data = plan()
        self.assertEqual(motion_plan_check.validate(data)[0], [])
        clip(data)["events"][1]["ref"] = "missing"
        self.assertIn("unknown ref", "\n".join(motion_plan_check.validate(data)[0]))
        del data["nodes"][0]["screen_motion"]
        self.assertEqual(motion_plan_check.validate(data)[0], [])
        self.assertEqual(compile_plan(data), {"version": 1, "tracks": []})

    def test_retime_including_forward_refs_does_not_mutate_source(self):
        data = plan()
        clip(data)["events"].reverse()
        for text, delta in (("编一段", 0), ("编一段文字", 6), ("编一段🎬", 3)):
            clip(data)["events"][-1]["text"] = text
            before = copy.deepcopy(data)
            track = compile_plan(data)["tracks"][0]
            self.assertEqual(data, before)
            self.assertEqual((track["frames"], track["start"], track["end"]), (120, 1, 5))
            self.assertEqual([ev["f0"] for ev in track["events"]],
                             [3] + [f + delta for f in (8, 15, 23, 29, 49)])
            write, move, cut, tap, feedback, hold = track["events"]
            self.assertEqual(write["step"], 3)
            self.assertEqual(move["arc"], -40)
            self.assertEqual(move["peak"], cut["f0"])
            self.assertEqual(tap["f1"], tap["f0"])
            self.assertEqual(hold["f1"], 64 + delta)

    def test_bundled_example_retimes_inside_fixed_nodes(self):
        path = ROOT / "examples/screen-motion/MOTION_PLAN.json"
        data = json.loads(path.read_text(encoding="utf-8"))
        self.assertEqual(motion_plan_check.validate(data)[0], [])
        short, long = compile_plan(data)["tracks"]
        self.assertEqual(short["end"], long["start"])
        self.assertEqual(short["frames"], long["frames"])
        a, b = ({e["id"]: e for e in track["events"]} for track in (short, long))
        self.assertEqual(a["title"]["f0"], b["title"]["f0"])
        shift = b["title"]["f1"] - a["title"]["f1"]
        self.assertGreater(shift, 0)
        for key, field in (("approach", "peak"), ("press", "f0"), ("menu", "f0"), ("read", "f0")):
            self.assertEqual(b[key][field] - a[key][field], shift)
        clip(data)["events"][0]["text"] = "字" * short["frames"]
        self.assertIn("outside fixed node", "\n".join(motion_plan_check.validate(data)[0]))

    def test_recording_takes_only_observed_frames(self):
        data = plan()
        s = clip(data)
        _, move, _, tap, feedback, _ = s["events"]
        s.update(mode="recording", events=[move, tap, feedback])
        with self.assertRaisesRegex(ValueError, "absolute at"):
            compile_plan(data)
        for event, at in zip(s["events"], (12, 28, 72)):
            event.pop("ref")
            event.pop("offset", None)
            event["at"] = at
        self.assertEqual([e["f0"] for e in compile_plan(data)["tracks"][0]["events"]], [12, 28, 72])
        s["events"].pop()
        with self.assertRaisesRegex(ValueError, "must reference"):
            compile_plan(data)
        del tap["feedback"]
        self.assertEqual(len(compile_plan(data)["tracks"][0]["events"]), 2)
        s["events"].append({"kind": "type", "at": 2, "text": "x", "id": "fake"})
        with self.assertRaisesRegex(ValueError, "cannot synthesize"):
            compile_plan(data)

    def test_episode_boundaries_and_nonoverlap(self):
        data = plan()
        clip(data).update(fps=29.97, events=[{"kind": "hold", "id": "read", "at": 0, "dur": 120}])
        other = copy.deepcopy(data["nodes"][0])
        other.update(start=5, end=9, node_id="later")
        data["nodes"].insert(0, other)
        tracks = compile_plan(data)["tracks"]
        self.assertEqual([track["start"] for track in tracks], [1, 5])
        self.assertEqual(tracks[0]["events"][0]["f1"], 120)
        other["start"] = 4
        with self.assertRaisesRegex(ValueError, "overlap"):
            compile_plan(data)
        other.update(start=13, end=17)
        with self.assertRaisesRegex(ValueError, "timeline_duration"):
            compile_plan(data)

    def test_invalid_actions_fail_before_render(self):
        for index, patch, issue in (
            (0, {"at": True}, "integer"), (0, {"ref": "go"}, "use at or ref"),
            (0, {"step": 0}, "step"), (0, {"text": "字" * 41}, "outside fixed node"),
            (1, {"ref": "tap"}, "cycle"), (1, {"offset": -13}, "outside fixed node"),
            (1, {"edge": "centre"}, "edge"), (1, {"dur": -1}, "dur"),
            (1, {"offset": 0.5}, "offset"), (1, {"arc": float("nan")}, "finite"),
            (1, {"to": [800, 418]}, "approach"), (1, {"from": [-10, 0]}, "outside"),
            (2, {"id": "tap"}, "duplicate"), (2, {"kind": "x"}, "kind"),
            (3, {"point": [8, 10]}, "inside target"), (3, {"target": [900, 7]}, "coordinates"),
            (3, {"result": [1000, 0, 800, 720]}, "inside the source"),
            (3, {"zoom": 4.3}, "zoom"), (3, {"offset": -1}, "approach"),
            (4, {"offset": -1}, "precede"), (5, {"dur": 0}, "dur"),
            (5, {"dur": 72}, "outside fixed node"),
        ):
            with self.subTest(patch=patch):
                data = plan()
                clip(data)["events"][index].update(patch)
                with self.assertRaisesRegex(ValueError, issue):
                    compile_plan(data)

    def test_check_only_and_no_clobber(self):
        with tempfile.TemporaryDirectory() as folder:
            src = Path(folder) / "MOTION_PLAN.json"
            out = Path(folder) / "render" / "动作.json"
            src.write_text(json.dumps(plan()), encoding="utf-8")

            def run(*args):
                return subprocess.run([sys.executable, "-B", str(ROOT / "tools/screen_motion.py"),
                                       str(src), *args], cwd=folder, capture_output=True, text=True)

            self.assertEqual(run().returncode, 0)
            self.assertEqual(list(Path(folder).iterdir()), [src])
            self.assertEqual(run("--out", str(out)).returncode, 0)
            self.assertEqual(json.loads(out.read_text(encoding="utf-8")), compile_plan(plan()))
            out.write_text("existing", encoding="utf-8")
            self.assertNotEqual(run("--out", str(out)).returncode, 0)
            self.assertEqual(out.read_text(encoding="utf-8"), "existing")
            self.assertNotEqual(run("--out", str(src)).returncode, 0)
            self.assertEqual(json.loads(src.read_text(encoding="utf-8")), plan())


if __name__ == "__main__":
    unittest.main()
