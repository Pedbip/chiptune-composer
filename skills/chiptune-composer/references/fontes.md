# Source map and limits

The offline player contains 500 short, isolated previews. The bank includes similar waveforms under different engines. Random patches use a seed. The catalog uses seed 91, up to 1.125 seconds of input and 1.5 seconds per preview. Most previews use middle C, bass voices use a lower register and drum channels use index 4.

| ID | Origin | Coverage |
| --- | --- | --- |
| bb | [BeepBox 4.2.2](https://github.com/johnnesky/beepbox/tree/v4.2.2) | 176 presets, 9 editable types and 14 individual waves or noises |
| jb | [JummBox 2.6](https://github.com/jummbus/jummbox/tree/f745b1c83e46359227a7e324d5f05075c306ac3b) | 187 presets, 10 editable types and 30 individual waves or noises |
| m8 | [Magical 8bit Plug 2](https://ymck.net/app/magical-8bit-plug-en) | 7 waveforms with 73 pitches each |
| sfxr | [jsfxr](https://github.com/chr15m/jsfxr/tree/b7b6aa27d62f8f356db267276bf54b451555c49d) | 11 effect generators |
| zz | [ZzFX 1.4.1](https://github.com/KilledByAPixel/ZzFX/tree/7e0cd48da2c1cb6b16b4a7ad7e87bf3f0cf321b8) | 10 modes including Default and Random |
| chip | Local synthesis | 46 editable patches including 12 stereo pulse voices |

The chip models use oscillators, tables, shift-register noise, envelopes, modulation and synthesized percussion. Stereo pulse voices build partials from harmonic weights and create space through diffusion filters. No recorded impulse responses or instrument samples are required for these twelve patches. The profiles interpret vintage timbres without enforcing precise hardware timing, register behavior or console channel limits. See the [FamiStudio instrument reference](https://famistudio.org/doc/instruments/) and [Furnace system notes](https://github.com/tildearrow/furnace/tree/master/doc/7-systems).

BeepBox and JummBox include the synthesizers, configurations and EditorConfig instrument banks bundled with esbuild. JummBox also uses TypeScript compilation and binds dynamic functions to its own module. The [offline BeepBox editor](../assets/BeepBox.html) can import the BeepBox JSON. Use the separate [JummBox editor](https://jummb.us/) for JummBox. The simplified score format omits some editor features including global modulation-channel automation.

jsfxr provides normalized buffers with a guard for zero-length envelopes. ZzFX uses buildSamples and the editor's generator functions. See [bundled notices](../assets/engines).

The m8 bank contains 511 isolated mono notes rendered locally from the official Windows VST3 version 241023. Each is one second of compressed lossless 44.1 kHz 16-bit PCM. The collection has three pulse widths, one triangle and three noise modes. To recapture with your own installation use Python, NumPy and pedalboard with `python scripts/capture.py path/to/Magical8bitPlug2.vst3 new-bank.json`. The plugin itself is separate. Playback needs only the included bank.

The harmony dictionary follows the named pitch sets of [Stylophone Composer](https://github.com/Pedbip/stylophone-composer). The partner libraries retain their own sources and licenses. The example sessions call their local renderers.
