# Instrument index

Use the stable ID in a track. Preview a single sound with `node scripts/chip.cjs hear ID output/example` or open the [offline catalog](../assets/Catalogo.html). For editable values use `node scripts/chip.cjs show ID`. [Patch programming](partitura.md) explains each family. An editor entry follows its native chord setting.

## chip · 46 sounds

| ID | Family | Sound | Mode |
| --- | --- | --- | --- |
| `chip:nes-lead` | NES | Beacon · 25% | pulse |
| `chip:nes-echo` | NES | Rain · 12.5% | pulse |
| `chip:nes-tri` | NES | Triangle bass | tri |
| `chip:nes-kick` | NES | Triangle kick | tri |
| `chip:nes-snare` | NES | LFSR snare | noise |
| `chip:nes-hat` | NES | LFSR hat | noise |
| `chip:gb-sweep` | Game Boy | Leap | pulse |
| `chip:gb-wave` | Game Boy | Lake · 4-bit table | table |
| `chip:gb-bass` | Game Boy | Bass · 4-bit table | table |
| `chip:gb-short` | Game Boy | Short noise | noise |
| `chip:sid-pwm` | C64 / SID | Mist · PWM | pulse |
| `chip:sid-ring` | C64 / SID | Orbit · ring | tri |
| `chip:sid-saw` | C64 / SID | Filtered saw | saw |
| `chip:sid-sync` | C64 / SID | Hard sync | saw |
| `chip:ay-arp` | AY / YM2149 | 50 Hz arpeggio | pulse |
| `chip:ay-bell` | AY / YM2149 | Square bell | pulse |
| `chip:sms-bass` | Sega PSG | Square bass | pulse |
| `chip:sms-harp` | Sega PSG | Crystal | pulse |
| `chip:sms-buzz` | Sega PSG | Periodic noise | noise |
| `chip:vrc6-saw` | VRC6 | Seven-level saw | saw |
| `chip:vrc6-thin` | VRC6 | Narrow pulse | pulse |
| `chip:fds-air` | FDS | Breeze · 6-bit table | table |
| `chip:n163-glass` | N163 | Glass · 4-bit table | table |
| `chip:pce-organ` | PC Engine | Organ · 5-bit table | table |
| `chip:pce-reed` | PC Engine | Reed · 5-bit table | table |
| `chip:beeper` | PC Speaker | Dry beep | pulse |
| `chip:pokey-buzz` | Atari / POKEY | 4-bit buzz | noise |
| `chip:pokey-fx` | Atari / POKEY | 5-bit spark | noise |
| `chip:fm-bell` | FM 16-bit | FM drop | fm |
| `chip:fm-bass` | FM 16-bit | FM bass | fm |
| `chip:fm-pad` | FM 16-bit | FM dawn | fm |
| `chip:duty` | Tracker | Stepped pulse width | pulse |
| `chip:arp-min` | Tracker | Minor arpeggio | pulse |
| `chip:arp-maj` | Tracker | Major arpeggio | pulse |
| `chip:glass` | Stereo pulse | Glass square | analytic |
| `chip:glass-soft` | Stereo pulse | Muted square | analytic |
| `chip:octave` | Stereo pulse | Pulse octave | analytic |
| `chip:pedal` | Stereo pulse | Dual pulse pedal | analytic |
| `chip:pedal-soft` | Stereo pulse | Muted pedal | analytic |
| `chip:reed` | Stereo pulse | Short reed | analytic |
| `chip:chop` | Stereo pulse | Offbeat | analytic |
| `chip:sub` | Stereo pulse | Sub bass · pulse | analytic |
| `chip:body` | Stereo pulse | Bass · attack | analytic |
| `chip:thump` | Stereo pulse | Descending kick | kick |
| `chip:backbeat` | Stereo pulse | Diffuse snare | snare |
| `chip:hiss` | Stereo pulse | Soft hat | hat |

## m8 · 7 sounds

| ID | Family | Sound | Mode |
| --- | --- | --- | --- |
| `m8:pulse12` | Magical 8bit Plug 2 | 12.5% pulse | sample |
| `m8:pulse25` | Magical 8bit Plug 2 | 25% pulse | sample |
| `m8:square` | Magical 8bit Plug 2 | 50% square | sample |
| `m8:triangle` | Magical 8bit Plug 2 | Stepped triangle | sample |
| `m8:random4` | Magical 8bit Plug 2 | 4bit Pure Random | sample |
| `m8:long` | Magical 8bit Plug 2 | 1bit Long Cycle | sample |
| `m8:short` | Magical 8bit Plug 2 | 1bit Short Cycle | sample |

## bb · 199 sounds

| ID | Family | Sound | Mode |
| --- | --- | --- | --- |
| `bb:chip-wave` | Custom Instruments | chip wave | editor |
| `bb:fm-expert` | Custom Instruments | FM (expert) | editor |
| `bb:basic-noise` | Custom Instruments | basic noise | drum grid |
| `bb:spectrum` | Custom Instruments | spectrum | editor |
| `bb:drumset` | Custom Instruments | drumset | drum grid |
| `bb:harmonics` | Custom Instruments | harmonics | editor |
| `bb:pulse-width` | Custom Instruments | pulse width | editor |
| `bb:picked-string` | Custom Instruments | picked string | editor |
| `bb:supersaw` | Custom Instruments | supersaw | editor |
| `bb:square-wave` | Retro Presets | square wave | editor |
| `bb:triangle-wave` | Retro Presets | triangle wave | editor |
| `bb:square-lead` | Retro Presets | square lead | editor |
| `bb:sawtooth-lead-1` | Retro Presets | sawtooth lead 1 | editor |
| `bb:sawtooth-lead-2` | Retro Presets | sawtooth lead 2 | editor |
| `bb:chip-noise` | Retro Presets | chip noise | drum grid |
| `bb:fm-twang` | Retro Presets | FM twang | editor |
| `bb:fm-bass` | Retro Presets | FM bass | editor |
| `bb:fm-flute` | Retro Presets | FM flute | editor |
| `bb:fm-organ` | Retro Presets | FM organ | editor |
| `bb:supersaw-lead` | Retro Presets | supersaw lead | editor |
| `bb:grand-piano` | Keyboard Presets | grand piano | editor |
| `bb:bright-piano` | Keyboard Presets | bright piano | editor |
| `bb:electric-grand` | Keyboard Presets | electric grand | editor |
| `bb:honky-tonk-piano` | Keyboard Presets | honky-tonk piano | editor |
| `bb:electric-piano-1` | Keyboard Presets | electric piano 1 | editor |
| `bb:electric-piano-2` | Keyboard Presets | electric piano 2 | editor |
| `bb:harpsichord` | Keyboard Presets | harpsichord | editor |
| `bb:clavinet` | Keyboard Presets | clavinet | editor |
| `bb:dulcimer` | Keyboard Presets | dulcimer | editor |
| `bb:celesta` | Idiophone Presets | celesta | editor |
| `bb:glockenspiel` | Idiophone Presets | glockenspiel | editor |
| `bb:music-box-1` | Idiophone Presets | music box 1 | editor |
| `bb:music-box-2` | Idiophone Presets | music box 2 | editor |
| `bb:vibraphone` | Idiophone Presets | vibraphone | editor |
| `bb:marimba` | Idiophone Presets | marimba | editor |
| `bb:kalimba` | Idiophone Presets | kalimba | editor |
| `bb:xylophone` | Idiophone Presets | xylophone | editor |
| `bb:tubular-bell` | Idiophone Presets | tubular bell | editor |
| `bb:bell-synth` | Idiophone Presets | bell synth | editor |
| `bb:rain-drop` | Idiophone Presets | rain drop | editor |
| `bb:crystal` | Idiophone Presets | crystal | editor |
| `bb:tinkle-bell` | Idiophone Presets | tinkle bell | editor |
| `bb:agogo` | Idiophone Presets | agogo | editor |
| `bb:nylon-guitar` | Guitar Presets | nylon guitar | editor |
| `bb:steel-guitar` | Guitar Presets | steel guitar | editor |
| `bb:jazz-guitar` | Guitar Presets | jazz guitar | editor |
| `bb:clean-guitar` | Guitar Presets | clean guitar | editor |
| `bb:muted-guitar` | Guitar Presets | muted guitar | editor |
| `bb:acoustic-bass` | Picked Bass Presets | acoustic bass | editor |
| `bb:fingered-bass` | Picked Bass Presets | fingered bass | editor |
| `bb:picked-bass` | Picked Bass Presets | picked bass | editor |
| `bb:fretless-bass` | Picked Bass Presets | fretless bass | editor |
| `bb:slap-bass-1` | Picked Bass Presets | slap bass 1 | editor |
| `bb:slap-bass-2` | Picked Bass Presets | slap bass 2 | editor |
| `bb:bass-synth-1` | Picked Bass Presets | bass synth 1 | editor |
| `bb:bass-synth-2` | Picked Bass Presets | bass synth 2 | editor |
| `bb:bass-lead` | Picked Bass Presets | bass & lead | editor |
| `bb:dubstep-yoi-yoi` | Picked Bass Presets | dubstep yoi yoi | editor |
| `bb:pizzicato-strings` | Picked String Presets | pizzicato strings | editor |
| `bb:harp` | Picked String Presets | harp | editor |
| `bb:sitar` | Picked String Presets | sitar | editor |
| `bb:banjo` | Picked String Presets | banjo | editor |
| `bb:ukulele` | Picked String Presets | ukulele | editor |
| `bb:shamisen` | Picked String Presets | shamisen | editor |
| `bb:koto` | Picked String Presets | koto | editor |
| `bb:overdrive-guitar` | Distortion Presets | overdrive guitar | editor |
| `bb:distortion-guitar` | Distortion Presets | distortion guitar | editor |
| `bb:charango-synth` | Distortion Presets | charango synth | editor |
| `bb:guitar-harmonics` | Distortion Presets | guitar harmonics | editor |
| `bb:pwm-overdrive` | Distortion Presets | PWM overdrive | editor |
| `bb:pwm-distortion` | Distortion Presets | PWM distortion | editor |
| `bb:fm-overdrive` | Distortion Presets | FM overdrive | editor |
| `bb:fm-distortion` | Distortion Presets | FM distortion | editor |
| `bb:drawbar-organ-1` | Bellows Presets | drawbar organ 1 | editor |
| `bb:drawbar-organ-2` | Bellows Presets | drawbar organ 2 | editor |
| `bb:percussive-organ` | Bellows Presets | percussive organ | editor |
| `bb:rock-organ` | Bellows Presets | rock organ | editor |
| `bb:pipe-organ` | Bellows Presets | pipe organ | editor |
| `bb:reed-organ` | Bellows Presets | reed organ | editor |
| `bb:accordion` | Bellows Presets | accordion | editor |
| `bb:bandoneon` | Bellows Presets | bandoneon | editor |
| `bb:bagpipe` | Bellows Presets | bagpipe | editor |
| `bb:violin` | String Presets | violin | editor |
| `bb:viola` | String Presets | viola | editor |
| `bb:cello` | String Presets | cello | editor |
| `bb:contrabass` | String Presets | contrabass | editor |
| `bb:fiddle` | String Presets | fiddle | editor |
| `bb:tremolo-strings` | String Presets | tremolo strings | editor |
| `bb:strings` | String Presets | strings | editor |
| `bb:slow-strings` | String Presets | slow strings | editor |
| `bb:strings-synth-1` | String Presets | strings synth 1 | editor |
| `bb:strings-synth-2` | String Presets | strings synth 2 | editor |
| `bb:orchestra-hit-1` | String Presets | orchestra hit 1 | editor |
| `bb:orchestra-hit-2` | String Presets | orchestra hit 2 | editor |
| `bb:supersaw-string` | String Presets | supersaw string | editor |
| `bb:choir-soprano` | Vocal Presets | choir soprano | editor |
| `bb:choir-tenor` | Vocal Presets | choir tenor | editor |
| `bb:choir-bass` | Vocal Presets | choir bass | editor |
| `bb:solo-soprano` | Vocal Presets | solo soprano | editor |
| `bb:solo-tenor` | Vocal Presets | solo tenor | editor |
| `bb:solo-bass` | Vocal Presets | solo bass | editor |
| `bb:voice-ooh` | Vocal Presets | voice ooh | editor |
| `bb:voice-synth` | Vocal Presets | voice synth | editor |
| `bb:vox-synth-lead` | Vocal Presets | vox synth lead | editor |
| `bb:tiny-robot` | Vocal Presets | tiny robot | editor |
| `bb:yowie` | Vocal Presets | yowie | editor |
| `bb:mouse` | Vocal Presets | mouse | editor |
| `bb:gumdrop` | Vocal Presets | gumdrop | editor |
| `bb:echo-drop` | Vocal Presets | echo drop | editor |
| `bb:dark-choir` | Vocal Presets | dark choir | editor |
| `bb:trumpet` | Brass Presets | trumpet | editor |
| `bb:trombone` | Brass Presets | trombone | editor |
| `bb:tuba` | Brass Presets | tuba | editor |
| `bb:muted-trumpet` | Brass Presets | muted trumpet | editor |
| `bb:french-horn` | Brass Presets | french horn | editor |
| `bb:brass-section` | Brass Presets | brass section | editor |
| `bb:brass-synth-1` | Brass Presets | brass synth 1 | editor |
| `bb:brass-synth-2` | Brass Presets | brass synth 2 | editor |
| `bb:pulse-brass` | Brass Presets | pulse brass | editor |
| `bb:soprano-sax` | Reed Presets | soprano sax | editor |
| `bb:alto-sax` | Reed Presets | alto sax | editor |
| `bb:tenor-sax` | Reed Presets | tenor sax | editor |
| `bb:baritone-sax` | Reed Presets | baritone sax | editor |
| `bb:sax-synth` | Reed Presets | sax synth | editor |
| `bb:shehnai` | Reed Presets | shehnai | editor |
| `bb:oboe` | Reed Presets | oboe | editor |
| `bb:english-horn` | Reed Presets | english horn | editor |
| `bb:bassoon` | Reed Presets | bassoon | editor |
| `bb:clarinet` | Reed Presets | clarinet | editor |
| `bb:harmonica` | Reed Presets | harmonica | editor |
| `bb:flute` | Flute Presets | flute | editor |
| `bb:recorder` | Flute Presets | recorder | editor |
| `bb:whistle` | Flute Presets | whistle | editor |
| `bb:ocarina` | Flute Presets | ocarina | editor |
| `bb:piccolo` | Flute Presets | piccolo | editor |
| `bb:shakuhachi` | Flute Presets | shakuhachi | editor |
| `bb:pan-flute` | Flute Presets | pan flute | editor |
| `bb:blown-bottle` | Flute Presets | blown bottle | editor |
| `bb:calliope` | Flute Presets | calliope | editor |
| `bb:chiffer` | Flute Presets | chiffer | editor |
| `bb:breath-noise` | Flute Presets | breath noise | editor |
| `bb:new-age-pad` | Pad Presets | new age pad | editor |
| `bb:warm-pad` | Pad Presets | warm pad | editor |
| `bb:polysynth-pad` | Pad Presets | polysynth pad | editor |
| `bb:space-voice-pad` | Pad Presets | space voice pad | editor |
| `bb:bowed-glass-pad` | Pad Presets | bowed glass pad | editor |
| `bb:metallic-pad` | Pad Presets | metallic pad | editor |
| `bb:sweep-pad` | Pad Presets | sweep pad | editor |
| `bb:atmosphere` | Pad Presets | atmosphere | editor |
| `bb:brightness` | Pad Presets | brightness | editor |
| `bb:goblins` | Pad Presets | goblins | editor |
| `bb:sci-fi` | Pad Presets | sci-fi | editor |
| `bb:flutter-pad` | Pad Presets | flutter pad | editor |
| `bb:feedback-pad` | Pad Presets | feedback pad | editor |
| `bb:supersaw-pad` | Pad Presets | supersaw pad | editor |
| `bb:standard-drumset` | Drum Presets | standard drumset | drum grid |
| `bb:steel-pan` | Drum Presets | steel pan | editor |
| `bb:steel-pan-synth` | Drum Presets | steel pan synth | editor |
| `bb:timpani` | Drum Presets | timpani | editor |
| `bb:dark-strike` | Drum Presets | dark strike | editor |
| `bb:woodblock` | Drum Presets | woodblock | drum grid |
| `bb:taiko-drum` | Drum Presets | taiko drum | drum grid |
| `bb:melodic-drum` | Drum Presets | melodic drum | drum grid |
| `bb:drum-synth` | Drum Presets | drum synth | drum grid |
| `bb:tom-tom` | Drum Presets | tom-tom | drum grid |
| `bb:metal-pipe` | Drum Presets | metal pipe | drum grid |
| `bb:synth-kick` | Drum Presets | synth kick | editor |
| `bb:guitar-fret-noise` | Novelty Presets | guitar fret noise | editor |
| `bb:fifth-saw-lead` | Novelty Presets | fifth saw lead | editor |
| `bb:fifth-swell` | Novelty Presets | fifth swell | editor |
| `bb:soundtrack` | Novelty Presets | soundtrack | editor |
| `bb:reverse-cymbal` | Novelty Presets | reverse cymbal | drum grid |
| `bb:seashore` | Novelty Presets | seashore | drum grid |
| `bb:bird-tweet` | Novelty Presets | bird tweet | editor |
| `bb:telephone-ring` | Novelty Presets | telephone ring | editor |
| `bb:helicopter` | Novelty Presets | helicopter | drum grid |
| `bb:applause` | Novelty Presets | applause | drum grid |
| `bb:gunshot` | Novelty Presets | gunshot | drum grid |
| `bb:scoot` | Novelty Presets | scoot | editor |
| `bb:buzz-saw` | Novelty Presets | buzz saw | editor |
| `bb:mosquito` | Novelty Presets | mosquito | editor |
| `bb:breathing` | Novelty Presets | breathing | drum grid |
| `bb:klaxon-synth` | Novelty Presets | klaxon synth | drum grid |
| `bb:theremin` | Novelty Presets | theremin | editor |
| `bb:sonar-ping` | Novelty Presets | sonar ping | editor |
| `bb:wave-rounded` | Raw wave | rounded | editor |
| `bb:wave-triangle` | Raw wave | triangle | editor |
| `bb:wave-square` | Raw wave | square | editor |
| `bb:wave-1-4-pulse` | Raw wave | 1/4 pulse | editor |
| `bb:wave-1-8-pulse` | Raw wave | 1/8 pulse | editor |
| `bb:wave-sawtooth` | Raw wave | sawtooth | editor |
| `bb:wave-double-saw` | Raw wave | double saw | editor |
| `bb:wave-double-pulse` | Raw wave | double pulse | editor |
| `bb:wave-spiky` | Raw wave | spiky | editor |
| `bb:noise-retro` | Raw noise | retro | drum grid |
| `bb:noise-white` | Raw noise | white | drum grid |
| `bb:noise-clang` | Raw noise | clang | drum grid |
| `bb:noise-buzz` | Raw noise | buzz | drum grid |
| `bb:noise-hollow` | Raw noise | hollow | drum grid |

## jb · 227 sounds

| ID | Family | Sound | Mode |
| --- | --- | --- | --- |
| `jb:chip-wave` | Custom Instruments | chip wave | editor |
| `jb:fm-expert` | Custom Instruments | FM (expert) | editor |
| `jb:basic-noise` | Custom Instruments | basic noise | drum grid |
| `jb:spectrum` | Custom Instruments | spectrum | editor |
| `jb:drumset` | Custom Instruments | drumset | drum grid |
| `jb:harmonics` | Custom Instruments | harmonics | editor |
| `jb:pulse-width` | Custom Instruments | pulse width | editor |
| `jb:picked-string` | Custom Instruments | picked string | editor |
| `jb:supersaw` | Custom Instruments | supersaw | editor |
| `jb:custom-chip` | Custom Instruments | custom chip | editor |
| `jb:square-wave` | Retro Presets | square wave | editor |
| `jb:triangle-wave` | Retro Presets | triangle wave | editor |
| `jb:square-lead` | Retro Presets | square lead | editor |
| `jb:sawtooth-lead-1` | Retro Presets | sawtooth lead 1 | editor |
| `jb:sawtooth-lead-2` | Retro Presets | sawtooth lead 2 | editor |
| `jb:chip-noise` | Retro Presets | chip noise | drum grid |
| `jb:fm-twang` | Retro Presets | FM twang | editor |
| `jb:fm-bass` | Retro Presets | FM bass | editor |
| `jb:fm-flute` | Retro Presets | FM flute | editor |
| `jb:fm-organ` | Retro Presets | FM organ | editor |
| `jb:nes-pulse` | Retro Presets | NES Pulse | editor |
| `jb:gameboy-pulse` | Retro Presets | Gameboy Pulse | editor |
| `jb:vrc6-sawtooth` | Retro Presets | VRC6 Sawtooth | editor |
| `jb:atari-square` | Retro Presets | Atari Square | editor |
| `jb:atari-bass` | Retro Presets | Atari Bass | editor |
| `jb:sunsoft-bass` | Retro Presets | Sunsoft Bass | editor |
| `jb:supersaw-lead` | Retro Presets | supersaw lead | editor |
| `jb:grand-piano-1` | Keyboard Presets | grand piano 1 | editor |
| `jb:bright-piano` | Keyboard Presets | bright piano | editor |
| `jb:electric-grand` | Keyboard Presets | electric grand | editor |
| `jb:honky-tonk-piano` | Keyboard Presets | honky-tonk piano | editor |
| `jb:electric-piano-1` | Keyboard Presets | electric piano 1 | editor |
| `jb:electric-piano-2` | Keyboard Presets | electric piano 2 | editor |
| `jb:harpsichord` | Keyboard Presets | harpsichord | editor |
| `jb:clavinet` | Keyboard Presets | clavinet | editor |
| `jb:dulcimer` | Keyboard Presets | dulcimer | editor |
| `jb:grand-piano-2` | Keyboard Presets | grand piano 2 | editor |
| `jb:grand-piano-3` | Keyboard Presets | grand piano 3 | editor |
| `jb:celesta` | Idiophone Presets | celesta | editor |
| `jb:glockenspiel` | Idiophone Presets | glockenspiel | editor |
| `jb:music-box-1` | Idiophone Presets | music box 1 | editor |
| `jb:music-box-2` | Idiophone Presets | music box 2 | editor |
| `jb:vibraphone` | Idiophone Presets | vibraphone | editor |
| `jb:marimba` | Idiophone Presets | marimba | editor |
| `jb:kalimba` | Idiophone Presets | kalimba | editor |
| `jb:xylophone` | Idiophone Presets | xylophone | editor |
| `jb:tubular-bell` | Idiophone Presets | tubular bell | editor |
| `jb:bell-synth` | Idiophone Presets | bell synth | editor |
| `jb:rain-drop` | Idiophone Presets | rain drop | editor |
| `jb:crystal` | Idiophone Presets | crystal | editor |
| `jb:tinkle-bell` | Idiophone Presets | tinkle bell | editor |
| `jb:agogo` | Idiophone Presets | agogo | editor |
| `jb:nylon-guitar` | Guitar Presets | nylon guitar | editor |
| `jb:steel-guitar` | Guitar Presets | steel guitar | editor |
| `jb:jazz-guitar` | Guitar Presets | jazz guitar | editor |
| `jb:clean-guitar` | Guitar Presets | clean guitar | editor |
| `jb:muted-guitar` | Guitar Presets | muted guitar | editor |
| `jb:acoustic-bass` | Picked Bass Presets | acoustic bass | editor |
| `jb:fingered-bass` | Picked Bass Presets | fingered bass | editor |
| `jb:picked-bass` | Picked Bass Presets | picked bass | editor |
| `jb:fretless-bass` | Picked Bass Presets | fretless bass | editor |
| `jb:slap-bass-1` | Picked Bass Presets | slap bass 1 | editor |
| `jb:slap-bass-2` | Picked Bass Presets | slap bass 2 | editor |
| `jb:bass-synth-1` | Picked Bass Presets | bass synth 1 | editor |
| `jb:bass-synth-2` | Picked Bass Presets | bass synth 2 | editor |
| `jb:bass-lead` | Picked Bass Presets | bass & lead | editor |
| `jb:dubstep-yoi-yoi` | Picked Bass Presets | dubstep yoi yoi | editor |
| `jb:pizzicato-strings` | Picked String Presets | pizzicato strings | editor |
| `jb:harp` | Picked String Presets | harp | editor |
| `jb:sitar` | Picked String Presets | sitar | editor |
| `jb:banjo` | Picked String Presets | banjo | editor |
| `jb:ukulele` | Picked String Presets | ukulele | editor |
| `jb:shamisen` | Picked String Presets | shamisen | editor |
| `jb:koto` | Picked String Presets | koto | editor |
| `jb:overdrive-guitar` | Distortion Presets | overdrive guitar | editor |
| `jb:distortion-guitar` | Distortion Presets | distortion guitar | editor |
| `jb:charango-synth` | Distortion Presets | charango synth | editor |
| `jb:guitar-harmonics` | Distortion Presets | guitar harmonics | editor |
| `jb:pwm-overdrive` | Distortion Presets | PWM overdrive | editor |
| `jb:pwm-distortion` | Distortion Presets | PWM distortion | editor |
| `jb:fm-overdrive` | Distortion Presets | FM overdrive | editor |
| `jb:fm-distortion` | Distortion Presets | FM distortion | editor |
| `jb:drawbar-organ-1` | Bellows Presets | drawbar organ 1 | editor |
| `jb:drawbar-organ-2` | Bellows Presets | drawbar organ 2 | editor |
| `jb:percussive-organ` | Bellows Presets | percussive organ | editor |
| `jb:rock-organ` | Bellows Presets | rock organ | editor |
| `jb:pipe-organ` | Bellows Presets | pipe organ | editor |
| `jb:reed-organ` | Bellows Presets | reed organ | editor |
| `jb:accordion` | Bellows Presets | accordion | editor |
| `jb:bandoneon` | Bellows Presets | bandoneon | editor |
| `jb:bagpipe` | Bellows Presets | bagpipe | editor |
| `jb:violin-1` | String Presets | violin 1 | editor |
| `jb:viola` | String Presets | viola | editor |
| `jb:cello` | String Presets | cello | editor |
| `jb:contrabass` | String Presets | contrabass | editor |
| `jb:fiddle` | String Presets | fiddle | editor |
| `jb:tremolo-strings` | String Presets | tremolo strings | editor |
| `jb:strings` | String Presets | strings | editor |
| `jb:slow-strings` | String Presets | slow strings | editor |
| `jb:strings-synth-1` | String Presets | strings synth 1 | editor |
| `jb:strings-synth-2` | String Presets | strings synth 2 | editor |
| `jb:orchestra-hit-1` | String Presets | orchestra hit 1 | editor |
| `jb:violin-2` | String Presets | violin 2 | editor |
| `jb:orchestra-hit-2` | String Presets | orchestra hit 2 | editor |
| `jb:supersaw-string` | String Presets | supersaw string | editor |
| `jb:supersaw-string-2` | String Presets | supersaw string 2 | editor |
| `jb:choir-soprano` | Vocal Presets | choir soprano | editor |
| `jb:choir-tenor` | Vocal Presets | choir tenor | editor |
| `jb:choir-bass` | Vocal Presets | choir bass | editor |
| `jb:solo-soprano` | Vocal Presets | solo soprano | editor |
| `jb:solo-tenor` | Vocal Presets | solo tenor | editor |
| `jb:solo-bass` | Vocal Presets | solo bass | editor |
| `jb:voice-ooh` | Vocal Presets | voice ooh | editor |
| `jb:voice-synth` | Vocal Presets | voice synth | editor |
| `jb:vox-synth-lead` | Vocal Presets | vox synth lead | editor |
| `jb:tiny-robot` | Vocal Presets | tiny robot | editor |
| `jb:yowie` | Vocal Presets | yowie | editor |
| `jb:mouse` | Vocal Presets | mouse | editor |
| `jb:gumdrop` | Vocal Presets | gumdrop | editor |
| `jb:echo-drop` | Vocal Presets | echo drop | editor |
| `jb:dark-choir` | Vocal Presets | dark choir | editor |
| `jb:trumpet` | Brass Presets | trumpet | editor |
| `jb:trombone` | Brass Presets | trombone | editor |
| `jb:tuba` | Brass Presets | tuba | editor |
| `jb:muted-trumpet` | Brass Presets | muted trumpet | editor |
| `jb:french-horn` | Brass Presets | french horn | editor |
| `jb:brass-section` | Brass Presets | brass section | editor |
| `jb:brass-synth-1` | Brass Presets | brass synth 1 | editor |
| `jb:brass-synth-2` | Brass Presets | brass synth 2 | editor |
| `jb:pulse-brass` | Brass Presets | pulse brass | editor |
| `jb:soprano-sax` | Reed Presets | soprano sax | editor |
| `jb:alto-sax` | Reed Presets | alto sax | editor |
| `jb:tenor-sax` | Reed Presets | tenor sax | editor |
| `jb:baritone-sax` | Reed Presets | baritone sax | editor |
| `jb:sax-synth` | Reed Presets | sax synth | editor |
| `jb:shehnai` | Reed Presets | shehnai | editor |
| `jb:oboe` | Reed Presets | oboe | editor |
| `jb:english-horn` | Reed Presets | english horn | editor |
| `jb:bassoon` | Reed Presets | bassoon | editor |
| `jb:clarinet` | Reed Presets | clarinet | editor |
| `jb:harmonica` | Reed Presets | harmonica | editor |
| `jb:flute-1` | Flute Presets | flute 1 | editor |
| `jb:recorder` | Flute Presets | recorder | editor |
| `jb:whistle` | Flute Presets | whistle | editor |
| `jb:ocarina` | Flute Presets | ocarina | editor |
| `jb:piccolo` | Flute Presets | piccolo | editor |
| `jb:shakuhachi` | Flute Presets | shakuhachi | editor |
| `jb:pan-flute` | Flute Presets | pan flute | editor |
| `jb:blown-bottle` | Flute Presets | blown bottle | editor |
| `jb:calliope` | Flute Presets | calliope | editor |
| `jb:chiffer` | Flute Presets | chiffer | editor |
| `jb:breath-noise` | Flute Presets | breath noise | editor |
| `jb:flute-2` | Flute Presets | flute 2 | editor |
| `jb:new-age-pad` | Pad Presets | new age pad | editor |
| `jb:warm-pad` | Pad Presets | warm pad | editor |
| `jb:polysynth-pad` | Pad Presets | polysynth pad | editor |
| `jb:space-voice-pad` | Pad Presets | space voice pad | editor |
| `jb:bowed-glass-pad` | Pad Presets | bowed glass pad | editor |
| `jb:metallic-pad` | Pad Presets | metallic pad | editor |
| `jb:sweep-pad` | Pad Presets | sweep pad | editor |
| `jb:atmosphere` | Pad Presets | atmosphere | editor |
| `jb:brightness` | Pad Presets | brightness | editor |
| `jb:goblins` | Pad Presets | goblins | editor |
| `jb:sci-fi` | Pad Presets | sci-fi | editor |
| `jb:flutter-pad` | Pad Presets | flutter pad | editor |
| `jb:feedback-pad` | Pad Presets | feedback pad | editor |
| `jb:supersaw-pad` | Pad Presets | supersaw pad | editor |
| `jb:standard-drumset` | Drum Presets | standard drumset | drum grid |
| `jb:steel-pan` | Drum Presets | steel pan | editor |
| `jb:steel-pan-synth` | Drum Presets | steel pan synth | editor |
| `jb:timpani` | Drum Presets | timpani | editor |
| `jb:dark-strike` | Drum Presets | dark strike | editor |
| `jb:woodblock` | Drum Presets | woodblock | drum grid |
| `jb:taiko-drum` | Drum Presets | taiko drum | drum grid |
| `jb:melodic-drum` | Drum Presets | melodic drum | drum grid |
| `jb:drum-synth` | Drum Presets | drum synth | drum grid |
| `jb:tom-tom` | Drum Presets | tom-tom | drum grid |
| `jb:metal-pipe` | Drum Presets | metal pipe | drum grid |
| `jb:synth-kick` | Drum Presets | synth kick | editor |
| `jb:guitar-fret-noise` | Novelty Presets | guitar fret noise | editor |
| `jb:fifth-saw-lead` | Novelty Presets | fifth saw lead | editor |
| `jb:fifth-swell` | Novelty Presets | fifth swell | editor |
| `jb:soundtrack` | Novelty Presets | soundtrack | editor |
| `jb:reverse-cymbal` | Novelty Presets | reverse cymbal | drum grid |
| `jb:seashore` | Novelty Presets | seashore | drum grid |
| `jb:bird-tweet` | Novelty Presets | bird tweet | editor |
| `jb:telephone-ring` | Novelty Presets | telephone ring | editor |
| `jb:helicopter` | Novelty Presets | helicopter | drum grid |
| `jb:applause` | Novelty Presets | applause | drum grid |
| `jb:gunshot` | Novelty Presets | gunshot | drum grid |
| `jb:scoot` | Novelty Presets | scoot | editor |
| `jb:buzz-saw` | Novelty Presets | buzz saw | editor |
| `jb:mosquito` | Novelty Presets | mosquito | editor |
| `jb:breathing` | Novelty Presets | breathing | drum grid |
| `jb:klaxon-synth` | Novelty Presets | klaxon synth | drum grid |
| `jb:theremin` | Novelty Presets | theremin | editor |
| `jb:sonar-ping` | Novelty Presets | sonar ping | editor |
| `jb:wave-rounded` | Raw wave | rounded | editor |
| `jb:wave-triangle` | Raw wave | triangle | editor |
| `jb:wave-square` | Raw wave | square | editor |
| `jb:wave-1-4-pulse` | Raw wave | 1/4 pulse | editor |
| `jb:wave-1-8-pulse` | Raw wave | 1/8 pulse | editor |
| `jb:wave-sawtooth` | Raw wave | sawtooth | editor |
| `jb:wave-double-saw` | Raw wave | double saw | editor |
| `jb:wave-double-pulse` | Raw wave | double pulse | editor |
| `jb:wave-spiky` | Raw wave | spiky | editor |
| `jb:wave-sine` | Raw wave | sine | editor |
| `jb:wave-flute` | Raw wave | flute | editor |
| `jb:wave-harp` | Raw wave | harp | editor |
| `jb:wave-sharp-clarinet` | Raw wave | sharp clarinet | editor |
| `jb:wave-soft-clarinet` | Raw wave | soft clarinet | editor |
| `jb:wave-alto-sax` | Raw wave | alto sax | editor |
| `jb:wave-bassoon` | Raw wave | bassoon | editor |
| `jb:wave-trumpet` | Raw wave | trumpet | editor |
| `jb:wave-electric-guitar` | Raw wave | electric guitar | editor |
| `jb:wave-organ` | Raw wave | organ | editor |
| `jb:wave-pan-flute` | Raw wave | pan flute | editor |
| `jb:wave-glitch` | Raw wave | glitch | editor |
| `jb:noise-retro` | Raw noise | retro | drum grid |
| `jb:noise-white` | Raw noise | white | drum grid |
| `jb:noise-clang` | Raw noise | clang | drum grid |
| `jb:noise-buzz` | Raw noise | buzz | drum grid |
| `jb:noise-hollow` | Raw noise | hollow | drum grid |
| `jb:noise-shine` | Raw noise | shine | drum grid |
| `jb:noise-deep` | Raw noise | deep | drum grid |
| `jb:noise-cutter` | Raw noise | cutter | drum grid |
| `jb:noise-metallic` | Raw noise | metallic | drum grid |

## sfxr · 11 sounds

| ID | Family | Sound | Mode |
| --- | --- | --- | --- |
| `sfxr:pickupcoin` | jsfxr | pickupCoin | one-shot |
| `sfxr:lasershoot` | jsfxr | laserShoot | one-shot |
| `sfxr:explosion` | jsfxr | explosion | one-shot |
| `sfxr:powerup` | jsfxr | powerUp | one-shot |
| `sfxr:hithurt` | jsfxr | hitHurt | one-shot |
| `sfxr:jump` | jsfxr | jump | one-shot |
| `sfxr:blipselect` | jsfxr | blipSelect | one-shot |
| `sfxr:synth` | jsfxr | synth | one-shot |
| `sfxr:tone` | jsfxr | tone | one-shot |
| `sfxr:click` | jsfxr | click | one-shot |
| `sfxr:random` | jsfxr | random | one-shot |

## zz · 10 sounds

| ID | Family | Sound | Mode |
| --- | --- | --- | --- |
| `zz:default` | ZzFX | Default | one-shot |
| `zz:pickup` | ZzFX | Pickup | one-shot |
| `zz:powerup` | ZzFX | Powerup | one-shot |
| `zz:jump` | ZzFX | Jump | one-shot |
| `zz:shoot` | ZzFX | Shoot | one-shot |
| `zz:blip` | ZzFX | Blip | one-shot |
| `zz:hit` | ZzFX | Hit | one-shot |
| `zz:explosion` | ZzFX | Explosion | one-shot |
| `zz:music` | ZzFX | Music | one-shot |
| `zz:random` | ZzFX | Random | one-shot |
