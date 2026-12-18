"""Real local-media integration; skips only when FFmpeg tools are unavailable."""
import copy
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

TOOLS = Path(__file__).resolve().parents[1] / 'tools'
sys.path.insert(0, str(TOOLS))
from final_delivery_check import file_sha256, check_final_delivery


@unittest.skipUnless(shutil.which('ffmpeg') and shutil.which('ffprobe'), 'local FFmpeg required')
class MediaVerificationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory()
        cls.root = Path(cls.temp.name)
        cls.source = cls.root / 'source.mp4'
        subprocess.run([
            'ffmpeg', '-nostdin', '-v', 'error', '-f', 'lavfi', '-i',
            'testsrc2=size=320x180:rate=30:duration=1', '-f', 'lavfi', '-i',
            'sine=frequency=700:sample_rate=48000:duration=1',
            '-c:v', 'libx264', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p',
            '-c:a', 'aac', str(cls.source),
        ], check=True, capture_output=True)

    @classmethod
    def tearDownClass(cls):
        cls.temp.cleanup()

    def setUp(self):
        self.case = tempfile.TemporaryDirectory(dir=self.root)
        self.addCleanup(self.case.cleanup)
        self.project = Path(self.case.name)
        shutil.copy2(self.source, self.project / 'source.mp4')
        shutil.copy2(self.source, self.project / 'final.mp4')
        self.state = {
            'stage': 'rendering', 'main_video': 'source.mp4', 'master_audio': 'main_video',
            'approval': {'status': 'approved', 'approved_at': '2026-01-01T00:00:00+00:00'},
            'export_target': {'width': 320, 'height': 180, 'fps': '30/1', 'duration': 1.0},
            'outputs': {'final_video': 'final.mp4', 'final_verification': 'qa/final-verification.json'},
        }
        # The test's actual composition is an identity file copy, not a DOM render.
        self.layout = {
            'kind': 'final-layout-verification', 'schema_version': '1.0',
            'ok': True, 'strategy': 'non_dom', 'reason': 'Identity copy of full source at original bounds',
            'target': {'width': 320, 'height': 180},
            'final': {'path': 'final.mp4', 'sha256': file_sha256(self.project / 'final.mp4')},
            'checks': {'composition_bounds': True, 'inputs_original_quality': True},
        }
        self.write('layout.json', self.layout)
        self.write('.naive-video-state.json', self.state)

    def write(self, name, value):
        (self.project / name).write_text(json.dumps(value))

    def verify(self):
        before = (self.project / '.naive-video-state.json').read_bytes()
        result = subprocess.run([
            sys.executable, str(TOOLS / 'verify_final.py'), '--project', str(self.project),
            '--final', 'final.mp4', '--layout', 'layout.json',
        ], capture_output=True, text=True)
        self.assertEqual(before, (self.project / '.naive-video-state.json').read_bytes())
        return result

    def test_real_mp4_passes_then_changed_file_fails_gate(self):
        result = self.verify()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        report = json.loads((self.project / 'qa/final-verification.json').read_text())
        self.assertEqual(report['decode']['video_frames'], 30)
        self.assertEqual(check_final_delivery(self.project), [])
        with (self.project / 'final.mp4').open('ab') as stream:
            stream.write(b'changed')
        self.assertTrue(check_final_delivery(self.project))

    def test_failed_layout_is_not_laundered_by_valid_media(self):
        self.layout['ok'] = False
        self.layout['checks']['composition_bounds'] = False
        self.write('layout.json', self.layout)
        result = self.verify()
        self.assertNotEqual(result.returncode, 0)
        self.assertFalse(json.loads((self.project / 'qa/final-verification.json').read_text())['ok'])

    def test_report_cannot_overwrite_input(self):
        before = (self.project / 'source.mp4').read_bytes()
        result = subprocess.run([
            sys.executable, str(TOOLS / 'verify_final.py'), '--project', str(self.project),
            '--final', 'final.mp4', '--layout', 'layout.json', '--report', 'source.mp4',
        ], capture_output=True, text=True)
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual(before, (self.project / 'source.mp4').read_bytes())

    def test_invalid_media_cannot_generate_pass(self):
        (self.project / 'final.mp4').write_bytes(b'not a video')
        self.assertNotEqual(self.verify().returncode, 0)
        self.assertFalse((self.project / 'qa/final-verification.json').exists())

    def test_auto_inputs_bind_registered_and_standard_captions_without_flag(self):
        (self.project / 'edit').mkdir()
        names = ['edit/script-aligned.srt', 'edit/caption-table.csv', 'edit/script-text.txt',
                 'approved-captions.srt', 'EDIT_PLAN.md', 'DESIGN.md']
        for name in names:
            (self.project / name).write_text('current approved input')
        self.state['outputs']['caption_srt'] = 'approved-captions.srt'
        self.write('.naive-video-state.json', self.state)
        result = self.verify()  # Deliberately no --input arguments.
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        report = json.loads((self.project / 'qa/final-verification.json').read_text())
        bound = {Path(item['path']).resolve() for item in report['inputs']}
        self.assertEqual(bound, {(self.project / name).resolve() for name in names})
        self.assertEqual(check_final_delivery(self.project), [])
        (self.project / 'approved-captions.srt').write_text('later caption correction')
        self.assertTrue(check_final_delivery(self.project))

    def test_auto_final_html_and_direct_local_media_are_bound(self):
        (self.project / 'composition.html').write_text(
            '<video src="source.mp4?revision=2#t=0"></video>'
            '<img src="https://example.invalid/remote.png">')
        self.state['outputs']['final_project'] = 'composition.html'
        self.write('.naive-video-state.json', self.state)
        result = self.verify()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        report = json.loads((self.project / 'qa/final-verification.json').read_text())
        names = {Path(item['path']).name for item in report['inputs']}
        self.assertEqual(names, {'composition.html', 'source.mp4'})

    def test_missing_local_html_reference_fails(self):
        (self.project / 'composition.html').write_text('<video src="missing.mp4?version=1"></video>')
        self.state['outputs']['final_project'] = 'composition.html'
        self.write('.naive-video-state.json', self.state)
        result = self.verify()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('missing.mp4', result.stderr)
        self.assertFalse((self.project / 'qa/final-verification.json').exists())

    def test_no_captions_does_not_require_invented_files(self):
        result = self.verify()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        report = json.loads((self.project / 'qa/final-verification.json').read_text())
        self.assertEqual(report['inputs'], [])
        self.assertEqual(check_final_delivery(self.project), [])


if __name__ == '__main__':
    unittest.main()
