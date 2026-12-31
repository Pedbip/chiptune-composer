# Origem dos sons e limites

O catálogo contém 500 entradas. Há nomes e ondas equivalentes em bancos diferentes. Os presets com variação aleatória geram novos sons por semente. As prévias do catálogo usam a semente 91, um disparo de até 1,125 s e uma janela total de 1,5 s. A maioria das notas usa dó central, com registro mais grave para baixos. O teste de percussão usa a posição 4.

| ID | Origem | Conteúdo disponível |
| --- | --- | --- |
| bb | [BeepBox 4.2.2](https://github.com/johnnesky/beepbox/tree/v4.2.2) | 176 presets, 9 tipos editáveis e 14 ondas ou ruídos avulsos |
| jb | [JummBox 2.6](https://github.com/jummbus/jummbox/tree/f745b1c83e46359227a7e324d5f05075c306ac3b) | 187 presets, 10 tipos editáveis e 30 ondas ou ruídos avulsos |
| m8 | [Magical 8bit Plug 2](https://ymck.net/app/magical-8bit-plug-en) | 7 formas de onda do VST3, 73 alturas por forma de onda |
| sfxr | [jsfxr](https://github.com/chr15m/jsfxr/tree/b7b6aa27d62f8f356db267276bf54b451555c49d) | 11 geradores de efeitos |
| zz | [ZzFX 1.4.1](https://github.com/KilledByAPixel/ZzFX/tree/7e0cd48da2c1cb6b16b4a7ad7e87bf3f0cf321b8) | 10 modos do gerador, incluindo Default e Random |
| chip | Síntese local | 46 timbres editáveis, incluindo 12 de Pulso estéreo |

## Implementação

- Os 12 timbres de Pulso estéreo usam tabelas calculadas a partir dos pesos de harmônicos, osciladores de fase contínua durante cada nota, ruído com semente e filtros de difusão. O renderizador desse conjunto independe de amostras, respostas ao impulso gravadas ou de um arquivo de referência.

- Os módulos de BeepBox e JummBox contêm os sintetizadores, configurações e bancos de instrumentos do EditorConfig. Foram compilados para Node com esbuild, e o do JummBox passou primeiro pelo TypeScript. A adaptação fornece informações de ambiente mínimas e vincula as rotinas dinâmicas do JummBox ao seu próprio módulo. O [editor BeepBox offline](https://www.beepbox.co/beepbox_offline.html) está incluído para edição manual. O [editor JummBox](https://jummb.us/) é separado. A partitura simplificada não implementa todas as funções das interfaces, como automações globais do canal mod.
- O jsfxr usa o buffer de amostras normalizadas, com proteção de divisão por zero no envelope. O ZzFX usa buildSamples e as rotinas de geração do editor sem os controles da tela. Os avisos de licença acompanham os módulos em `assets/engines`.
- As 511 gravações mono do Magical foram produzidas localmente com notas isoladas no VST3 oficial para Windows, edição 241023. Amostras de um segundo, 44.100 Hz, PCM 16-bit com compressão sem perdas. O banco inclui três larguras de pulso, triângulo e três algoritmos de ruído. O instrumento virtual em si fica fora do pacote. Para refazer o banco com uma cópia local, use Python, NumPy e pedalboard com `python scripts/capture.py caminho/Magical8bitPlug2.vst3 novo-banco.json`. A reprodução das gravações não requer esses programas.
- Os perfis de chips usam oscilações, tabelas, registradores de deslocamento para ruído, envelopes e modulação. São interpretações sonoras. O motor não impõe limites de canais nem reproduz registradores ou temporização exata de consoles. As referências de projeto foram [envelopes de instrumentos no FamiStudio](https://famistudio.org/doc/instruments/) e [documentação dos sistemas no Furnace](https://github.com/tildearrow/furnace/tree/master/doc/7-systems) para NES, Game Boy, C64, AY, PSG, VRC6, FDS, N163, PC Engine, PC Speaker, POKEY e FM. Os perfis FM locais têm dois operadores. Use os instrumentos FM dos bancos bb e jb para editar quatro operadores.
- As prévias são sons de teste. A partitura de exemplo é original. Não há faixas de jogos ou músicas externas usadas como banco.
