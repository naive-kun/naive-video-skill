import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tools'))
import shotcraft_default_plan as defaults
from screen_build import compile_asset


class ScreenBuildTest(unittest.TestCase):
    def test_plan_fingerprint_protection(self):
        with tempfile.TemporaryDirectory() as tmp:
            plan = Path(tmp)/'plan.json'
            data = json.loads((ROOT/'examples/screen-motion/MOTION_PLAN.json').read_text(encoding='utf-8'))
            data['nodes'][0]['screen_motion']['events'][0]['text'] = '</script>'
            plan.write_text(json.dumps(data))
            dest = Path(tmp)/'v1.js'
            def call(action):
                return subprocess.run([sys.executable,'-B',str(ROOT/'tools/screen_build.py'),str(plan),action,str(dest)],capture_output=True)
            self.assertEqual(call('--out').returncode,0)
            self.assertEqual(call('--verify').returncode,0)
            self.assertNotIn('</script>',dest.read_text(encoding='utf-8'))
            before=dest.read_bytes()
            data['nodes'][0]['screen_motion']['events'][0]['text']='重新输入'
            plan.write_text(json.dumps(data))
            self.assertNotEqual(call('--verify').returncode,0)
            self.assertNotEqual(call('--out').returncode,0)
            self.assertEqual(before,dest.read_bytes())

    def test_native_screen_is_not_replaced_by_auto_reference(self):
        data = json.loads((ROOT/'examples/screen-motion/MOTION_PLAN.json').read_text(encoding='utf-8'))
        data['nodes']=data['nodes'][:1]
        data['nodes'][0]['end']=2
        card={'card':'test','densities':['balanced'],'semantic_tags':['process'],
              'native_recipe_ids':['timeline-lock'],'implementation':'gsap-adapted',
              'recommended_duration':[1,3]}
        mapping={'default_pack':{'cards':['test']},'cards':[card]}
        self.assertEqual(defaults.apply_defaults(data,mapping,1)[1],[])
        del data['nodes'][0]['screen_motion']
        self.assertEqual(len(defaults.apply_defaults(data,mapping,1)[1]),1)
