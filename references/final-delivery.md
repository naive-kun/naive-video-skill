# Final build and single-artifact delivery

Use for export, export repairs, or a reported missing/black layer. This is technical verification, not a mandatory screenshot workflow. Keep the approved design and timeline; repair only the failing layer.

## Before rendering

Record the requested target before measuring the final. Use the approved timeline-base duration and frame rate, not example constants:

```bash
python3 <skill_root>/tools/state.py --project <project_dir> export-target \
  --width <width> --height <height> --fps <fps_fraction> --duration <seconds>
python3 <skill_root>/tools/state.py --project <project_dir> output final_project <final_index_html>
```

Confirm original-quality media references in that final build, not just the preview. For browser compositions verify viewport, html/body, root and scaled design layers together. Scaling a child does not expand a fixed ancestor with `overflow:hidden`. Never fix an outer clipping bug by switching caption technology.

In the existing browser automation, load `tools/export_layout_check.js`, seek the **final** composition, wait for fonts/layout and call its exported function. It does not launch a browser, install dependencies or create images:

```js
const {checkExportLayout} = require('<skill_root>/tools/export_layout_check.js');
// htmlPath/htmlHash are the actual final HTML path and SHA256, computed by the host.
const snapshot = await page.evaluate(checkExportLayout, {
  width: targetWidth, height: targetHeight, root: '#root',
  containers: ['#designCanvas'], composition: {path: htmlPath, sha256: htmlHash},
  time: currentTime, phase: 'hold',
  required: [{selector: '#mainVideo', count: 1},
             {selector: '.active-caption', count: 1},
             {selector: '.active-evidence', count: 2}],
});
```

Selectors/counts must come from the current plan and active cue, not this illustrative example. Check all requested asset holding states, active subtitles, demo entry/exit, later semantic groups and speaker restoration, in forward and backward seek order. Save the helper result, or an aggregate `{kind:'final-layout-verification',schema_version:'1.0',ok, target:{width,height},composition:{path,sha256},snapshots:[...]}`, to `qa/final-layout.json`. Compute aggregate `ok` from every snapshot; never handwrite a pass.

Alongside an aggregate, record a `coverage` checklist that maps each requested insert/no-popup interval and representative active caption to the measured snapshot indexes in both seek directions. Include the plan path/hash. The current gate validates the snapshots supplied, not the completeness of the plan-to-snapshot mapping; the operator must check that coverage explicitly. Do not describe one passing snapshot as validation of every insert or proof that every HTML media reference uses an original-quality file.

Full containment is the holding-state default. During an intentional entrance/exit use `phase:'transition'` and an explicit `minVisibleRatio`; an internal speaker crop can declare `localClip:'#speakerMask'`. Neither exemption permits the root canvas to be clipped. DOM geometry does not prove aesthetic quality, lack of arbitrary occlusion, or successful video decoding; keep those limitations explicit.

A non-DOM/FFmpeg-only composition instead needs a measured `final-layout-verification` report with `strategy:'non_dom'`, a specific `reason`, final target size, final MP4 `{path,sha256}` and boolean checks `composition_bounds` and `inputs_original_quality`. Derive these from the actual filtergraph, source probes and output; this is not a bypass for a failing browser composition.

## Measure the actual final

Keep intermediates in `render/` or `qa/`. For a new render, use `final/` for the one intended delivery. For an existing approved master that passes the same checks, record its original path. Remux original master audio when possible. If demo audio is explicitly retained, preserve speech and create an approved full-length mixed reference first; do not compare the mix to unmixed speech and claim equality.

```bash
python3 <skill_root>/tools/verify_final.py --project <project_dir> \
  --final <final_mp4> --layout <project_dir>/qa/final-layout.json \
  --input <final_index_html> --input <current_srt> --input <current_csv> \
  --report <project_dir>/qa/final-verification.json
```

This runs local ffprobe, full decode and audio-content/timing checks, binds source/final/layout/input hashes, and validates the report contract. It neither renders nor changes state. Default audio verification is exact packet SHA256; `--audio-method decoded_pcm_sha256` supports identical decoded audio with a different lossless container/codec. It must not be used to disguise lossy or retimed audio differences.

Inputs are also discovered automatically from the existing project contract: `EDIT_PLAN.md`/`DESIGN.md`; the three standard caption files in project/source-adjacent `edit/`; registered `outputs.caption_srt`, `caption_csv`, `script_text`, `caption_text`, `transcript_json`, `final_project`, `edit_plan`, `design`; and direct local `video/audio/img/source src` references in the final HTML. A missing registered/local media file fails. Unrelated QA/logs/history are not scanned, and captionless projects need no invented subtitle files. Bind dynamic JS/CSS dependencies and other indirect assets with additional `--input` arguments; remote resources are not downloaded or verified automatically. Custom web-root/base-URL mappings must be resolved to the actual local files rather than guessing a pass.

Finish the plan/design before verification. Any later caption, media, HTML, plan or design change invalidates its old bound report and requires revalidation; do not edit those inputs after the gate just to add a delivery status. Put that status in QA/state/retro instead.

For an explicitly approved mix, register the full reference atomically:

```bash
python3 <skill_root>/tools/state.py --project <project_dir> audio-mix \
  --path <full_mixed_reference> --reason '<how speech and timeline remain preserved>' --approved
# Only when the intended audio policy has returned to the original timeline audio:
python3 <skill_root>/tools/state.py --project <project_dir> audio-original
```

`--approved` records authorization already obtained; it does not grant permission by itself. The command sets `master_audio`, `audio_policy:'approved_mix'` and dated `audio_mix_approval` together. Keep the reference so verification compares against the same approved audio, not an arbitrary new mix. Delivered projects must explicitly regress before changing audio. Default unmixed state remains `master_audio:'main_video'` or `'working_video'`; changing the working video clears stale mix approval.

Read the report: an exit code alone is not delivery. The tool checks current hashes again before writing and returns nonzero on failure. It generates no still images. An existing parameter-only report is not enough for the new gate; generate current evidence rather than filling missing fields with `true`.

## Mark complete and hand off one file

```bash
python3 <skill_root>/tools/state.py --project <project_dir> output final_video <final_mp4>
python3 <skill_root>/tools/state.py --project <project_dir> output final_verification <project_dir>/qa/final-verification.json
python3 <skill_root>/tools/state.py --project <project_dir> error --clear
python3 <skill_root>/tools/state.py --project <project_dir> stage final_ready
```

Legacy `outputs.final` remains readable. If both `final` and `final_video` exist they must resolve to the same file; update conflicting aliases explicitly, do not silently choose the newest modification time. `--force` does not skip delivery checks. Existing historical states are not batch-migrated; revalidate only when a new delivery transition is requested.

For a rejected final, first record the defect and explicitly regress to the last valid stage before changing its output/target. An export-only correction may preserve approval of unchanged design, but still needs fresh final-build and media verification. Keep old files recoverable, mark old QA conclusions as superseded, and present exactly one current final link. Never promote an intermediate render as a second creative version or silently delete history.

These gates reject missing, inconsistent and stale evidence; they do not certify an agent that fabricates measurements. Actual report generation and user acceptance remain distinct.
