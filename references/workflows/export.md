# Naive Video Export

Render the approved composition with original-quality media and master audio.

Resolve `<skill_root>` by locating the installed `talking-head-video-pipeline/SKILL.md`; do not assume the user's current directory is the skill directory.

## Preconditions

If the composition uses [screen motion](../screen-motion.md), verify the referenced JS against its plan before export. Recheck framing on the full-resolution layer with the source aspect ratio preserved. Stale motion data requires a fresh preview. Do not replace approved footage, audio or captions.

1. Read state and G4 approval.
2. If approval is pending, stop and request preview confirmation unless state records `skipped_by_user`.
3. Re-run G0 and confirm the original `main_video` still exists. Resolve the timeline base as `working_video` when present, otherwise `main_video`.
4. Determine final target resolution from the request or source; do not infer true 4K from a 1080p proxy.
5. Read `references/final-delivery.md`, record `export_target`, and validate the actual final build at its requested viewport and ancestor bounds before rendering.

## Reuse an approved master

If the approved local file already meets the target and the user does not need a separate output, verify that exact path in place. Confirm its source, timing, captions, layers, original or approved audio and current approval. Bind the actual build and layout and run the same final verification before recording `final_video`. Do not copy, rename, re-encode or replace a file just to change its delivery status. A proxy, stale build, review watermark or changed edit requires a new render.

## Stable Strategy

Preserve the already approved and verified render route. Do not switch caption technology or composition pipelines merely because the target is 4K or the source codec is HEVC/Main10. Fix a known layout fault in the current route first.

When the current renderer cannot reliably decode original-quality media, a tested fallback is:

1. Render transparent motion overlays at final resolution.
2. Use the approved full-quality timeline base (`working_video` after rough cutting, otherwise `main_video`) as the ffmpeg base.
3. Composite inserted demos and overlays at their timeline positions.
4. Map audio from that same intended timeline base, or the full-length approved mixed master when secondary demo audio was authorized.

Use the fallback only after identifying the actual limitation; recheck final layout and seek behavior without redesigning approved components. Read `references/export-recipes.md`.

## Rendering

- Write long render output to a log file.
- Poll progress without killing the process.
- If frames advance, wait.
- Resume only when the renderer supports a safe resume contract.
- Replace damaged partial output only after the full rerender starts successfully.
- Set state to `rendering` with output path and log path.

## Final Gate

Verify with `ffprobe`:

- file exists and is non-empty
- duration
- resolution
- frame rate
- video codec
- audio codec and stream presence
- intended timeline-base audio packet count or equivalent synchronization evidence

Run `tools/verify_final.py` with the actual final-layout report and current caption/build inputs. Set `final_ready` only after the hash-bound G5 gate passes. If still-image review was declined, do not restore it automatically; complete DOM/seek, decode and audio checks without images.

## Completion

Return one current final file path, duration, resolution, and audio confirmation. Put new intermediate renders outside the delivery folder. Keep rejected files recoverable but clearly superseded; do not make the user choose among them. State honestly which checks were performed.

## Optional publishing handoff

When publishing materials are requested, keep one link to the approved file. Pair the title with a description grounded in the actual recording, a concrete audience question and optional chapters from the final timeline. Keep the source, scope of any claim and required disclosures with the draft. Never infer publication from a completed export.

For a creator-designated cover workflow, follow the authorized destination and confirmed image references. Send only the necessary, permitted brief. Check for an existing request before retrying. Distinguish a submitted request, a generated result and a file actually retrieved. When a second aspect ratio is requested, preserve the selected subject and title where possible, then check both files, lettering, aspect ratios, crop safety and privacy. Keep personal destinations, portraits and project examples outside a shared skill.
