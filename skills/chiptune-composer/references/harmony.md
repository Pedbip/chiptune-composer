# Harmony and voicing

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

Use `node scripts/chip.cjs chord Dm7 3 1` to inspect the first inversion. Move each inverted bottom voice above the current highest voice by whole octaves. A slash bass is written on a separate track. An inversion must be smaller than the number of notes. A symbol or an object with chord, octave and inversion can occupy each harmony bar. Explicit bar settings override track defaults. Use null for a silent bar.

- follow root uses the original fundamental. follow bass uses the lowest voiced pitch after inversion. follow chords sounds all pitches together. follow arp cycles through the ordered pitches, starting again each bar.
- step sets the beat interval. It defaults to half a beat for arp and a bar for other modes. gate controls the sounding fraction of a step (default 0.9). velocity defaults to 0.8. Keep both above zero and at most 1. Durations under 1/24 beat are rejected.
- Choose either notes or follow. Named chords require a pitched voice. Local pitched chip and m8 tracks accept up to eight pitches per event. bb and jb allow four and may arpeggiate or strum according to the active patch. Use follow arp or split wide chords between voices. For a vintage channel budget, keep the bass monophonic and alternate the upper notes.
- The shared session sends the same pitch sets to Stylophone synth followers. Explicit native chords still obey that instrument's own vocabulary. A chord never forces a hardware panel to play an unsupported shape.

## All 63 shapes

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

## Accepted aliases

`Cmaj` → `C` · `CM` → `C` · `Cmin` → `Cm` · `C-` → `Cm` · `Csus` → `Csus4` · `Co` → `Cdim` · `C°` → `Cdim` · `C°7` → `Cdim7` · `Co7` → `Cdim7` · `C+` → `Caug` · `Cø` → `Cm7b5` · `Cø7` → `Cm7b5` · `C7#5` → `Caug7` · `Cmaj7#5` → `CaugMaj7` · `C6/9` → `C69` · `Cm6/9` → `Cm69` · `C7sus` → `C7sus4` · `C9sus` → `C9sus4` · `CM7` → `Cmaj7` · `CΔ7` → `Cmaj7` · `Cmin7` → `Cm7` · `C-7` → `Cm7` · `CmM7` → `CmMaj7` · `Cmmaj7` → `CmMaj7` · `CM9` → `Cmaj9` · `CΔ9` → `Cmaj9` · `Cmin9` → `Cm9` · `C-9` → `Cm9` · `CmM9` → `CmMaj9` · `Cmmaj9` → `CmMaj9` · `CM11` → `Cmaj11` · `CΔ11` → `Cmaj11` · `Cmin11` → `Cm11` · `C-11` → `Cm11` · `CmM11` → `CmMaj11` · `Cmmaj11` → `CmMaj11` · `CM13` → `Cmaj13` · `CΔ13` → `Cmaj13` · `Cmin13` → `Cm13` · `C-13` → `Cm13` · `CmM13` → `CmMaj13` · `Cmmaj13` → `CmMaj13`
