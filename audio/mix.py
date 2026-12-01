#!/usr/bin/env python3
"""Build the preview mix: voice-first, with a quiet CC0 bed and the SFX cues."""
from __future__ import annotations
import json, math, pathlib, re, subprocess
import numpy as np
import soundfile as sf
from scipy import signal

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 24000
AUDIO = ROOT / "audio"
SFX = ROOT / "assets/audio/sfx_24k"
EAR = SFX / "earshot"
BGM = ROOT / "assets/audio/bgm_prepared"
CUE_JSON = ROOT / "assets/audio/sfx_cues.json"
VOICE = AUDIO / "voice_norm.wav"
OUT = ROOT / "audio_mix.wav"
RAW = AUDIO / "_mix_raw.wav"
BGM_STEM = AUDIO / "_bgm_stem.wav"
SFX_STEM = AUDIO / "_sfx_stem.wav"

# Source BGM loops were loudnormed to -30 LUFS in prepare.py. These gains
# set the section bed level; the bed is then ducked under the voice.
SECTIONS = [
    ("warm",   0.00,   36.14,  -2.0),  # intro  ~ -32
    ("warm",   36.14,  101.38, -4.0),  # body   ~ -34
    ("warm",   101.38, 176.02, -4.0),
    ("pulse",  176.02, 233.98, -5.0),  # model  ~ -35
    ("warm",   233.98, 275.42, -4.0),
    ("dark",   275.42, 341.04, -5.0),  # math   ~ -35
    ("dark",   341.04, 450.24, -5.0),  # catch
    ("pulse",  450.24, 485.72, -5.0),  # hardware
    ("reveal", 485.72, 523.84, -4.0),  # verdict ~ -34
    ("warm",   523.84, 575.00, -4.0),
    ("reveal", 575.00, 585.39, -1.0),  # close ~ -31
]

SOUNDS = {
    "whoosh_soft": SFX / "trans_whoosh_soft.wav",
    "whoosh_act": SFX / "trans_whoosh_act.wav",
    "tick": EAR / "ui_tick_soft.wav",
    "marimba": EAR / "ui_marimba_pluck.wav",
    "click": EAR / "ui_click_muted.wav",
    "pop": SFX / "bubble_pop.wav",
    "chime": EAR / "success_chime2.wav",
    "thud": EAR / "error_thud.wav",
    "latch": EAR / "ui_latch.wav",
    "riser": EAR / "riser_soft.wav",
    "boom": EAR / "boom_low.wav",
    "dice": EAR / "dice_throw.wav",
    "notify": EAR / "notify_lift.wav",
    "paper": SFX / "paper_slide.wav",
    "crackle": EAR / "error_crackle.wav",
}

TRIM = {
    "whoosh_soft": 0.72, "whoosh_act": 1.55, "tick": 0.15, "marimba": 0.28,
    "click": 0.15, "pop": 0.30, "chime": 0.95, "thud": 0.12, "latch": 0.30,
    "riser": 1.16, "boom": 0.34, "dice": 0.80, "notify": 0.90, "paper": 0.55,
    "crackle": 0.40,
}
LOWPASS = {
    "whoosh_soft": 7000, "whoosh_act": 7000, "tick": 6000, "marimba": 6000,
    "click": 6000, "pop": 6000, "chime": 6000, "thud": 1500, "latch": 6000,
    "riser": 7000, "boom": 1500, "dice": 5000, "notify": 6000, "paper": 6000,
    "crackle": 5000,
}


def run(cmd):
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(f"cmd failed: {' '.join(cmd)}\n{p.stderr[-3000:]}")
    return p.stderr


def load(path):
    y, sr = sf.read(path, dtype="float32", always_2d=False)
    if y.ndim > 1:
        y = y.mean(axis=1)
    if sr != SR:
        # resample with ffmpeg if prepare was skipped
        tmp = pathlib.Path("/tmp") / ("resample_" + path.name)
        run(["ffmpeg", "-v", "error", "-y", "-i", str(path), "-ar", str(SR), "-ac", "1", str(tmp)])
        y, sr = sf.read(tmp, dtype="float32")
        tmp.unlink(missing_ok=True)
    y = y - float(np.mean(y))
    return y.astype(np.float32)


def loop_to(track, length):
    """Seamless enough loop: 2 s equal-power crossfade at each seam."""
    cf = int(2.0 * SR)
    if len(track) < cf * 2:
        reps = int(math.ceil((length + cf) / max(1, len(track))))
        track = np.tile(track, reps)
    out = track.copy()
    while len(out) < length:
        nxt = track.copy()
        a = out[-cf:]
        b = nxt[:cf]
        w = np.linspace(0, np.pi / 2, cf, dtype=np.float32)
        out[-cf:] = a * np.cos(w) + b * np.sin(w)
        out = np.concatenate([out, nxt[cf:]])
    return out[:length]


def build_bgm(n):
    bed = np.zeros(n, dtype=np.float32)
    cf = int(2.0 * SR)
    for i, (name, start, end, gain_db) in enumerate(SECTIONS):
        length = int((end - start) * SR)
        path = BGM / f"bgm_{name}.wav"
        track = load(path)
        seg = loop_to(track, length + cf)
        seg *= 10 ** (gain_db / 20)
        if i > 0:
            seg[:cf] *= np.linspace(0, 1, cf, dtype=np.float32)
        if i < len(SECTIONS) - 1:
            seg[-cf:] *= np.linspace(1, 0, cf, dtype=np.float32)
        i0 = int(start * SR)
        i1 = min(n, i0 + len(seg))
        bed[i0:i1] += seg[: i1 - i0]
    # top and tail fades
    bed[: int(2.0 * SR)] *= np.linspace(0, 1, int(2.0 * SR), dtype=np.float32)
    tail = int(3.0 * SR)
    bed[-tail:] *= np.linspace(1, 0, tail, dtype=np.float32)
    return bed


def duck_bed(bed, voice):
    # 50 ms RMS voice envelope, then a one-pole smoothed 6 dB duck.
    win = max(1, int(0.05 * SR))
    env = np.sqrt(np.convolve(voice.astype(np.float64) ** 2, np.ones(win) / win, mode="same"))
    p95 = np.percentile(env, 95)
    env = np.clip(env / (p95 + 1e-9), 0, 1)
    env = np.clip((env - 0.05) / 0.95, 0, 1)
    target = 10 ** (-6.0 * env / 20)
    a = np.exp(-1.0 / (0.25 * SR))
    smoothed = signal.lfilter([1 - a], [1, -a], target)
    return bed * smoothed.astype(np.float32)


def lowpass(y, cutoff):
    if cutoff >= SR / 2:
        return y
    sos = signal.butter(2, cutoff / (SR / 2), btype="low", output="sos")
    return signal.sosfilt(sos, y).astype(np.float32)


def place(dst, src, peak_t, peak_db):
    src = src.copy()
    pi = int(np.argmax(np.abs(src)))
    start = int(peak_t * SR) - pi
    if start < 0:
        src = src[-start:]
        start = 0
    end = min(start + len(src), len(dst))
    if end <= start:
        return
    gain = 10 ** (peak_db / 20)
    dst[start:end] += (src[: end - start] / (np.max(np.abs(src)) + 1e-9)) * gain


def build_sfx(n):
    cues = json.loads(CUE_JSON.read_text())
    bed = np.zeros(n, dtype=np.float32)
    placed = []
    for c in cues:
        name = c["sound"]
        path = SOUNDS.get(name)
        if not path or not path.exists():
            print("missing sfx", name)
            continue
        y = load(path)
        trim = int(TRIM.get(name, len(y) / SR) * SR)
        y = y[:trim]
        y = lowpass(y, LOWPASS.get(name, 6000))
        # 8 ms edges so no cue clicks.
        edge = max(1, int(0.008 * SR))
        if len(y) > edge * 2:
            y[:edge] *= np.linspace(0, 1, edge, dtype=np.float32)
            y[-edge:] *= np.linspace(1, 0, edge, dtype=np.float32)
        place(bed, y, c["t"], c["peak"])
        placed.append(c)
    # keep a busy SFX bed under control before the master limiter
    peak = float(np.max(np.abs(bed))) if len(bed) else 0
    if peak > 0.5:
        bed *= 0.5 / peak
    return bed, placed


def measure(path):
    err = run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", "ebur128=peak=true", "-f", "null", "-"])
    def last(pat):
        m = re.findall(pat, err)
        return float(m[-1]) if m else None
    return {
        "integrated_lufs": last(r"I:\s*(-?[0-9.]+) LUFS"),
        "true_peak_db": last(r"Peak:\s*(-?[0-9.]+) dBFS"),
    }


def main():
    voice = load(VOICE)
    n = len(voice)
    print("voice samples", n, "duration", n / SR)
    bed = build_bgm(n)
    sfx_bed, placed = build_sfx(n)
    bed = duck_bed(bed, voice)
    sf.write(BGM_STEM, bed, SR, subtype="PCM_16")
    sf.write(SFX_STEM, sfx_bed, SR, subtype="PCM_16")
    raw = voice + bed + sfx_bed
    peak = float(np.max(np.abs(raw)))
    if peak > 0:
        raw *= 10 ** (-1.5 / 20) / peak
    RAW.parent.mkdir(exist_ok=True)
    sf.write(RAW, raw, SR, subtype="PCM_16")
    run([
        "ffmpeg", "-v", "error", "-y", "-i", str(RAW), "-af",
        "loudnorm=I=-14.5:TP=-1:LRA=7,alimiter=limit=0.84:attack=5:release=80:level=disabled",
        "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", str(OUT),
    ])
    v = measure(OUT)
    voice_l = measure(VOICE)
    bed_l = measure(BGM_STEM)
    sfx_l = measure(SFX_STEM)
    report = {
        "duration": round(n / SR, 3),
        "cues": len(placed),
        "voice": voice_l,
        "bgm_stem": bed_l,
        "sfx_stem": sfx_l,
        "mix": v,
        "raw_peak_before_master": round(20 * math.log10(peak + 1e-9), 2),
        "sections": [
            {"track": s[0], "start": s[1], "end": s[2], "gain_db": s[3]}
            for s in SECTIONS
        ],
    }
    (AUDIO / "mix_report.json").write_text(json.dumps(report, indent=2))
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
