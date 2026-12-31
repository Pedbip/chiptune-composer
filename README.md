# Chiptune Composer 1.1.0

Compose original retro music with Codex or Claude Code. Pick a sound from the offline catalog, edit the notes in JSON and render the arrangement locally. The same score produces a stereo mix, a MIDI guide and optional stems. Join any of the nine Composer libraries in one session, or play Chiptune by itself.

![Six sound engines, 500 sounds and stereo synthesis](docs/signal.svg)

[Download the standalone skill](https://github.com/Pedbip/chiptune-composer/releases/latest/download/chiptune-composer-v1.1.0.zip) · [Score guide](skills/chiptune-composer/references/score.md) · [Patch programming](skills/chiptune-composer/references/partitura.md) · [Nine-player sessions](skills/chiptune-composer/references/ensemble.md)

## Listen first

| Original demo | Listen | Edit | What to hear |
| --- | --- | --- | --- |
| Lantern Circuit · 20.9 s | [MP3](https://raw.githubusercontent.com/Pedbip/chiptune-composer/main/previews/lantern-circuit.mp3) | [Session](skills/chiptune-composer/assets/lantern-circuit.json) · [MIDI](previews/lantern-circuit.mid) | All nine libraries. Follow the chip lead and Stylophone bass, then the Seaboard and Theremin response at 9.6 seconds. |
| Orbit · 16.8 s | [MP3](https://raw.githubusercontent.com/Pedbip/chiptune-composer/main/previews/orbit.mp3) | [JSON](skills/chiptune-composer/assets/orbit.json) · [MIDI](previews/orbit.mid) | A bright lead answers a muted pedal over a pulsing bass. All eight voices use oscillator and noise synthesis. |
| Varanda · 26 s | [MP3](https://raw.githubusercontent.com/Pedbip/chiptune-composer/main/previews/varanda.mp3) | [JSON](skills/chiptune-composer/assets/varanda.json) · [MIDI](previews/varanda.mid) | Hear a narrow pulse and triangle bass with BeepBox and JummBox voices at 88% speed. |

After cloning, open [the listening guide](docs/listening-guide.html) locally to play the three demos. Open [Catalogo.html](skills/chiptune-composer/assets/Catalogo.html) in a browser to audition individual sounds without a network connection. Use the ID next to Play to copy a patch into your score.

## Get started with an AI agent

Install **Node.js 18+**. Rendering uses built-in Node modules and bundled engines. For MP3 add FFmpeg to PATH or set the FFMPEG environment variable to its executable. Choose one installation method to avoid duplicate skills.

### Codex marketplace

```sh
codex plugin marketplace add Pedbip/chiptune-composer
codex plugin add chiptune-composer@pedbip-chiptune
codex plugin list --marketplace pedbip-chiptune
```

### Claude Code marketplace

```text
/plugin marketplace add Pedbip/chiptune-composer
/plugin install chiptune-composer@pedbip-chiptune
/reload-plugins
```

### Skills CLI

Pick the command for your agent. Add `-g` for a personal installation.

```sh
npx skills add Pedbip/chiptune-composer --skill chiptune-composer -a codex
npx skills add Pedbip/chiptune-composer --skill chiptune-composer -a claude-code
```

### Manual ZIP

Unpack the [release ZIP](https://github.com/Pedbip/chiptune-composer/releases/tag/v1.1.0) into `.agents/skills/` or `.claude/skills/` in your project. Keep the folder containing SKILL.md intact. Start a new session and try this prompt.

> Use Chiptune Composer to write an original 16-second arcade cue. Let a soft lead answer a bright one, keep the bass centered and export the mix, editable score and drum stems.

### Git and Python

For standalone scores, the optional Python wrappers use only the standard library. For mixed sessions, use Python 3.10+ and the dependencies below.

```sh
git clone https://github.com/Pedbip/chiptune-composer.git
cd chiptune-composer
python setup.py --agent both --test
python compose.py --score skills/chiptune-composer/assets/orbit.json --out output/orbit --mp3
```

Choose `--agent codex` or `--agent claude` for one agent. Add `--user` for a personal installation. Run `python setup.py --test` to check WAV and MIDI without copying any skills. The installer recognizes an unmodified 1.0.0 tree and leaves customized versions untouched.

### First render with Node.js

From the repository root, run the following commands. For the standalone ZIP, start inside the extracted folder and skip the first line.

```sh
cd skills/chiptune-composer
node scripts/chip.cjs list pulse
node scripts/chip.cjs show chip:glass
node scripts/chip.cjs hear chip:glass output/lead
node scripts/chip.cjs render assets/orbit.json output/orbit --stems
```

Choose an empty output directory. Open mix.wav and score.json first. The MIDI file notas.mid carries timing and notes. The JSON preserves the patch settings, effects and pitch controls. BeepBox and JummBox tracks also export their own editor files.

## Play with the other Composer skills

Use [the two-player score](skills/chiptune-composer/assets/duet.json) to pair Chiptune with the native Stylophone Bright Pink synth. [Lantern Circuit](skills/chiptune-composer/assets/lantern-circuit.json) adds the other seven libraries. Select any subset, including a single companion with Stylophone. Each part goes through the corresponding library's actual renderer. Companion engines are installed separately.

1. Install the chosen skills through their own marketplaces or clone their repositories side by side. In each marketplace command above, substitute that repository's slug and its own marketplace identifier. Use its README for the exact identifier.
2. In one Python 3.10+ environment install the shared dependencies below. Run --players and verify the listed installations. Use --library PATH for a parent directory of checkouts or --composer-dir NAME=PATH for an exact installation. The Omnichord-style --stylophone-dir PATH option also works.
3. Copy the session JSON and write native parts for the requested players. Start with a common tempo and one harmony entry per bar. In a new output directory render the session and audition its stems.

```sh
python -m pip install -r skills/chiptune-composer/scripts/requirements.txt
python compose.py --players
python compose.py --session skills/chiptune-composer/assets/duet.json --out output/duet --stems
python compose.py --session skills/chiptune-composer/assets/lantern-circuit.json --out output/nine --stems --mp3
```

| Library | What to write |
| --- | --- |
| [Chiptune](skills/chiptune-composer/SKILL.md) | Pulse, FM and sample tracks, noise percussion and arpeggios |
| [Stylophone](https://github.com/Pedbip/stylophone-composer) | Stylus slides and seven synth voices. Use cross for a bright pulse, sub for bass, pad for chords, arp for motion, saw for leads, blip for accents and pluck for FM replies. |
| [Omnichord](https://github.com/Pedbip/omnichord-composer) | Select a panel, a supported chord, a rhythm and strumplate sweeps. |
| [Handpan](https://github.com/Pedbip/handpan-composer) | Choose a handpan, Hang or tongue drum. Use its available fields and articulations. |
| [HandMusic](https://github.com/Pedbip/handmusic-composer) | Place claps, snaps and body percussion on the gaps between drum hits. |
| [LIVEN Ambient](https://github.com/Pedbip/liven-ambient-composer) | Program drone, pad, atmosphere and noise layers on one-based steps. |
| [Kaossilator](https://github.com/Pedbip/kaossilator-composer) | Select a program and scale, then draw XY touches and gates. |
| [Seaboard](https://github.com/Pedbip/seaboard-composer) | Control strike, pressure, glide, slide and lift per note. |
| [Theremin](https://github.com/Pedbip/theremin-composer) | Draw continuous pitch and volume gestures, with delayed vibrato. |

Check a completed session with `python skills/chiptune-composer/scripts/verify_session.py output/nine` after rendering with --stems. The root wrapper also detects session JSON with --score.

The [session guide](skills/chiptune-composer/references/ensemble.md) covers native sound discovery, example JSON, routing, track offsets and file formats. Use one constant tempo, 3 or 4 beats per bar, speed 1 and A4 at 440 Hz. Follow tracks in Chiptune and Stylophone read the harmony automatically. Write and revise the other players' gestures in their own score formats. The mixer converts rates to 44.1 kHz and preserves release tails. The session MIDI uses a separate port per player. Keep native MIDI files for editors that merge ports.

## Six engines

| Prefix | Sounds | Source |
| --- | ---: | --- |
| bb | 199 | BeepBox presets, instrument types and waveforms |
| jb | 227 | JummBox presets, instrument types and waveforms |
| m8 | 7 | Isolated notes rendered with Magical 8bit Plug 2 |
| chip | 46 | Local oscillators, FM, noise and 12 stereo pulse instruments |
| sfxr | 11 | jsfxr effects |
| zz | 10 | ZzFX generators |

The 500 entries include related waveforms across banks. The chip voices interpret vintage timbres without enforcing console channel limits. The m8 bank includes 511 isolated notes. The VST3 itself is separate. See [sources and limitations](skills/chiptune-composer/references/fontes.md) for versions and [engine notices](skills/chiptune-composer/assets/engines) for licenses.

## Chords and arpeggios

Chiptune Composer builds chords from pitches. Choose a root letter A–G, one optional sharp or flat and a suffix. A bare symbol such as C means a major triad. C4 is MIDI 60 when written as a pitch. For a major chord rooted at C4 use `{"chord":"C","octave":4}`. The default chord octave is 3. Each interval is measured in semitones from the written root.

```json
{
  "bars": 2, "beats": 4, "bpm": 104, "harmony": ["Dm7", "G7"],
  "tracks": [
    {"id":"chip:nes-tri","follow":"root","octave":2,"step":2,"gate":0.84},
    {"id":"chip:sms-harp","follow":"arp","octave":4,"step":0.5,"velocity":0.72},
    {"id":"chip:fm-pad","gain":0.32,"notes":[
      [0,3.7,{"chord":"Dm7","octave":3,"inversion":1}],
      [4,3.7,{"chord":"G7","octave":3}]
    ]}
  ]
}
```

From the repository root, use `node skills/chiptune-composer/scripts/chip.cjs chord Dm7 3 1` to inspect the first inversion. Move each inverted bottom voice above the current highest voice by whole octaves. A slash bass is written on a separate track. An inversion must be smaller than the number of notes. A symbol or an object with chord, octave and inversion can occupy each harmony bar. Explicit bar settings override track defaults. Use null for a silent bar.

- follow root uses the original fundamental. follow bass uses the lowest voiced pitch after inversion. follow chords sounds all pitches together. follow arp cycles through the ordered pitches, starting again each bar.
- step sets the beat interval. It defaults to half a beat for arp and a bar for other modes. gate controls the sounding fraction of a step (default 0.9). velocity defaults to 0.8. Keep both above zero and at most 1. Durations under 1/24 beat are rejected.
- Choose either notes or follow. Named chords require a pitched voice. Local pitched chip and m8 tracks accept up to eight pitches per event. bb and jb allow four and may arpeggiate or strum according to the active patch. Use follow arp or split wide chords between voices. For a vintage channel budget, keep the bass monophonic and alternate the upper notes.
- The shared session sends the same pitch sets to Stylophone synth followers. Explicit native chords still obey that instrument's own vocabulary. A chord never forces a hardware panel to play an unsupported shape.

### All 63 shapes

| Symbol | Semitones | Notes on C | Arrangement idea |
| --- | --- | --- | --- |
| `C` | 0, 4, 7 | C3 E3 G3 | Use the third to establish a major center. |
| `Cm` | 0, 3, 7 | C3 Eb3 G3 | Lower the third for a minor center. |
| `C5` | 0, 7 | C3 G3 | Leave the third open for a melody in either mode. |
| `Cdim` | 0, 3, 6 | C3 Eb3 F#3 | Move the flat fifth down or up by a semitone. |
| `Caug` | 0, 4, 8 | C3 E3 Ab3 | Let the raised fifth climb into a new chord. |
| `Csus2` | 0, 2, 7 | C3 D3 G3 | Replace the third with a second for an open answer. |
| `Csus4` | 0, 5, 7 | C3 F3 G3 | Resolve the fourth down to the major third. |
| `Csus2sus4` | 0, 2, 5, 7 | C3 D3 F3 G3 | Alternate the second and fourth around an absent third. |
| `C6` | 0, 4, 7, 9 | C3 E3 G3 A3 | Let the sixth carry a soft major ending. |
| `Cm6` | 0, 3, 7, 9 | C3 Eb3 G3 A3 | Keep the natural sixth above the minor third. |
| `C69` | 0, 4, 7, 9, 14 | C3 E3 G3 A3 D4 | Spread the sixth and ninth above the major triad. |
| `Cm69` | 0, 3, 7, 9, 14 | C3 Eb3 G3 A3 D4 | Use the ninth as a high reply to the minor sixth shape. |
| `Cadd9` | 0, 4, 7, 14 | C3 E3 G3 D4 | Brighten a major triad without adding a seventh. |
| `Cmadd9` | 0, 3, 7, 14 | C3 Eb3 G3 D4 | Place the ninth above a quiet minor triad. |
| `Cadd11` | 0, 4, 7, 17 | C3 E3 G3 F4 | Separate the third from the high fourth. |
| `Cmadd11` | 0, 3, 7, 17 | C3 Eb3 G3 F4 | Leave the eleventh ringing over the minor third. |
| `Cadd#11` | 0, 4, 7, 18 | C3 E3 G3 F#4 | Raise the eleventh for a bright upper accent. |
| `Cadd2` | 0, 2, 4, 7 | C3 D3 E3 G3 | Keep the second beside the third for a close cluster. |
| `Cmadd2` | 0, 2, 3, 7 | C3 D3 Eb3 G3 | Roll the semitone between second and minor third. |
| `C7` | 0, 4, 7, 10 | C3 E3 G3 Bb3 | Resolve the third up and the flat seventh down toward F. |
| `Cmaj7` | 0, 4, 7, 11 | C3 E3 G3 B3 | Keep the leading tone high and soften its attack. |
| `Cm7` | 0, 3, 7, 10 | C3 Eb3 G3 Bb3 | Use the flat seventh as a descending answer. |
| `CmMaj7` | 0, 3, 7, 11 | C3 Eb3 G3 B3 | Hold the minor third while the seventh rises to the root. |
| `Cdim7` | 0, 3, 6, 9 | C3 Eb3 F#3 A3 | Cycle minor thirds for a symmetric transition. |
| `Cm7b5` | 0, 3, 6, 10 | C3 Eb3 F#3 Bb3 | Use the flat fifth and seventh to approach a minor cadence. |
| `Caug7` | 0, 4, 8, 10 | C3 E3 Ab3 Bb3 | Pair the raised fifth with a flat seventh for tension. |
| `CaugMaj7` | 0, 4, 8, 11 | C3 E3 Ab3 B3 | Sustain the major seventh above the raised fifth. |
| `C7b5` | 0, 4, 6, 10 | C3 E3 F#3 Bb3 | Put the flat fifth in the top line of a dominant chord. |
| `Cmaj7b5` | 0, 4, 6, 11 | C3 E3 F#3 B3 | Use the flat fifth in place of a perfect fifth. |
| `C7sus4` | 0, 5, 7, 10 | C3 F3 G3 Bb3 | Resolve the fourth before changing the bass. |
| `C7sus2` | 0, 2, 7, 10 | C3 D3 G3 Bb3 | Keep the second and flat seventh while delaying the third. |
| `Cmaj7sus4` | 0, 5, 7, 11 | C3 F3 G3 B3 | Spread the fourth away from the high leading tone. |
| `C7b9` | 0, 4, 7, 10, 13 | C3 E3 G3 Bb3 Db4 | Resolve the flat ninth down by a semitone. |
| `C7#9` | 0, 4, 7, 10, 15 | C3 E3 G3 Bb3 Eb4 | Split the major third and sharp ninth between registers. |
| `C7#11` | 0, 4, 7, 10, 18 | C3 E3 G3 Bb3 F#4 | Keep the perfect fifth below a raised eleventh. |
| `C7b13` | 0, 4, 7, 10, 20 | C3 E3 G3 Bb3 Ab4 | Let the flat thirteenth fall toward the fifth. |
| `Cmaj7#11` | 0, 4, 7, 11, 18 | C3 E3 G3 B3 F#4 | Float the raised eleventh above the major seventh. |
| `C7b5b9` | 0, 4, 6, 10, 13 | C3 E3 F#3 Bb3 Db4 | Resolve both lowered color notes in small steps. |
| `C7b5#9` | 0, 4, 6, 10, 15 | C3 E3 F#3 Bb3 Eb4 | Answer the lowered fifth with a high sharp ninth. |
| `C7#5b9` | 0, 4, 8, 10, 13 | C3 E3 Ab3 Bb3 Db4 | Put the sharp fifth and flat ninth on separate voices. |
| `C7#5#9` | 0, 4, 8, 10, 15 | C3 E3 Ab3 Bb3 Eb4 | Arpeggiate both raised tones before resolving. |
| `C9sus4` | 0, 5, 7, 10, 14 | C3 F3 G3 Bb3 D4 | Delay the third while the ninth rings above. |
| `C9b5` | 0, 4, 6, 10, 14 | C3 E3 F#3 Bb3 D4 | Keep a natural ninth above the altered fifth. |
| `C9#5` | 0, 4, 8, 10, 14 | C3 E3 Ab3 Bb3 D4 | Use the sharp fifth as a rising inner voice. |
| `C9#11` | 0, 4, 7, 10, 14, 18 | C3 E3 G3 Bb3 D4 F#4 | Let the upper two extensions answer the dominant seventh. |
| `Cmaj9#11` | 0, 4, 7, 11, 14, 18 | C3 E3 G3 B3 D4 F#4 | Voice ninth and sharp eleventh above a soft major seventh. |
| `Cm9b5` | 0, 3, 6, 10, 14 | C3 Eb3 F#3 Bb3 D4 | Give a half-diminished chord a natural ninth. |
| `C13sus4` | 0, 5, 7, 10, 14, 21 | C3 F3 G3 Bb3 D4 A4 | Let the thirteenth ring over a suspended dominant. |
| `C13b9` | 0, 4, 7, 10, 13, 17, 21 | C3 E3 G3 Bb3 Db4 F4 A4 | Resolve the low flat ninth under a held thirteenth. |
| `C13#11` | 0, 4, 7, 10, 14, 18, 21 | C3 E3 G3 Bb3 D4 F#4 A4 | Separate the raised eleventh and natural thirteenth. |
| `Cmaj13#11` | 0, 4, 7, 11, 14, 18, 21 | C3 E3 G3 B3 D4 F#4 A4 | Use a slow sweep through the full bright upper structure. |
| `C9` | 0, 4, 7, 10, 14 | C3 E3 G3 Bb3 D4 | Add the ninth above the dominant seventh. |
| `C11` | 0, 4, 7, 10, 14, 17 | C3 E3 G3 Bb3 D4 F4 | Stack ninth and eleventh above the dominant seventh. |
| `C13` | 0, 4, 7, 10, 14, 17, 21 | C3 E3 G3 Bb3 D4 F4 A4 | Spread ninth, eleventh and thirteenth above the dominant seventh. |
| `Cmaj9` | 0, 4, 7, 11, 14 | C3 E3 G3 B3 D4 | Add the ninth above the major seventh. |
| `Cmaj11` | 0, 4, 7, 11, 14, 17 | C3 E3 G3 B3 D4 F4 | Stack ninth and eleventh above the major seventh. |
| `Cmaj13` | 0, 4, 7, 11, 14, 17, 21 | C3 E3 G3 B3 D4 F4 A4 | Spread ninth, eleventh and thirteenth above the major seventh. |
| `Cm9` | 0, 3, 7, 10, 14 | C3 Eb3 G3 Bb3 D4 | Add the ninth above the minor seventh. |
| `Cm11` | 0, 3, 7, 10, 14, 17 | C3 Eb3 G3 Bb3 D4 F4 | Stack ninth and eleventh above the minor seventh. |
| `Cm13` | 0, 3, 7, 10, 14, 17, 21 | C3 Eb3 G3 Bb3 D4 F4 A4 | Spread ninth, eleventh and thirteenth above the minor seventh. |
| `CmMaj9` | 0, 3, 7, 11, 14 | C3 Eb3 G3 B3 D4 | Add the ninth above the minor triad with major seventh. |
| `CmMaj11` | 0, 3, 7, 11, 14, 17 | C3 Eb3 G3 B3 D4 F4 | Stack ninth and eleventh above the minor triad with major seventh. |
| `CmMaj13` | 0, 3, 7, 11, 14, 17, 21 | C3 Eb3 G3 B3 D4 F4 A4 | Spread ninth, eleventh and thirteenth above the minor triad with major seventh. |

The note column uses compact enharmonic spellings in scientific pitch notation. For example, a sharp ninth above C appears as Eb4. Transpose every interval by the same amount for another root.

### Accepted aliases

`Cmaj` → `C` · `CM` → `C` · `Cmin` → `Cm` · `C-` → `Cm` · `Csus` → `Csus4` · `Co` → `Cdim` · `C°` → `Cdim` · `C°7` → `Cdim7` · `Co7` → `Cdim7` · `C+` → `Caug` · `Cø` → `Cm7b5` · `Cø7` → `Cm7b5` · `C7#5` → `Caug7` · `Cmaj7#5` → `CaugMaj7` · `C6/9` → `C69` · `Cm6/9` → `Cm69` · `C7sus` → `C7sus4` · `C9sus` → `C9sus4` · `CM7` → `Cmaj7` · `CΔ7` → `Cmaj7` · `Cmin7` → `Cm7` · `C-7` → `Cm7` · `CmM7` → `CmMaj7` · `Cmmaj7` → `CmMaj7` · `CM9` → `Cmaj9` · `CΔ9` → `Cmaj9` · `Cmin9` → `Cm9` · `C-9` → `Cm9` · `CmM9` → `CmMaj9` · `Cmmaj9` → `CmMaj9` · `CM11` → `Cmaj11` · `CΔ11` → `Cmaj11` · `Cmin11` → `Cm11` · `C-11` → `Cm11` · `CmM11` → `CmMaj11` · `Cmmaj11` → `CmMaj11` · `CM13` → `Cmaj13` · `CΔ13` → `Cmaj13` · `Cmin13` → `Cm13` · `C-13` → `Cm13` · `CmM13` → `CmMaj13` · `Cmmaj13` → `CmMaj13`

## Shape the mix

Set `"profile":"contour"` in a score to shape stereo pulse voices and filter the room return at its input. Adjust `register` for uneven notes, `bands` for bright harmonics and `pulseShape` for the motion of a sustained bass. Use `volumeCurve` for a gradual ending. The [Orbit score](skills/chiptune-composer/assets/orbit.json) demonstrates the profile and gain curves.

## Instrument controls

| Feature | How it works |
| --- | --- |
| Score grid | Set bpm, bars and beats. Notes are [start, duration, pitch, velocity, bend]. Use fractional beats, endBeat for a partial bar and tail for releases. |
| Oscillators | duty sets pulse width. duties steps through widths, pwm sweeps continuously, ring multiplies a carrier and sync restarts a saw. table and bits reduce phase and amplitude resolution. |
| FM and noise | ratio and index set FM brightness. lfsr, noiseHz and noiseRatio shape register noise. Select bb or jb for editable four-operator FM. |
| Expression | attack, decay, sustain and release trace the envelope. Use vibrato, sweep and arp for motion on standard chip and m8 patches. A bend ramps to the final pitch. |
| Analytic stereo | harmonics sets partial strength. detune, drift and bite change pitch in cents. width and space shape diffusion. pumpBeats, pumpStart and duck make room for the kick. |
| Dynamics | Track gain and pan set balance. fixedLevel preserves relative analytic levels. targetRms controls master loudness within a peak limit. volumeCurve applies gain in dB at output seconds. |
| Space and texture | room and roomHP shape reflections. reverb adds a tail. delay and echo set feedback and time. lowpass, crush and hold darken or coarsen the sound. speed changes pitch and tempo together. |
| Editor and effects | Edit native instrument fields on bb and jb and import their exported channel JSON. Use sfxr or zz for triggered effects with repeatable seed variations. |
| Delivery | Standalone WAV uses 16-bit PCM. Sessions use 24-bit PCM plus optional float stems. --mp3 uses FFmpeg. The editable JSON preserves settings beyond MIDI. |

See [all 500 patch IDs](skills/chiptune-composer/references/bank.md), the [parameter guide](skills/chiptune-composer/references/partitura.md) and [score ranges and units](skills/chiptune-composer/references/score.md). Chip profiles approximate a console's sound. Full editor automation and register-level hardware emulation are outside the renderer.

## Check or export the bank

Run these commands from the repository root. The second writes 500 stereo WAV files into a fresh directory.

```sh
node skills/chiptune-composer/scripts/audit.cjs
node skills/chiptune-composer/scripts/audit.cjs output/bank --wav
node skills/chiptune-composer/scripts/verify.cjs
```

## Updates

Use `codex plugin marketplace upgrade pedbip-chiptune` or run `claude plugin marketplace update pedbip-chiptune` followed by `claude plugin update chiptune-composer@pedbip-chiptune`. For a Git checkout, run `git pull --ff-only` and repeat the setup check. Review differences in any previously installed standalone copy before replacing it.
