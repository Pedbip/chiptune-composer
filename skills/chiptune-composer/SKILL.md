---
name: chiptune-composer
description: Compose and render original 8-bit and 16-bit music, retro game loops, tracker effects, slowed chiptune and stereo pulse arrangements. Use for BeepBox, JummBox, Magical 8bit Plug 2, jsfxr, ZzFX, NES, Game Boy, SID and FM sounds. Export JSON scores, WAV, MIDI, MP3 and stems.
---

# Chiptune Composer

Use Node.js 18+ offline. Resolve the paths below from the skill folder. Write to a new directory in the user's project, outside the installed skill. Only MP3 requires FFmpeg. Set the FFMPEG environment variable if needed.

## Find a sound

Explore the [offline preview player](assets/Catalogo.html) or filter the bank by name. Use the full ID. See [engine sources](references/fontes.md) and the [score guide](references/score.md). Some preset labels and CLI messages are in Portuguese.

```sh
node scripts/chip.cjs list pulse
node scripts/chip.cjs show jb:nes-pulse
node scripts/chip.cjs hear chip:glass output/glass
```

## Write and audition

1. Start with a new JSON score. [Varanda](assets/varanda.json) shows mixed engines. [Orbit](assets/orbit.json) uses only algorithmic voices. For a compact arrangement try two alternating pulse voices, a triangle bass and noise percussion.
2. For a spacious sound, set `"profile":"contour"` with `room` around 0.45, `reverb` 0.1 and `delay` 0.08. Alternate chip:glass-soft and chip:glass, pair chip:sub with chip:body and use chip:thump, chip:backbeat and chip:hiss. Use pitch and harmonic curves to correct uneven registers. Keep speed at 1 when preserving pitch.
3. For reference analysis, compare the same sections at matched levels. Check note timing, attack, sustain, relative harmonic levels and stereo width. A mixed track cannot identify an exact preset. Keep user-supplied scores and audio in the user's project. For sample-free work use the twelve stereo pulse voices and render with the reference absent.
4. Listen for clipping, missing parts and truncated tails. Check a loop over two repeats. Deliver the editable score and mix. Include stems or MIDI when useful.

```sh
node scripts/chip.cjs render assets/orbit.json output/orbit --stems --mp3
```

Run `node scripts/audit.cjs` after bank changes. Provide an empty output directory and `--wav` to export one stereo test per sound. The audit checks signal and numerical validity. It cannot establish hardware accuracy.
