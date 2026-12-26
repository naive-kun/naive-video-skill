"""Fast coverage for the student flow. Never download or touch a user's install."""
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import classroom
import student


class ClassroomTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name) / "学生 练习"
        self.root.mkdir()

    def plan(self, events):
        plan = self.root / "input.json"
        plan.write_text(json.dumps({"events": events}), encoding="utf-8")
        return classroom.load_plan(plan, 45, 20, self.root)

    def run_setup(self, *extra):
        user = str(self.root)
        return subprocess.run([sys.executable, "-B", str(ROOT/"tools/student.py"), "install", *extra],
                              env={**os.environ,"HOME":user,"USERPROFILE":user,"PYTHONUTF8":"1"},
                              capture_output=True, encoding="utf-8")

    def test_install_reopen_upgrade(self):
        old = self.root/".codex/skills"/student.NAME
        old.mkdir(parents=True)
        (old/"SKILL.md").write_text("old", encoding="utf-8")
        install = self.run_setup()
        self.assertNotEqual(install.returncode, 0)
        self.assertEqual((old/"SKILL.md").read_text(), "old")
        updated = self.run_setup("--upgrade")
        self.assertEqual(updated.returncode, 0, updated.stdout + updated.stderr)
        target = self.root/".agents/skills"/student.NAME
        self.assertEqual(list(target.rglob("SKILL.md")), [target/"SKILL.md"])
        self.assertFalse(target.is_symlink())
        self.assertEqual((target/"VERSION").read_text().strip(), student.VERSION)
        self.assertTrue((target/"examples/effects.html").is_file())
        self.assertTrue((target/"examples/gallery/index.html").is_file())
        subprocess.run([sys.executable, "-B", str(target/"tools/gallery.py"), "--check"],
                       cwd=self.root, check=True)
        self.assertEqual((target/"examples/gallery/data.js").read_bytes(),
                         (ROOT/"examples/gallery/data.js").read_bytes())
        self.assertTrue((target/"templates/classroom.html").is_file())
        self.assertFalse((target/".git").exists())
        self.assertFalse(old.exists())
        self.assertEqual(next((self.root/".naive-video/backups").rglob("SKILL.md")).read_text(), "old")

    def test_missing_node_is_blocker(self):
        def resolve(cmd):
            return None if cmd == "node" else "stub"
        with mock.patch.object(student.shutil, "which", side_effect=resolve), \
             mock.patch.object(student.subprocess, "run", return_value=mock.Mock(returncode=0)):
            self.assertEqual(student.prerequisites(), ["node"])

    def test_browser_override_is_preserved(self):
        with mock.patch.dict(os.environ, {"HYPERFRAMES_BROWSER_PATH": "explicit-browser"}):
            env = student.browser_environment()
            self.assertEqual(env["HYPERFRAMES_BROWSER_PATH"], "explicit-browser")
            self.assertIsNot(env, os.environ)

    def test_demo_valid_and_version_bound(self):
        spec = classroom.load_plan(classroom.DEMO, 10, 10, self.root)
        self.assertEqual(len(spec["events"]), len(classroom.DEMO_TEXT))
        self.assertEqual(spec["events"][0]["type"], "rain")
        self.assertEqual(student.VERSION,json.loads((ROOT/"templates/state.template.json").read_text())["skill_version"])

    def test_plan_never_reads_assets_after_sample(self):
        data = self.plan([{"type":"punch","start":19,"end":22},
                          {"type":"evidence","start":22,"end":24,"title":"稍后","images":["later.png"]}])
        self.assertEqual(data["events"],[{"type":"punch","start":19,"end":20,"zoom":1.065}])

    def test_bad_plans_rejected(self):
        for events in [
            [{"type":"punch","start":0,"end":2,"zoom":2}],
            [{"type":"count","start":0,"end":1,"title":"Bad","value":True}],
            [{"type":"behind","start":0,"end":2,"items":["one"]}],
            [{"type":"rain","start":0,"end":2,"items":["A","B"],"images":["a.png"]}],
            [{"type":"punch","start":0,"end":float("nan")}],
            [{"type":"punch","start":0,"end":2},{"type":"punch","start":1,"end":3}],
        ]:
            with self.subTest(events=events), self.assertRaises(ValueError):
                self.plan(events)

    def test_no_external_image(self):
        (self.root.parent/"outside.png").write_bytes(b"private")
        for name in ("../outside.png", "https://example.test/a.jpg", "x.svg"):
            with self.assertRaises(ValueError):
                self.plan([{"type":"evidence","title":"Test","start":0,"end":3,"images":[name]}])
        self.assertFalse(list(self.root.glob("art-*")))

    def test_srt_overlap(self):
        source = self.root/"口播.srt"
        source.write_text("1\n00:00:00,000 --> 00:00:02,000\nOK\n\n2\n00:00:01,000 --> 00:00:04,000\nB\n",encoding="utf-8")
        with self.assertRaises(ValueError):
            classroom.captions(source,10,10,True)

    def test_text_is_data(self):
        (self.root/"font-src/files").mkdir(parents=True)
        for name in ("index.css", "LICENSE"):
            (self.root/"font-src"/name).touch()
        js = self.root/"lib.js"
        js.touch()
        spec = {"width":1280,"height":720,"duration":10,"fps":"30/1","captions":[[0,1,"</script><img>"]]}
        with mock.patch.object(classroom,"FONT",self.root/"font-src"),mock.patch.object(classroom,"GSAP",js):
            classroom.stage_files(self.root, spec, None)
        body = (self.root/"index.html").read_text(encoding="utf-8")
        self.assertNotIn("</script><img>",body)
        self.assertNotIn("{{",body)


if __name__ == "__main__":
    unittest.main()
