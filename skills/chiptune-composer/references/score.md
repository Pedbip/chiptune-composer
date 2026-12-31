# Score guide

A beat is a quarter note. A note is `[start, duration, pitch, velocity, bend]`. Count from beat zero and allow at least 1/24 beat. Pitch accepts MIDI numbers, names such as C4 or Bb3, pitch arrays or named chord objects such as `{"chord":"G7","octave":3}`. Use up to eight pitches on local synth and m8 tracks and four on bb and jb. Velocity defaults to 1 and must be greater than 0 and at most 1. Bend is optional and measured in semitones.

```json
{
  "bpm": 100, "bars": 1, "profile": "contour", "room": 0.42,
  "tracks": [
    {"id": "chip:glass", "gain": 0.42, "pan": -0.12,
     "patch": {"register": [[60, 0], [76, -2]]},
     "notes": [[0, 0.7, "A4"], [1.25, 0.4, "E5", 0.8], [2, 1.4, "D5"]]},
    {"id": "chip:nes-tri", "gain": 0.65,
     "notes": [[0, 1.9, "D2"], [2, 1.8, "F2"]]}
  ]
}
```

## Timing and balance

- Set bpm from 30 to 300, bars from 1 to 128 and beats per bar from 3 to 16 (default 4). Use endBeat for a shorter fractional ending. Music can last up to 360 seconds plus a tail of 0 to 10 seconds. speed from 0.4 to 2 changes both pitch and tempo. Use lowercase JSON keys.
- Each track needs id and either notes or a [harmony follower](harmony.md). Optional fields include name, seed, gain (0 to 3), pan (−1 to 1) and patch. Use `show ID` to see the base patch. The track patch overrides profile settings.
- Master controls include room (0 to 1), roomHP (0 to 3000 Hz on the room input), reverb (0 to 1), delay (feedback up to 0.85), echo (delay time above 0 and up to 4 seconds), lowpass (30 to 22000 Hz), crush (2 to 16 bits), hold (1 to 100 samples), fadeIn and fade (seconds). Set tail to zero for a loop. Effects do not wrap automatically.
- targetRms requests −60 to −6 dBFS with a peak limit of 0.96. By default the peak target is 0.89. The optional volumeCurve is a list of [output seconds, dB] with gain between −90 and +12, applied before normalization.

## Stereo pulse voices

Use `"profile":"contour"` to shape harmonics, bass envelopes and percussion. The default roomHP for this profile is 170 Hz. Omit the profile for the base sounds. These voices synthesize audio directly.

| IDs with chip: prefix | Starting point |
| --- | --- |
| glass-soft, glass | Muted and bright leads around C4–C5 |
| octave | A quieter answer one octave higher |
| pedal-soft, pedal | Held voices around G3–E4 |
| reed, chop | Sustain and short offbeat chords |
| sub, body | Low pulse around C1–G1 and attacks two octaves higher |
| thump, backbeat, hiss | Kick at C2, snare and hats. Decay controls duration |

Use fixedLevel in patch to disable per-track peak normalization for these voices. Begin with gains around 0.1 for leads, 0.2 for bass and 0.4 for kicks. Adjust width and space between 0 and 1. For tonal voices, harmonics contains up to 128 amplitudes beginning at the fundamental. detune, drift and bite use cents. Pair pumpBeats and pumpStart with duck between 0 and 1 for rhythmic dips.

Each curve takes 1–64 strictly increasing nonnegative positions and interpolates linearly, holding the endpoints. Tonal patches accept `bands` as [Hz, dB] for harmonic balance, `register` as [MIDI key, dB] for loudness by pitch and `pulseShape` as [beats since onset, linear gain]. The kick accepts tailGain, subGain and click multipliers. See [Orbit](../assets/orbit.json) for a full example.

## Other engines

- bb and jb require integer tempo, a 1/24 beat grid and separate tracks for overlapping events. Write simultaneous pitches as a chord. Use keys 0–11 for drum channels, 12–96 for pitched bb and 12–108 for pitched jb. Edit native patches using the engine's JSON fields. Replacing effects replaces the entire list.
- m8 uses isolated one-second notes from C1 to C7 with a loop for longer sustains. Standard chip and m8 voices support attack, decay, release in seconds, sustain, vibrato in semitones, vibHz, sweep, sweepTime, arp, arpHz, steps and cutoff. For pulse waves try duty, duties, dutyHz or pwm and rate. For FM try ratio and index.
- sfxr and zz are one-shot effects. Note lengths cap duration. Pitch and bend do not transpose effects. Vary seed or edit generator settings.

## Output

WAV is stereo 44.1 kHz 16-bit PCM. MP3 uses FFmpeg at 192 kb/s. MIDI is a type 1 timing and pitch guide with up to 15 independent melodic channels. Timbres, effects, bends, pitch changes from speed and automation require score.json. Native editor exports cover only their own channels before master effects. Stems include processing and may sum differently with nonlinear effects.

[Patch programming](partitura.md) · [Sessions](ensemble.md) · [Engine provenance](fontes.md)
