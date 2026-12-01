# Audio credits — NVIDIA image-model explainer

All music and sound sources below are **CC0**. The earshot palette was
generated locally with [earshot](https://github.com/Leonxlnx/earshot) (MIT).
No paid generative audio service was used. The supplied narration
`audio.wav` is the voice source and was not overwritten.

## Music (CC0)

| Used as | Title | Creator | License | Source |
|---|---|---|---|---|
| warm bed | Soft Synth Pad Chord Progression 95 bpm | tyballer92 | CC0 | https://freesound.org/people/tyballer92/sounds/449742 |
| dark bed | synth pad loop (d minor) | JoaoSousa1988 | CC0 | https://freesound.org/people/JoaoSousa1988/sounds/388839 |
| reveal bed | Unpretentious Reveal (no drums) | Drakensson | CC0 | https://freesound.org/people/Drakensson/sounds/529381 |
| pulse bed | Minimal Ambient | gabymmp | CC0 | https://freesound.org/people/gabymmp/sounds/541865 |

License: https://creativecommons.org/publicdomain/zero/1.0/

## Transition layers (CC0, pre-composited)

| Used as | Title | Creator | License | Source |
|---|---|---|---|---|
| whoosh swipe layer | Swipe Whoosh | qubodup | CC0 | https://freesound.org/people/qubodup/sounds/60007 |
| whoosh air layer | Whoosh #1 | Kinoton | CC0 | https://freesound.org/people/Kinoton/sounds/427823 |
| whoosh low layer | Woosh_Low_02.wav | moogy73 | CC0 | https://freesound.org/people/moogy73/sounds/425700 |
| whoosh deep layer | Deep Whoosh #1 | Kinoton | CC0 | https://freesound.org/people/Kinoton/sounds/351256 |
| bubble pop | Bubble Pop | Mafon2 | CC0 | https://freesound.org/people/Mafon2/sounds/253956 |

The two composites `trans_whoosh_soft.wav` and `trans_whoosh_act.wav` were
built from those layers (peak on the cut, short tail).

## earshot palette (MIT)

Generated locally: `ui_tick_soft`, `ui_marimba_pluck`, `ui_click_muted`,
`ui_latch`, `success_chime2`, `error_thud`, `error_crackle`, `riser_soft`,
`boom_low`, `dice_throw`, `notify_lift`.

earshot: https://github.com/Leonxlnx/earshot (MIT).

## Mix

- Voice `audio/voice_norm.wav`: loudnorm to -14 LUFS, TP -1, 24 kHz mono.
- BGM: each CC0 loop normalized to -30 LUFS, 24 kHz mono, 50 Hz high-pass,
  6 kHz low-pass; section gains set the bed level; 6 dB duck under speech
  with a 250 ms smoother; 2 s crossfades at section and loop seams.
- SFX: 78 cues, peak-aligned to the narration; 6 kHz or 1.5 kHz low-pass;
  peaks around -20 to -24 dBFS.
- Master: `loudnorm=I=-14.5:TP=-1:LRA=7`, limiter 0.84.
- Final: **-14.9 LUFS, true peak -1.4 dBTP**, 24 kHz mono PCM.
- Voice remains the loudest stem; the bed and effects sit under it.
