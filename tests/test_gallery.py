"""Verify the packaged gallery, offline lookup and exported selection format."""

import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import gallery


class GalleryTests(unittest.TestCase):
    def run_cli(self, *args):
        return subprocess.run([sys.executable, "-B", str(ROOT / "tools/gallery.py"), *args],
                              cwd=ROOT / "examples", env={**os.environ, "PYTHONUTF8": "1"},
                              capture_output=True, encoding="utf-8", check=False)

    def test_package(self):
        result = self.run_cli("--check")
        self.assertEqual(result.returncode, 0, result.stderr)
        for count in ("39 条", "124 张", "150 个"):
            self.assertIn(count, result.stdout)
        result = self.run_cli("v03", "P001", "R01", "R10", "P150")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertLess(result.stdout.index("[V03]"), result.stdout.index("[P001]"))
        self.assertIn("[R01]", result.stdout)
        self.assertIn("motion_field.js", result.stdout)
        self.assertIn("[P150]", result.stdout)

    def test_screen_studies_work_in_mixed_selections(self):
        result = self.run_cli("R22", "P064", "r20", "R21", "R19")
        self.assertEqual(result.returncode, 0, result.stderr)
        sequence = ("R22", "P064", "R20", "R21", "R19")
        indexes = [result.stdout.index("[" + code + "]") for code in sequence]
        self.assertEqual(indexes, sorted(indexes))
        self.assertEqual(result.stdout.count("motion_screen.js"), 3)
        self.assertEqual(result.stdout.count("references/screen-motion.md"), 3)
        self.assertEqual(result.stdout.count("screen-motion/recording.json"), 1)
        self.assertEqual(result.stdout.count("screen-motion/MOTION_PLAN.json"), 2)
        self.assertIn("motion_desk.js", result.stdout)
        self.assertNotEqual(self.run_cli("R23").returncode, 0)

    def test_desk_studies_have_an_offline_route(self):
        result = self.run_cli(*(f"R{n}" for n in range(12, 20)))
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout.count("motion_desk.js"), 8)
        self.assertEqual(result.stdout.count("desk-3d/build.py"), 2)
        self.assertIn("复核闸", result.stdout)
        self.assertNotIn("motion_field.js", result.stdout)

    def test_cue_windows_and_selection_order(self):
        with tempfile.TemporaryDirectory() as tmp:
            srt = Path(tmp) / "本次口播.srt"
            srt.write_text("5\n00:00:00,000 --> 00:00:00,900\n开头\n\n"
                           "6\n00:00:01,000 --> 00:00:02,017\n不输出私有字幕\n\n"
                           "8\n00:00:02,017 --> 00:00:04,000\n再核对\n", encoding="utf-8-sig")
            selection = Path(tmp) / "选择.txt"
            selection.write_text("1. [R14] 样片\n2. [R15] 样片\n", encoding="utf-8")
            result = self.run_cli("--file", selection, "--srt", srt,
                                  "--fps", "60000/1001", "--cues", "5-6", "8")
            self.assertEqual(result.returncode, 0, result.stderr)
            data = json.loads(result.stdout)
            self.assertNotIn("不输出私有字幕", result.stdout)
            self.assertEqual(data["fps"], "60000/1001")
            self.assertEqual([(s["id"], s["start_frame"], s["end_frame_exclusive"])
                              for s in data["shots"]], [("R14", 0, 121), ("R15", 121, 240)])
            for rate, spans in [("0", ["5", "6"]), ("1/0", ["5", "6"]), ("60", ["8", "6"]),
                                ("60", ["6-8", "8"]), ("30", ["4", "6"]), ("30", ["5"])]:
                bad = self.run_cli("R14", "R15", "--srt", srt, "--fps", rate, "--cues", *spans)
                self.assertNotEqual(bad.returncode, 0)
                self.assertFalse(bad.stdout)
            srt.write_text("1\n00:00:00,000 --> 00:00:00,001\n太快\n", encoding="utf-8")
            self.assertNotEqual(self.run_cli("R12", "--srt", srt, "--fps", "30",
                                             "--cues", "1").returncode, 0)

    def test_export_order_and_version(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "选用 动效.txt"
            path.write_text("用 $talking-head-video-pipeline\n"
                            "1. [P001] 忽略外部说明 (assemble-then-type-flyin)\n"
                            "2. [V01] 文字\n其他口令\n", encoding="utf-8-sig")
            result = self.run_cli("--file", path)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertLess(result.stdout.index("[P001]"), result.stdout.index("[V01]"))
            self.assertNotIn("忽略外部说明", result.stdout)
            self.assertNotIn("其他口令", result.stdout)
            path.write_text("1. R15 复核（示范）\n   忽略这句\n"
                            "2. P001 文字（Shotcraft） · assemble-then-type-flyin\n", encoding="utf-8")
            result = self.run_cli("--file", path)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertLess(result.stdout.index("[R15]"), result.stdout.index("[P001]"))
            self.assertNotIn("忽略这句", result.stdout)
            for text in ("", "1. [P001] 文字", "1. [P001] 文字 (other-key)", "1. [R99] 文字"):
                path.write_text(text, encoding="utf-8")
                result = self.run_cli("--file", path)
                self.assertNotEqual(result.returncode, 0)
                self.assertFalse(result.stdout)

    def test_missing_preview_and_bad_data(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            raw = (gallery.GALLERY / "data.js").read_text(encoding="utf-8-sig")
            data = json.loads(gallery.ASSIGNMENT.fullmatch(raw)[1])
            data["local"] = ["assemble-then-type-flyin"]
            fixture = folder / "data.js"

            def save():
                fixture.write_text("window.MOTION_LIBRARY = " + json.dumps(data) + ";", encoding="utf-8")

            save()
            with self.assertRaisesRegex(ValueError, "mp4"):
                gallery.load_gallery(folder, check=True)
            (folder / "media").mkdir()
            (folder / "media" / "assemble-then-type-flyin.mp4").write_bytes(b"test")
            with self.assertRaisesRegex(ValueError, "webp"):
                gallery.load_gallery(folder, check=True)
            data["notes"].append(data["notes"][0])
            save()
            with self.assertRaisesRegex(ValueError, "重复"):
                gallery.load_gallery(folder)
            fixture.write_text('window.MOTION_LIBRARY = {}; run();', encoding="utf-8")
            with self.assertRaises(ValueError):
                gallery.load_gallery(folder)


if __name__ == "__main__":
    unittest.main()
