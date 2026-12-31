---
name: chiptune-composer
description: Compose original chiptunes, retro game scores, 8-bit loops and effects. Render 500 sounds, named chords, arpeggios, WAV, MIDI, stems and MP3. Arrange mixed sessions with Stylophone synths, Omnichord, Handpan, HandMusic, LIVEN Ambient, Kaossilator, Seaboard and Theremin using installed Composer skills.
---

# Chiptune Composer 1.1.0

Work from the installed skill folder or substitute absolute script paths. Write new scores and output folders in the user's project. Preserve earlier takes. Use Node.js 18+ for the standalone instrument. MP3 needs FFmpeg on PATH or the FFMPEG environment variable. Use Python 3.10+ with [the shared dependencies](scripts/requirements.txt) for sessions.

## Decide who plays

- For a solo chiptune, use [the score guide](references/score.md) and the Node renderer. For a chord name, check [harmony](references/harmony.md). The [catalog](assets/Catalogo.html) plays all 500 short previews offline. Check [engine sources and limits](references/fontes.md) before making hardware claims.
- For other instruments, run `python scripts/ensemble.py --players`. Read [playing together](references/ensemble.md) and the requested players' SKILL.md and score guides. Use their actual model, bank, patch and gesture controls. The companion engines are separate installations. Report missing players and tell the user which are needed. Never replace a requested instrument silently.
- Choose a pulse lead or stylus for the main phrase. Let a different instrument answer during rests. Give either the chip or the Stylophone sub the low register. Let a handpan strike ring under the response. Put HandMusic and gated XY percussion on different subdivisions. Save continuous bends for a Seaboard or Theremin entrance. Start the LIVEN layer quietly and leave time for its release.
- Use [the duet](assets/duet.json) for the Stylophone synth and [Lantern Circuit](assets/lantern-circuit.json) for all nine libraries. Use a subset of players as needed, even without Chiptune. Change the actual musical material for new requests. Edit a copy of a score when revising it.

## Compose

1. Choose the tempo, duration, entrances and harmony first. A shared session counts quarter beats from zero. Set one chord or null per bar for followers. Check the allowed chord buttons and playing range of every native model. Rewrite explicit notes and native chords when changing a progression.
2. Inspect a patch before editing it. [Varanda](assets/varanda.json) mixes engines. [Orbit](assets/orbit.json) uses only oscillator and noise synthesis. For an intimate stereo sound try profile contour, room 0.45, reverb 0.1 and delay 0.08. Alternate chip:glass-soft and chip:glass. Use chip:sub and chip:body for bass and chip:thump, chip:backbeat and chip:hiss for percussion.
3. For reference work compare corresponding passages at matched levels. Check pitch, harmonics, attacks, sustain and stereo width. Use register, bands and pulseShape for small corrections. Keep reference material in the user's project. For independent synthesis use the twelve stereo pulse voices and verify the render without access to the recording. A mixed recording cannot prove the exact patch.
4. Check duration, every entrance, leading silence, peaks and final decay. Listen over two repetitions for loops. Deliver the mix and editable JSON. Include MIDI, stems and native outputs when useful. Explain any model limits and identify synthetic or recorded sources accurately.

```sh
node scripts/chip.cjs list pulse
node scripts/chip.cjs show chip:glass
node scripts/chip.cjs chord Dm7 3 1
node scripts/chip.cjs hear chip:glass output/lead
node scripts/chip.cjs render assets/orbit.json output/orbit --stems
python scripts/ensemble.py --session assets/duet.json --out output/duet --stems --mp3
```

After changes run `node scripts/verify.cjs` and `node scripts/audit.cjs`. For 500 isolated WAV previews add a new output directory and `--wav` to the audit command. Signal checks cannot establish exact hardware fidelity.
