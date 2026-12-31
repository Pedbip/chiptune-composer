# Chiptune Composer 1.0.0

Compose original retro music with Codex or Claude Code. Pick a sound from the offline catalog, edit the notes in JSON and render the arrangement locally. The same score produces a stereo mix, a MIDI guide and optional stems.

![Six sound engines, 500 sounds and stereo synthesis](docs/signal.svg)

[Download the standalone skill](https://github.com/Pedbip/chiptune-composer/releases/latest/download/chiptune-composer-v1.0.0.zip) · [Score guide](skills/chiptune-composer/references/score.md) · [Guia em português](skills/chiptune-composer/references/partitura.md)

## Listen first

| Original demo | Listen | Edit | What to hear |
| --- | --- | --- | --- |
| Orbit · 16.8 s | [MP3](https://raw.githubusercontent.com/Pedbip/chiptune-composer/main/previews/orbit.mp3) | [JSON](skills/chiptune-composer/assets/orbit.json) · [MIDI](previews/orbit.mid) | A bright lead answers a muted pedal over a pulsing bass. All eight voices use oscillator and noise synthesis. |
| Varanda · 26 s | [MP3](https://raw.githubusercontent.com/Pedbip/chiptune-composer/main/previews/varanda.mp3) | [JSON](skills/chiptune-composer/assets/varanda.json) · [MIDI](previews/varanda.mid) | Hear a narrow pulse and triangle bass with BeepBox and JummBox voices at 88% speed. |

After cloning, open [the listening guide](docs/listening-guide.html) locally to play both tracks. Open [Catalogo.html](skills/chiptune-composer/assets/Catalogo.html) in a browser to audition individual sounds without a network connection. The catalog and some renderer messages are in Portuguese.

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

Unpack the [release ZIP](https://github.com/Pedbip/chiptune-composer/releases/tag/v1.0.0) into `.agents/skills/` or `.claude/skills/` in your project. Keep the folder containing SKILL.md intact. Start a new session and try this prompt.

> Use Chiptune Composer to write an original 16-second arcade cue. Let a soft lead answer a bright one, keep the bass centered and export the mix, editable score and drum stems.

### Git and Python

Python 3.9+ is optional for the convenience scripts. They use the standard library.

```sh
git clone https://github.com/Pedbip/chiptune-composer.git
cd chiptune-composer
python setup.py --agent both --test
python compose.py --score skills/chiptune-composer/assets/orbit.json --out output/orbit --mp3
```

Choose `--agent codex` or `--agent claude` for one agent. Add `--user` for a personal installation. Run `python setup.py --test` to check WAV and MIDI without copying any skills. The installer leaves modified copies untouched.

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

## Shape the mix

Set `"profile":"contour"` in a score to shape stereo pulse voices and filter the room return at its input. Adjust `register` for uneven notes, `bands` for bright harmonics and `pulseShape` for the motion of a sustained bass. Use `volumeCurve` for a gradual ending. The [Orbit score](skills/chiptune-composer/assets/orbit.json) demonstrates the profile and gain curves.

## Check or export the bank

Run these commands from the repository root. The second writes 500 stereo WAV files into a fresh directory.

```sh
node skills/chiptune-composer/scripts/audit.cjs
node skills/chiptune-composer/scripts/audit.cjs output/bank --wav
```

## Updates

Use `codex plugin marketplace upgrade pedbip-chiptune` or run `claude plugin marketplace update pedbip-chiptune` followed by `claude plugin update chiptune-composer@pedbip-chiptune`. For a Git checkout, run `git pull --ff-only` and repeat the setup check. Review differences in any previously installed standalone copy before replacing it.
