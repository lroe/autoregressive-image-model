#!/usr/bin/env python3
"""Prepare voice, CC0 BGM and the SFX palette at 24 kHz mono."""
from __future__ import annotations
import json, pathlib, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 24000
BGM = ROOT / "assets/audio/bgm"
BGM_PREP = ROOT / "assets/audio/bgm_prepared"
SFX = ROOT / "assets/audio/sfx"
SFX_PREP = ROOT / "assets/audio/sfx_24k"
AUDIO = ROOT / "audio"


def run(cmd):
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(f"cmd failed: {' '.join(cmd)}\n{p.stderr[-3000:]}")
    return p.stderr


def measure_loudnorm(src):
    err = run([
        "ffmpeg", "-hide_banner", "-nostats", "-i", str(src), "-af",
        "loudnorm=I=-14:TP=-1:LRA=7:print_format=json", "-f", "null", "-",
    ])
    m = re.search(r"\{[^{}]*\"input_i\"[\s\S]*?\}", err)
    if not m:
        raise SystemExit("loudnorm measurement not found")
    return json.loads(m.group(0))


def normalize_voice():
    AUDIO.mkdir(exist_ok=True)
    src = ROOT / "audio.wav"
    m = measure_loudnorm(src)
    af = (
        "loudnorm=I=-14:TP=-1:LRA=7:"
        f"measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
        f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:"
        f"offset={m['target_offset']}:linear=true,"
        "aresample=24000"
    )
    run([
        "ffmpeg", "-v", "error", "-y", "-i", str(src), "-af", af,
        "-ac", "1", "-c:a", "pcm_s16le", str(AUDIO / "voice_norm.wav"),
    ])
    print("voice ->", AUDIO / "voice_norm.wav")


def normalize_bgm():
    BGM_PREP.mkdir(parents=True, exist_ok=True)
    for src in sorted(BGM.glob("*.wav")):
        out = BGM_PREP / src.name
        run([
            "ffmpeg", "-v", "error", "-y", "-i", str(src), "-af",
            "highpass=f=50,lowpass=f=6000,loudnorm=I=-30:TP=-6:LRA=7,aresample=24000",
            "-ac", "1", "-c:a", "pcm_s16le", str(out),
        ])
        print("bgm ->", out.name)


def normalize_sfx():
    SFX_PREP.mkdir(parents=True, exist_ok=True)
    (SFX_PREP / "earshot").mkdir(exist_ok=True)
    for src in sorted(SFX.glob("*.wav")):
        out = SFX_PREP / src.name
        run([
            "ffmpeg", "-v", "error", "-y", "-i", str(src), "-ar", str(SR),
            "-ac", "1", "-c:a", "pcm_s16le", str(out),
        ])
    for src in sorted((SFX / "earshot").glob("*.wav")):
        out = SFX_PREP / "earshot" / src.name
        run([
            "ffmpeg", "-v", "error", "-y", "-i", str(src), "-ar", str(SR),
            "-ac", "1", "-c:a", "pcm_s16le", str(out),
        ])
    print("sfx ->", SFX_PREP)


if __name__ == "__main__":
    normalize_voice()
    normalize_bgm()
    normalize_sfx()
