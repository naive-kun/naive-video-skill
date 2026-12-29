"""The offline builder can be tested without shipping or installing Three.js."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


BUILD = Path(__file__).resolve().parents[1] / "examples" / "desk-3d" / "build.py"


class DeskBuilderTest(unittest.TestCase):
    def test_standalone_page_and_input_boundaries(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            page = root / "示范.html"
            command = [sys.executable, str(BUILD), "--three", str(root), "--out", str(page)]

            def invoke(*args):
                return subprocess.run(command + list(args), cwd=root, check=False,
                                      capture_output=True, encoding="utf-8")

            info = root / "package.json"
            info.write_text('{"name":"three","version":"0.0.0"}')
            self.assertNotEqual(invoke().returncode, 0)
            self.assertFalse(page.exists())
            info.write_text(json.dumps({"name": "three", "version": "0.180.0"}))
            for filename in ("build/three.module.min.js", "build/three.core.min.js",
                             "examples/jsm/geometries/RoundedBoxGeometry.js",
                             "examples/jsm/environments/RoomEnvironment.js", "LICENSE"):
                path = root / filename
                path.parent.mkdir(exist_ok=True, parents=True)
                path.write_text("// local test stub", encoding="utf-8")
            for invalid in [("--shot", "R17"), ("--paper", "123456789"), ("--left", " ")]:
                self.assertNotEqual(invoke(*invalid).returncode, 0)
                self.assertFalse(page.exists())

            made = invoke("--shot", "R15", "--paper", "出货单", "--left", "</test>")
            self.assertEqual(made.returncode, 0, made.stderr)
            source = page.read_text(encoding="utf-8")
            self.assertNotIn("</test>", source)
            self.assertNotIn(str(root), source)
            self.assertIn("出货单", source)
            self.assertIn("connect-src 'none'", source)
            self.assertIn("data:text/javascript;base64,", source)
            for token in ("__IMPORTS__", "__CONFIG__", "__SCENE__"):
                self.assertNotIn(token, source)
            self.assertNotEqual(invoke().returncode, 0)
            self.assertEqual(page.read_text(encoding="utf-8"), source)


if __name__ == "__main__":
    unittest.main()
