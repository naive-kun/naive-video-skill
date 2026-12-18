#!/usr/bin/env python3
"""Measure a final MP4 and write hash-bound delivery evidence. No stills/screenshots.

Requires local ffmpeg/ffprobe. Never renders, changes state, installs tools, or
manufactures layout approval. The caller supplies the real final-layout report.
"""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
from fractions import Fraction
import json
from pathlib import Path
import re
import subprocess
import sys

from final_delivery_check import collect_delivery_inputs, file_sha256, read_json, validate_report, validate_target


def resolve(project, value):
    path = Path(value).expanduser()
    return (path if path.is_absolute() else project / path).resolve()


def run(command):
    result = subprocess.run(command, capture_output=True, text=True)
    if result.returncode:
        raise ValueError(f"{command[0]} failed: {result.stderr[-2000:]}")
    return result.stdout


def probe(path):
    return json.loads(run([
        'ffprobe', '-v', 'error', '-count_packets', '-show_streams',
        '-show_format', '-of', 'json', str(path),
    ]))


def stream(info, kind):
    matches = [item for item in info['streams'] if item['codec_type'] == kind]
    if len(matches) != 1:
        raise ValueError(f"Expected one intended {kind} stream, got {len(matches)}; resolve mapping explicitly")
    return matches[0]


def audio_info(path, details, method):
    codec = ['-c:a', 'copy'] if method == 'packet_sha256' else ['-c:a', 'pcm_s32le']
    # No -ar or -ac: do not normalize a mismatch away.
    output = run(['ffmpeg', '-nostdin', '-v', 'error', '-i', str(path),
                  '-map', '0:a:0', *codec, '-f', 'hash', '-hash', 'sha256', '-'])
    digest = re.search(r'SHA256=([0-9a-f]{64})', output)
    if not digest:
        raise ValueError('Audio digest missing')
    return {
        'sha256': digest[1], 'packets': int(details['nb_read_packets']),
        'codec': details['codec_name'], 'sample_rate': int(details['sample_rate']),
        'channels': int(details['channels']), 'start_time': float(details['start_time']),
        'duration': float(details['duration']),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--project', required=True)
    parser.add_argument('--final', required=True)
    parser.add_argument('--layout', required=True, help='Measured final-layout-verification JSON')
    parser.add_argument('--report', default='qa/final-verification.json')
    parser.add_argument('--input', action='append', default=[], help='Additional dynamic CSS/JS or other local input beyond auto-discovered dependencies')
    parser.add_argument('--audio-method', choices=['packet_sha256', 'decoded_pcm_sha256'], default='packet_sha256')
    args = parser.parse_args()
    project = Path(args.project).expanduser().resolve()
    report_path = resolve(project, args.report)
    try:
        state = read_json(project / '.naive-video-state.json')
        target = state.get('export_target')
        validate_target(target)
        final = resolve(project, args.final)
        original = resolve(project, state['main_video'])
        timeline = resolve(project, state.get('working_video') or state['main_video'])
        audio_selector = state.get('master_audio')
        audio_reference = timeline if audio_selector in ('main_video', 'working_video') else resolve(project, audio_selector)
        layout_path = resolve(project, args.layout)
        layout_data = read_json(layout_path)
        discovered = collect_delivery_inputs(project, state)
        extra = sorted(set(discovered) | {resolve(project, path) for path in args.input}, key=str)
        protected = {final, original, timeline, audio_reference, layout_path, *extra,
                     project / '.naive-video-state.json'}
        if final in {original, timeline, audio_reference} or report_path in protected:
            raise ValueError('Output/report must not overwrite media, input evidence, or state')
        strategy = 'non_dom' if layout_data.get('strategy') == 'non_dom' else 'dom'
        composition = None
        if strategy == 'dom':
            composition = resolve(project, state['outputs']['final_project'])
            protected.add(composition)
            if report_path == composition:
                raise ValueError('Report must not overwrite composition')
        if report_path.suffix.lower() != '.json':
            raise ValueError('Report must be a separate JSON file')
        bindings = {path: {'path': str(path), 'sha256': file_sha256(path)} for path in protected}
        print('Checking final media, full decode, audio reference and layout evidence...', flush=True)
        source_info, final_info = probe(timeline), probe(final)
        audio_probe = source_info if audio_reference == timeline else probe(audio_reference)
        sv, fv = stream(source_info, 'video'), stream(final_info, 'video')
        sa = audio_info(audio_reference, stream(audio_probe, 'audio'), args.audio_method)
        fa = audio_info(final, stream(final_info, 'audio'), args.audio_method)
        decoded = subprocess.run([
            'ffmpeg', '-nostdin', '-v', 'error', '-xerror', '-progress', 'pipe:1',
            '-nostats', '-i', str(final), '-map', '0:v:0', '-map', '0:a:0',
            '-fps_mode', 'passthrough', '-f', 'null', '-',
        ], capture_output=True, text=True)
        counts = re.findall(r'^frame=(\d+)$', decoded.stdout, re.M)
        frames = int(counts[-1]) if counts else 0
        complete = decoded.returncode == 0 and 'progress=end' in decoded.stdout and not decoded.stderr.strip()
        video = {'width': int(fv['width']), 'height': int(fv['height']),
                 'fps': fv['r_frame_rate'], 'duration': float(fv['duration']), 'frame_count': frames}
        layout = {'strategy': strategy, 'report': bindings[layout_path]}
        if composition:
            layout['composition'] = bindings[composition]
        else:
            layout['reason'] = layout_data.get('reason', '')
        unchanged = all(file_sha256(path) == bound['sha256'] for path, bound in bindings.items())
        audio_keys = ['sha256', 'sample_rate', 'channels']
        if args.audio_method == 'packet_sha256':
            audio_keys += ['codec', 'packets']
        checks = {
            'resolution': (video['width'], video['height']) == (target['width'], target['height']),
            'frame_rate': Fraction(video['fps']) == Fraction(str(target['fps'])),
            'duration': abs(video['duration'] - target['duration']) <= .05 and abs(video['duration'] - float(sv['duration'])) <= .05,
            'master_audio': all(sa[key] == fa[key] for key in audio_keys) and all(abs(sa[key] - fa[key]) <= .05 for key in ('duration', 'start_time')),
            'complete_decode': complete and abs(frames - target['duration'] * float(Fraction(str(target['fps'])))) <= 1.01,
            'final_layout': layout_data.get('ok') is True,
            'inputs_bound': unchanged,
        }
        report = {
            'kind': 'final-delivery-verification', 'schema_version': '1.0',
            'ok': all(checks.values()), 'generated_at': datetime.now(timezone.utc).isoformat(),
            'final': bindings[final], 'main_video': bindings[original], 'timeline_base': bindings[timeline],
            'target': target, 'video': video,
            'timeline': {'width': int(sv['width']), 'height': int(sv['height']), 'duration': float(sv['duration'])},
            'audio': {'reference': bindings[audio_reference], 'method': args.audio_method, 'source': sa, 'final': fa},
            'decode': {'final_sha256': bindings[final]['sha256'], 'exit_code': decoded.returncode,
                       'completed': complete, 'video_frames': frames},
            'layout': layout, 'inputs': [bindings[path] for path in extra], 'checks': checks,
            'input_coverage': {
                'auto_discovered': [str(path) for path in discovered],
                'additional': [str(resolve(project, path)) for path in args.input],
                'scope': 'Declared caption/build paths, conventional caption files, EDIT_PLAN/DESIGN and direct local final-HTML media src only; dynamic CSS/JS and remote dependencies are not recursively inspected. Bind additional local dependencies with --input.',
            },
            'visual_review': 'not performed by this tool; no still images or screenshots generated',
        }
        # Validate the exact candidate, without advancing or editing actual state.
        candidate = dict(state, outputs=dict(state.get('outputs', {})))
        candidate['outputs']['final_video'] = str(final)
        # Do not hide a conflicting legacy final alias; the gate must reject it.
        errors = validate_report(project, candidate, report)
        report['ok'] = not errors and report['ok']
        report['errors'] = errors
        report_path.parent.mkdir(parents=True, exist_ok=True)
        report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(json.dumps({'ok': report['ok'], 'report': str(report_path), 'errors': errors}, ensure_ascii=False))
        return 0 if report['ok'] else 1
    except (OSError, ValueError, TypeError, KeyError, ZeroDivisionError) as exc:
        print(f'ERROR: {exc}', file=sys.stderr)
        return 1


if __name__ == '__main__':
    raise SystemExit(main())
