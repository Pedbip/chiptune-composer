# Playing together

Use this session format from Chiptune Composer. Every player runs its own installed renderer in a separate process. The score field accepts a complete native JSON object or a path to one relative to the session. Write one native player for each independent input. Multiple players may use the same library.

## Locate the engines

Use Python 3.10+ in one environment. Install scripts/requirements.txt there. Use the same interpreter for every command. Check each companion's requirements for additional features. No MIDI port, instrument hardware, DAW or live service is required for offline sessions.

```sh
python -m pip install -r scripts/requirements.txt
python scripts/ensemble.py --players
python scripts/ensemble.py --session assets/duet.json --out output/duet --stems
python scripts/ensemble.py --session assets/lantern-circuit.json --library ../.. --out output/nine --stems --mp3
```

Use the actual common parent for --library. A root may contain skill folders or sibling repository checkouts. Discovery checks neighboring skills, project and personal agent directories and versioned Codex and Claude plugin caches. Check the printed paths. To select a specific trusted installation pass `--composer-dir handpan=/path/to/handpan-composer` or `--stylophone-dir /path/to/stylophone-composer`. Repeat --composer-dir for other players. Keep executable paths outside score JSON. For persistent fallback paths, create the optional user file `~/.config/chiptune-composer/players.json` mapping player names to absolute trusted skill or checkout folders, for example `{"kaossilator":"/music/kaossilator-composer"}`. Command-line selections have priority. Install missing companions through their own marketplaces. Only chosen players are required.

## Native score map

Open the player's SKILL.md and references/score.md in the reported installation before composing. From each skill folder, use the lookup below to find supported instruments and patch names. These are native JSON fields, so a library update can add more instruments without a Chiptune patch.

| Player | Inspect | Write the part |
| --- | --- | --- |
| chiptune | `node scripts/chip.cjs list` | tracks use id and notes or follow. Use a pitched patch for harmony. |
| stylophone | references/models.md and references/score.md | tracks use voice and bars. Lead uses stylus taps and slides. The S-1 lead register runs A4–E6. Synths may follow harmony. |
| omnichord | `python scripts/omni.py --models` | Choose model, voice, mode and available rhythms. Put chord and sweeps on each bar. Check panel limits per model. |
| handpan | `python scripts/handpan.py --scales` and --models, --accessories and references/library.md | Choose handpan, Hang or tongue, scale and material. Use field indexes or in-scale pitches, touch, mute and harmonics. Gu and accessories use the player's own mapping. |
| handmusic | `python scripts/handmusic.py --voices` | Each track has bars of [beat, sound, strength, options]. Use @palma for recorded claps. body_only restricts the sound set. Keep original voice IDs. |
| liven-ambient | `python scripts/liven.py --tones` and references/instrument.md | Write layers drone, pad, atmos and noise as needed. The first step is 1. Convert beat b to step 1 + b/step. Check layer length, division, motion and oscillator budget. |
| kaossilator | `python scripts/kaossilator.py --programs` and --scales | Choose a KO-1 program, key and scale. Write fixed x/y or ascending [relative beat, x, y] points inside each event. Coordinates range from 0 to 1. |
| seaboard | `python scripts/seaboard.py --models`, --tones and --catalog | Choose model, tone and optional bank. Shape each note with strike, press, glide, slide and lift. Keep the original MPE sidecar. |
| theremin | `python scripts/theremin.py --models`, --tones and --scales | Each phrase has at, dur, pitch and volume curves over normalized time 0–1. Shape attacks with the volume hand and delay vibrato until the pitch settles. |

## Minimal accompaniment

```json
{
  "bpm": 96, "bars": 2, "beats": 4, "harmony": ["Dm7", "G7"],
  "players": [
    {"engine":"chiptune","gain":0.6,"score":{"tracks":[
      {"id":"chip:glass","follow":"arp","octave":4,"step":0.5}
    ]}},
    {"engine":"stylophone","gain":0.55,"score":{"echo":0,"tracks":[
      {"voice":"cross","sample":"bright-pink","follow":"root","octave":2,"step":2},
      {"voice":"pad","follow":"chords","octave":3,"gain":0.3}
    ]}}
  ]
}
```

For any of the other seven libraries, replace or supplement the first player with its native score. Keep the Stylophone part. Use `cross` for short bright notes, `sub` for low fundamentals, `blip` for percussive accents, `pad` for sustained chords, `arp` for a cycling saw, `pluck` for short FM answers or `saw` for a broad lead. With the native arp voice use follow chords to feed simultaneous keys into its own sequencer. With other voices use follow arp for separately timed notes. Write native bars for custom synth sequences, banks or step settings. A written stylus lead requires bars. The follow controls are reserved on generated tracks.

## Clock and files

- Set bpm (30–300), beats (3 or 4 quarter notes), bars (1–128), players (1–32) and optional harmony. Limit the grid to 360 seconds. Use an integer BPM for bb and jb. Keep all participating engines within their own ranges. Use one constant tempo, speed 1 and A4 at 440 Hz. Render tempo changes separately.
- Every player accepts engine, score, at (start in quarter beats), gain (0–3) and pan (−1 to 1). A follower starts at a bar boundary. Other players may enter on fractional beats. Native score events are relative to the entrance. The mixer pads short parts and preserves longer releases. It does not time-stretch, retune or truncate a native score at the grid ending.
- Only Chiptune pitched tracks and Stylophone synth tracks with follow read the shared harmony. Other players retain the written native notes, chords, gestures and percussion. Check those parts after changing harmony. Only include native scores you trust. Use absolute paths for any additional private sample files.
- The output includes session.json with editable followers, native input and export folders, mix.json with sample offsets, a stereo 24-bit 44.1 kHz WAV and a MIDI timing guide. Each MIDI player uses a separate port. DAWs that ignore port metadata may combine channels. Use the native MIDI and gesture files for detailed editing. The session export preserves channel messages and omits native text, SysEx and auxiliary metadata.
- --stems writes aligned floating-point WAV files, one per player including its native effects. --mp3 uses FFmpeg at 256 kb/s. Keep the numbered folders for editing. For separate voices within one instrument use its native stem option or split it across players.
