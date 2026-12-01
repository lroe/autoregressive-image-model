# NVIDIA's Image Model — live preview

A 9:45 word-synced explainer about NVIDIA's Nemotron-Labs-Image-30B-A3B:
autoregressive image generation, the 196,560-token vocabulary, and the catch
in NVIDIA's own results table.

**No MP4 was rendered.** The deliverable is the localhost preview.

## Run it

```bash
cd "/home/jeevankumar/Videos/nvidia image model"
./start.sh
# http://localhost:4176/
```

If the port is busy, `PORT=4177 ./start.sh`. The shared engine server supplies
`/engine/*` (including the review panel) and Range requests for the WAV. The
public GitHub repo is render-ready; the local `start.sh` expects the shared
`VIDEO-ENGINE` folder. In Colab the notebook uses a plain static server in
capture mode.

## Render on Colab

Open **[`render_2k_colab.ipynb` in Google Colab](https://colab.research.google.com/github/lroe/autoregressive-image-model/blob/main/render_2k_colab.ipynb)**.

1. **Drive access first** — the first executable cell mounts Google Drive. No
   Drive write happens until you approve the OAuth prompt.
2. Clones the latest `https://github.com/lroe/autoregressive-image-model`.
3. Installs Chromium/Playwright and starts a local capture server.
4. Renders at **2560×1440, 30 fps** in 20-second chunks.
5. Streams a live frame/chunk/fps/ETA bar and writes `progress.json` and
   `render_state.json` to Drive.
6. Muxes `audio_mix.wav` and stores the final 2K MP4 at
   `MyDrive/autoregressive_image_model_2k/autoregressive_image_model_2k.mp4`.
   `--resume` skips finished chunks after a disconnect.

The notebook and repo do not contain `skill.md`.

Controls: `space` play/pause · `←/→` seek 5s · `J/L` seek 10s · `F` fullscreen ·
`S/B` next/previous scene · `M` mute. Drag the scrubber to seek. In portrait,
a rotate hint appears above the frame.

## What is on screen

- 1920×1080 design grid; 2560×1440 internal master (up to 3840×2160 in capture
  with `scale=2`).
- 40 scenes, 585.39s, 40 scene boundaries with no gaps.
- Narration-first preview mix: the supplied voice from `audio.wav`, a quiet
  CC0 ambient bed, and 78 sparse SFX cues in `audio_mix.wav`. The raw narration
  is still available with `?narration=1`.
- 24 kHz mono; final mix **-14.9 LUFS / -1.4 dBTP**; the voice stays on top.
- Local Space Grotesk + Inter woff2. Catppuccin Mocha palette.
- One flat `#1E1E2E` background, cached at the output pixel size. No grain,
  dither, gradients, glow, vignette, or shadows.
- Every number traces to the narration or the supplied visual guide/paper.

## Stills and QA

Capture a clean still (player chrome hidden) at 2K:

```
/preview/?capture=1&t=330&scale=1.333
```

4K still:

```
/preview/?capture=1&t=330&scale=2
```

The still/QA tools are local development helpers (not required for the Colab
render and not part of the render repo):

```bash
PORT=4176 node tools/shot.mjs 0 127 330 580
PORT=4176 node tools/contact.mjs   # contact/sheet-start.png, contact/sheet-mid.png
PORT=4176 node tools/qa.mjs        # sweep, frame time, background, audio, mobile
```

`tools/qa.mjs` last reported: 1,171 sweep samples, 0 errors; 0 timeline gaps;
2560×1440 and 3840×2160 canvases; background sampled at `#1E1E2E` in all
corners; audio play/seek at 0/300/580 working; portrait mobile player fits.
Steady-state draw time is ~0.1–2.0ms per scene at 2K after warm-up
(median; a few headless-software first-frame spikes are one-off).

## Sound pass (opt-in)

The skill makes sound design opt-in, so this is a deliberate extra pass:

- `assets/audio/sfx_cues.json` — 78 cues generated from the aligned narration.
- `assets/audio/sfx_spotting_sheet.md` — human cue sheet with frames.
- `assets/audio/bgm/` — four CC0 ambient loops; 2 s crossfades at loop and
  section seams; 6 dB duck under speech.
- `assets/audio/sfx/` — CC0 transition layers + locally generated earshot
  palette; peaks around -20 to -24 dBFS.
- `audio/prepare.py` and `audio/mix.py` — reproducible voice/BGM/SFX prep and
  master. `audio/mix_report.json` holds the measured levels.
- Credits: `assets/audio/CREDITS.md`.

`audio_mix.wav` is 585.39s, 24 kHz mono PCM. `audio.wav` is untouched.

## Sources

- `narration.txt` — the exact spoken script.
- `visual_guide (1).txt` — the supplied storyboard and source notes.
- `audio.wav` — supplied narration, 585.39s, 24 kHz mono; untouched.
- `audio_mix.wav` — the preview mix with the opt-in bed and SFX.
- `assets/audio/CREDITS.md` — every CC0 source and the earshot palette.
- `preview/js/data/timeline.js` — faster-whisper small.en word timings aligned
  to the script (similarity 0.963).
- Paper: arXiv 2611.31358 · NVIDIA Nemotron-Labs-Image-30B-A3B.
- Visual credit: the 50-step and 15-step astronaut-on-horse images in
  `fifty-steps` are from the Hugging Face Diffusers blog,
  https://huggingface.co/blog/stable_diffusion (credited on screen).

## Layout

```
audio.wav
audio_mix.wav
audio/                 prepare.py, mix.py, voice_norm, stems, mix_report
assets/audio/          bgm, sfx, sfx_24k, cues, spotting sheet, credits
voiceover / visual guide / timeline bundle
preview/
  index.html, style.css, server.mjs
  public/fonts/
  js/kit.js            drawing system, flat Catppuccin palette, 2K backdrop
  js/app.js            audio clock, 2K sizing, capture, seek, review hooks
  js/scenes/           one_hook ... eight_close (40 scenes)
  js/data/timeline.js
render/render-2k.mjs   2K frame renderer, chunks, Drive progress, mux
render_2k_colab.ipynb  Drive access, clone, install, render, verify
tools/                 local-only dev QA; not in the render repo
review/                local review notes; not for commit
start.sh
```

The palette lives in `preview/js/kit.js` (`C`). The engine skill was updated to
Catppuccin Mocha in `VIDEO-ENGINE/skill.md`. The preview loads
`audio_mix.wav` by default; add `?narration=1` to A/B the clean voice.
