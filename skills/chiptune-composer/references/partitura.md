# Patch programming

Use the [score guide](score.md) for timing and the [chord guide](harmony.md) for voicings. Inspect the actual preset with `node scripts/chip.cjs show ID` before editing. Patch fields replace the corresponding defaults. Use the original units.

## Oscillators and samples

| Sound | Controls and behavior |
| --- | --- |
| chip pulse | duty sets the high fraction of each cycle. Try 0.125, 0.25 or 0.5. duties is a sequence clocked by dutyHz. For continuous motion use pwm depth and rate in Hz. A duties sequence takes precedence. |
| chip triangle and saw | table quantizes phase, bits quantizes amplitude and sync multiplies saw cycles per period. ring multiplies the output by a sine at the chosen frequency ratio. |
| chip table | Set harmonics from the fundamental up. The oscillator normalizes the sum of absolute amplitudes. Lower table or bits for coarser steps. |
| chip FM | ratio controls modulator frequency relative to the carrier. index controls starting depth and decays with time. The local model has two operators. Use bb or jb for four operators. |
| chip noise | lfsr controls shift-register length. noiseHz sets fixed clock speed or noiseRatio ties speed to pitch. Use a short decay and zero sustain for percussion. |
| m8 | Choose pulse12, pulse25, square, triangle, random4, long or short. Each semitone C1–C7 has its own note. Long notes loop within the sample. The selected pulse width is baked in. |

Standard chip and m8 voices use attack, decay and release in seconds, sustain as a level from 0 to 1, steps for amplitude quantization and cutoff in Hz. Vibrato uses vibrato in semitones and vibHz in Hz. Sweep starts at sweep semitones and decays to concert pitch over sweepTime seconds. arp lists semitone offsets and arpHz is the number of steps per second. The note bend is a linear ramp in semitones. Use this fast oscillator arpeggio for a tracker effect. Use follow arp for individual note events in MIDI.

## Stereo pulse patches

The twelve analytic voices have a separate signal path. Tonal patches use up to 128 harmonics, phase in cycles, a cutoff in Hz, slope as the filter exponent, and detune, drift and bite in cents. Drift oscillates, bite decays rapidly and detune stays fixed. attack, decay and release are seconds. sustain is a level. Stereo width and space range from 0 to 1.

Set fixedLevel true to preserve relative velocities without per-track peak normalization. Start with 0.10 gain for melody, 0.08 for pedal, 0.20 for sub, 0.25 for body, 0.40 for kick, 0.18 for snare and 0.05 for hats. For a dip after each kick try `{"pumpBeats":2,"pumpStart":0,"duck":0.32}`. See [Contour and the curve units](score.md#stereo-pulse-voices). The thump key transposes the descending kick. The snare and hat ignore pitch. Their decay controls the strike duration.

## Editor instruments

Use integer BPM and a 1/24 beat grid. Write simultaneous pitches as an array. Do not overlap separate events in the same editor track. The patch inherits the native instrument JSON including type, wave, filters, envelopes, chord mode, FM operators and effects where supported. Replacing effects requires the entire array. For a compatible patch try `{"effects":["vibrato","reverb"],"vibrato":"light","reverb":33}`. Import beepbox.json with File → Import Song in the offline editor. Open jummbox.json in JummBox. These editor files only contain channels of the corresponding engine.

## Effect generators

Trigger a one-shot with `[0,2,60]` for a two-beat limit. Set seed per track to repeat generator variations. The trigger does not pitch-shift the effect.

- jsfxr supports its Params fields including wave_type (0–3), p_base_freq, p_freq_ramp, p_env_decay and p_duty.
- ZzFX controls include volume, randomness, frequency, attack, sustain, release, shape, shapeCurve, slide, deltaSlide, pitchJump, pitchJumpTime, repeatTime, noise, modulation, bitCrush, delay, sustainVolume, decay, tremolo and filter.

## Troubleshooting

Use fresh output directories. The Node renderer's --force option replaces same-named files. Never use it on a user's previous take without permission. For missing MP3 check FFMPEG. For clipping lower the loudest layer or reduce the requested RMS. For a silent patch inspect the envelope, valid pitches, cutoff and note duration. For unexpected pauses in an ensemble compare the player start frame in mix.json to the intended beat.
