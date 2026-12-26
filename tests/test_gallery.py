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
        for count in ("28 条", "124 张", "150 个"):
            self.assertIn(count, result.stdout)
        result = self.run_cli("v03", "P001", "R01", "R10", "P150")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertLess(result.stdout.index("[V03]"), result.stdout.index("[P001]"))
        self.assertIn("[R01]", result.stdout)
        self.assertIn("motion_field.js", result.stdout)
        self.assertIn("[P150]", result.stdout)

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
