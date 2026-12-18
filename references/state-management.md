# State Management

The project-local `.naive-video-state.json` lets a later task resume safely.

## Schema

Current schema: `1.0`.

Required top-level fields:

```json
{
  "schema_version": "1.0",
  "skill_version": "2.3.0",
  "project_name": "example-video",
  "stage": "initialized",
  "main_video": "<project-local-or-user-provided-path>",
  "working_video": null,
  "master_audio": "main_video",
  "preview_required": true,
  "approval": {
    "status": "pending",
    "approved_at": null,
    "preview_url": null
  },
  "style_profile": {},
  "profile": {
    "name": null,
    "path": null,
    "loaded": false,
    "rules_loaded": 0
  },
  "outputs": {},
  "last_error": null,
  "updated_at": "<ISO-8601>"
}
```

## Write Rules

- Update state atomically: write a temporary file, validate JSON, then replace.
- Never store API keys, transcript bodies, customer names, screenshot contents, or render logs in state.
- Keep user-supplied absolute paths only in the user's private project state. They must never be copied into this public skill repository.
- Preserve unknown fields during migration.
- Keep `main_video` as the immutable original. When the user approves a derived rough cut, store it in `working_video`, set `master_audio` to `working_video`, and use it for every downstream stage.
- Set `last_error` only for an unresolved blocker; clear it after the relevant gate passes.
- Use stage values from the root `SKILL.md` only.

## Approval Rules

- `pending`: no approved preview.
- `approved`: the linked preview version is approved.
- `skipped_by_user`: the user explicitly requested direct export.
- Any visible revision returns approval to `pending`.

`tools/state.py approval approved` advances `preview_ready` to `approved`. Recording `pending` after a visible revision returns downstream stages to `preview_ready`.

## Resume Rules

1. Read state.
2. Check that declared outputs still exist.
3. Run the gate for the declared stage.
4. If the gate fails, move only to the last verified stage.
5. Continue from the next incomplete stage.

Use `python3 tools/video_doctor.py --project <project_dir>` for a read-only consistency check.

Use `tools/state.py` for atomic updates instead of ad-hoc JSON string edits:

```bash
python3 tools/state.py --project <project_dir> show
python3 tools/state.py --project <project_dir> stage captions_ready
python3 tools/state.py --project <project_dir> approval approved --url <preview_url>
python3 tools/state.py --project <project_dir> output final <final_video>
python3 tools/state.py --project <project_dir> working-video <approved_rough_cut>
python3 tools/state.py --project <project_dir> audio-mix --path <full_mixed_reference> --reason '<authorized mix preserving speech and timing>' --approved
python3 tools/state.py --project <project_dir> audio-original
```

Stage regression requires `--force` and should be used only for a revision or a failed downstream gate.

New `final_ready` transitions additionally require `export_target` and a current `outputs.final_verification` report. See [final-delivery.md](final-delivery.md) for production commands, exact-master/mixed-master handling and the single-final rule. `--force` cannot bypass this gate. Historical state files remain readable and are not migrated merely by installing this update.

Post-delivery retrospectives do not add a production stage. Record `VIDEO_RETRO.md` as `outputs.retro` while leaving a completed project at `final_ready`.
