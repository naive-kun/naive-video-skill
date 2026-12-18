# Export Recipes

These are patterns, not mandatory commands. Adapt paths, codecs, and bitrates to the user's machine and target platform.

## Inspect Source

```bash
ffprobe -v error \
  -show_entries format=duration,size \
  -show_entries stream=index,codec_type,codec_name,width,height,r_frame_rate,duration,pix_fmt \
  -of json "<timeline_video>"
```

Resolve `<timeline_video>` to approved `working_video` when present, otherwise `main_video`. Never delete or overwrite `main_video`.

## Browser Preview Proxy

Use when the source video is HEVC, high bitrate, or stutters in browser preview.

```bash
ffmpeg -hide_banner -y \
  -i "<timeline_video>" \
  -vf "scale=1920:1080,fps=30,format=yuv420p" \
  -c:v libx264 -preset veryfast -crf 23 \
  -c:a aac -b:a 128k \
  "<work_dir>/assets/main-preview.mp4"
```

## Final From Full-Resolution Render And Original Audio

Use only when the rendered video is already at the requested final resolution. Do not upscale a low-resolution preview and call it a true high-resolution final.

```bash
ffmpeg -hide_banner -y \
  -i "<full_resolution_render.mp4>" \
  -i "<timeline_video>" \
  -map 0:v:0 -map 1:a:0 \
  -c copy -movflags +faststart \
  "<output_4k.mp4>"
```

This is a lossless remux when video and original audio codecs are already suitable. If encoding is required, explicitly choose the target/source frame rate and quality; never inherit a fixed 30fps or preview-quality example for a 60fps final. Keeping demo sound requires the approved mixed master as audio input, not replacing main speech with the demo track.

## Stable Overlay Pipeline

Keep an already approved, functioning render route. Consider this fallback when the motion renderer demonstrably cannot handle original-quality media, or when the approved project already uses this separation. A 4K/HEVC source alone is not a reason to change pipelines.

1. Render motion graphics as transparent overlay frames or a transparent MOV/WebM if supported.
2. Use the approved full-quality timeline video as input 0.
3. Overlay graphics on top.
4. Map original audio, or the approved full-length mixed reference when demo sound is retained alongside continuous speech.

Conceptual filter:

```text
[timeline_video][overlay_rgba] overlay=0:0:format=auto
```

This separation lets a motion renderer produce only graphics while ffmpeg decodes the full-quality base. Verify that the resulting composition preserves all approved layers and the intended master audio.

Do not add `-shortest` as a convenience when full master-audio preservation matters. Verify the intended timeline duration and audio packets instead of silently truncating one stream.

## Render Log Rule

Do not do this for long renders:

```bash
render-command | head -c 4000
```

That can terminate the render early. Instead:

```bash
render-command > render.log 2>&1
tail -n 40 render.log
```

If a render is progressing, keep waiting. Do not switch methods merely because the frame count advances slowly.
