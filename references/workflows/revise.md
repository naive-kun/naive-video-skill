# Naive Video Revise

Change the smallest responsible layer and preserve approved work.

Resolve `<skill_root>` by locating the installed `talking-head-video-pipeline/SKILL.md`; do not assume the user's current directory is the skill directory.

## Workflow

For [screen motion](../screen-motion.md), update the source event in the current plan and compile a fresh version. Compare the click and response frames against the approved clock. Never patch generated JS or silently move the next spoken cue.

1. Normalize each requested change as `time or range + object + current problem + target state`. Ask only for fields that cannot be inferred safely.
2. Restate the visible problem in one sentence.
3. Identify the responsible layer: caption, content logic, style, motion, asset timing, PiP/mask, preview playback, render, or final composition.
4. Read active `VIDEO_LESSONS.md` rules relevant to that layer.
5. Preserve every element the user liked or did not ask to change.
6. If the user says "return to the original", recover the original project source or committed baseline instead of approximating it from a later broken version.
7. Apply the minimum edit.
8. If grouping, takeaway, or accumulation changes, update and validate `CONTENT_LOGIC.json` before changing downstream motion.
9. If motion intent, timing, region, or density changes, update `MOTION_PLAN.json` and rerun `motion_plan_check.py` before rebuilding preview.
10. If the reference image or reference strength changes, regenerate `STYLE_REFERENCE.md` and only the derived style fields; preserve unrelated timing and media placement.
11. First check affected holding states and boundaries; use a short fragment when needed. If the user declines still-image checks, do not extract keyframes or screenshots. For export-only defects, validate the actual final build, not just its preview.
12. Visible revisions invalidate preview approval. Return state to `preview_ready` or the last passed stage.
13. Re-run only affected quality gates plus downstream gates.

## Feedback Handling

Write the explicit correction and observed failure as a project-scoped lesson; do not automatically turn it into a permanent preference. Mark the old failed delivery as superseded. If the user says the rule should apply in future, load the internal learn workflow after confirmation.

When a named style is requested, reuse that approved component implementation and record its reference/hash. Do not replace caption technology or approximate the style while fixing text/visibility. A request affecting an entire component family applies to every instance, not only the first timestamp.

## Completion

Report what changed, what was intentionally preserved, and the new preview or final path.
