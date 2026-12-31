# Partitura e mixagem

A unidade é a batida de semínima, contada do zero. Uma nota é `[início, duração, altura, intensidade, bend]`. A altura aceita número MIDI, nome como `F#4` ou `Bb3`, ou lista de até quatro alturas. Dó central é `C4` ou 60. Intensidade de 0 exclusivo até 1, padrão 1. Bend linear opcional em semitons. A duração mínima é 1/24 de batida.

```json
{
  "bpm": 96, "bars": 1, "beats": 4, "tail": 0.35,
  "tracks": [
    {"id":"m8:pulse25","gain":0.45,"pan":-0.12,
     "patch":{"vibrato":0.12,"release":0.08},
     "notes":[[0,0.7,"A4"],[1.25,0.4,"E5",0.8],[2,1.4,"D5"]]},
    {"id":"chip:nes-tri","gain":0.65,
     "notes":[[0,1.9,"D2"],[2,1.8,"F2"]]}
  ]
}
```

- `bpm` de 30 a 300. Andamentos fracionários são aceitos nas pistas sintetizadas, exceto nos motores bb e jb. `bars` de 1 a 128. `beats` de 3 a 16, padrão 4. Até 360 s antes de mudar a velocidade. A duração final é (60 × beats × bars ÷ bpm + tail) ÷ speed. Use `endBeat` para substituir beats × bars por uma duração exata em batidas até o limite de compassos.
- `tail` de 0 a 10 s. `speed` de 0.4 a 2 afeta andamento e afinação juntos. `fade` em segundos no fim, padrão 0.012. A opção fadeIn suaviza o ataque inicial por 0.0015 s. Para loop exato, use tail zero e fades curtos. Se o baixo começar com estalo, desloque o primeiro ataque em 1/24 de batida. A reverberação não retorna automaticamente ao início.
- Efeitos globais opcionais em série. `hold` de 1 a 100 amostras, `crush` de 2 a 16 bits, `lowpass` de 30 a 22000 Hz, `delay` realimentação de 0 a 0.85, `echo` intervalo de 0 exclusivo a 4 segundos e `reverb` de 0 a 1. Comece com 0.3 de reverb e 0.14 de delay.
- Cada pista tem `id`, `notes` e opcionalmente `name`, `patch`, `seed`, `gain` de 0 a 3 e `pan` de −1 a 1. O motor equilibra picos antes de aplicar o ganho. `seed` inteiro controla variações aleatórias. Para conferir parâmetros atuais use `node scripts/chip.cjs show ID`.

## Motores

**bb e jb** usam os motores nativos, uma pista por canal. Para percussão marcada `drum` use números de 0 a 11. Para instrumentos tonais, 12 a 96 em bb e 12 a 108 em jb. Use múltiplos de 1/24 de batida. Em uma pista, escreva acordes como listas e evite notas sobrepostas. Acordes seguem o modo do instrumento. `patch` sobrepõe os campos do instrumento JSON, incluindo formas de onda, operadores FM, filtros, envelopes e efeitos. Ao alterar `effects`, informe a lista completa. Para ouvir vibrato e reverb, experimente `{"effects":["vibrato","reverb"],"vibrato":"light","reverb":33}`. Mantenha os controles específicos de cada motor. O editor [BeepBox](../assets/BeepBox.html) abre arquivos beepbox.json pelo menu File → Import Song.

**m8** usa as gravações de C1 a C7, uma por semitom. Notas longas repetem um trecho da amostra de 1 s. O ataque, o sustain, as modulações e o filtro são do reprodutor local. O duty vem da gravação escolhida. Não troque o campo sample para um nome inexistente.

**chip e m8** aceitam `attack`, `decay`, `release` em segundos, `sustain` de 0 a 1, `vibrato` em semitons, `vibHz`, `sweep` em semitons iniciais, `sweepTime` em segundos, `arp` como lista de intervalos em semitons, `arpHz` em passos por segundo, `steps` para níveis de volume e `cutoff` em Hz. Em chip, ajuste a onda de pulso com `duty` (0.125, 0.25, 0.5 ou 0.75), `duties` e `dutyHz` para sequências, ou `pwm` e `rate` para movimento contínuo. Em `table`, altere os pesos `harmonics`, o comprimento `table` e a resolução `bits`. Em `fm`, use `ratio` e `index`.

**sfxr e zz** são efeitos pontuais. Use `[0,2,60]` para disparar no início e limitar a duas batidas. A altura e o bend da nota não modulam o efeito. Mude `seed` para outra variação. jsfxr aceita `wave_type` de 0 a 3, `p_base_freq`, `p_freq_ramp`, `p_env_decay`, `p_duty` e outros parâmetros de Params. ZzFX aceita volume, randomness, frequency, attack, sustain, release, shape, shapeCurve, slide, deltaSlide, pitchJump, pitchJumpTime, repeatTime, noise, modulation, bitCrush, delay, sustainVolume, decay, tremolo e filter.

## Pulso estéreo

Os 12 presets do grupo funcionam por síntese direta, sem arquivos de áudio. Use `node scripts/chip.cjs list "Pulso estéreo"` e `node scripts/chip.cjs show chip:glass` para consultar os valores editáveis. Use o prefixo `chip:` em todos os IDs abaixo.

| Timbre | Uso e registro sugerido |
| --- | --- |
| glass-soft, glass | Voz quadrada suave ou aberta, de C4 a C5 |
| octave | Segunda voz uma oitava acima, cerca de metade do nível da principal |
| pedal-soft, pedal | Nota sustentada com reforço da segunda harmônica, de G3 a E4 |
| reed, chop | Palheta sustentada e resposta curta nos tempos fracos |
| sub, body | Empilhe a fundamental em C1–G1 e os ataques duas oitavas acima. O sub já realça a primeira oitava |
| thump, backbeat, hiss | Bumbo em C2, caixa e chimbal de ruído. A duração do disparo vem de `decay` em segundos. O bumbo aceita transposição, a caixa e o chimbal ignoram a altura |

- Em `patch`, use `fixedLevel: true` para preservar as intensidades relativas e desativar a normalização individual. Com esse ajuste, comece com ganhos de 0.10 para melodia, 0.08 para pedal, 0.20 para sub, 0.25 para body, 0.40 para bumbo, 0.18 para caixa e 0.05 para chimbal. Sem esse ajuste use os ganhos normais.
- Em vozes tonais, `harmonics` lista as amplitudes do fundamental em diante, até 128 valores. `phase` é a fase inicial em ciclos e `cutoff` o corte em Hz. `slope` define o expoente do filtro. `detune`, `drift` e `bite` ajustam a afinação fixa, a oscilação e o desvio inicial em cents. ADSR em segundos com sustain de 0 a 1. Use `space` e `width` de 0 a 1 para difusão e largura.
- Para abrir espaço para a batida, combine `pumpBeats` (intervalo em batidas), `pumpStart` (posição da primeira batida no ciclo) e `duck` (redução de 0 a 1) nas vozes tonais. Exemplo de parâmetros de uma pista de melodia com bumbo a cada dois tempos.

```json
{"id":"chip:glass","gain":0.10,"patch":{"fixedLevel":true,"pumpBeats":2,"pumpStart":0,"duck":0.4},"notes":[[0,1,"C4"],[2,1,"G4"]]}
```

- No nível global, `room` de 0 a 1 aciona uma rede de oito linhas de atraso moduladas. Comece com 0.5. `targetRms` de −60 a −6 dBFS define a média quadrática desejada. O limite de pico de 0.96 tem prioridade. Os dois controles são opcionais.

## Arquivos

- `mix.wav` estéreo PCM 16-bit a 44.100 Hz. `--mp3` usa FFmpeg a 192 kb/s. Se necessário, indique o caminho do executável na variável FFMPEG.
- `score.json` preserva todas as pistas e a mixagem. `beepbox.json` e `jummbox.json` contêm apenas os canais daquele motor, antes dos ajustes globais e do balanço de pistas.
- `notas.mid` é um guia de notas e duração em MIDI tipo 1. Preserva o andamento resultante. Não representa timbres, afinação do slowed, automações, efeitos nem bends. Use até 15 canais melódicos independentes.
- `--stems` grava pistas alinhadas com o processamento aplicado. Efeitos não lineares, como crush, podem mudar a soma. O comando recusa pastas não vazias, salvo com `--force`, que substitui arquivos homônimos.

## Calibração Contour

Use `"profile":"contour"` na raiz para a nova resposta dos 12 timbres de Pulso estéreo. A partitura [Orbit](../assets/orbit.json) demonstra os ajustes. Sem o perfil, as partituras mantêm os valores anteriores. O perfil usa `roomHP` de 170 Hz na entrada da sala. Ajuste entre 0 e 3000 Hz. O bumbo aceita multiplicadores `tailGain`, `subGain` e `click`.

Nas vozes tonais, use curvas em `patch`. Cada curva aceita de 1 a 64 pares em ordem crescente de posição, com interpolação linear e extremos constantes. Use `bands` com [Hz, dB] para equilibrar os harmônicos, `register` com [nota MIDI, dB] para compensar o registro e `pulseShape` com [batidas desde o ataque, ganho linear] para moldar a duração de cada nota. Na raiz, `volumeCurve` recebe [segundos da saída, dB] de −90 a +12 dB antes da normalização. Compare trechos equivalentes fora da passagem usada para ajuste.
