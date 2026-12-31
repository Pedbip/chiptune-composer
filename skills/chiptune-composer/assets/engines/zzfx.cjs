class AudioContext {}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ZzFX/presets.js
var presets_exports = {};
__export(presets_exports, {
  AddPresetSound: () => AddPresetSound,
  ZZFX: () => ZZFX
});
module.exports = __toCommonJS(presets_exports);

// ZzFX/ZzFX.js
var ZZFX = {
  // master volume scale
  volume: 0.3,
  // sample rate for audio
  sampleRate: 44100,
  // create shared audio context
  audioContext: new AudioContext(),
  // play a sound from zzfx paramerters
  play: function(...parameters) {
    return this.playSamples([this.buildSamples(...parameters)]);
  },
  // play an array of samples
  playSamples: function(sampleChannels, volumeScale = 1, rate = 1, pan = 0, loop = false) {
    const channelCount = sampleChannels.length;
    const sampleLength = sampleChannels[0].length;
    const buffer = this.audioContext.createBuffer(channelCount, sampleLength, this.sampleRate);
    const source = this.audioContext.createBufferSource();
    sampleChannels.forEach((c, i) => buffer.getChannelData(i).set(c));
    source.buffer = buffer;
    source.playbackRate.value = rate;
    source.loop = loop;
    const gainNode = this.audioContext.createGain();
    gainNode.gain.value = this.volume * volumeScale;
    gainNode.connect(this.audioContext.destination);
    source.gainNode = gainNode;
    const pannerNode = new StereoPannerNode(this.audioContext, { "pan": pan });
    source.connect(pannerNode).connect(gainNode);
    source.start();
    return source;
  },
  // build an array of samples
  buildSamples: function(volume = 1, randomness = 0.05, frequency = 220, attack = 0, sustain = 0, release = 0.1, shape = 0, shapeCurve = 1, slide = 0, deltaSlide = 0, pitchJump = 0, pitchJumpTime = 0, repeatTime = 0, noise = 0, modulation = 0, bitCrush = 0, delay = 0, sustainVolume = 1, decay = 0, tremolo = 0, filter = 0) {
    let sampleRate = this.sampleRate, PI2 = Math.PI * 2, abs = Math.abs, sign = (v) => v < 0 ? -1 : 1, startSlide = slide *= 500 * PI2 / sampleRate / sampleRate, startFrequency = frequency *= (1 + randomness * 2 * Math.random() - randomness) * PI2 / sampleRate, modOffset = 0, repeat = 0, crush = 0, jump = 1, length, b, t = 0, i = 0, s = 0, r = 1, f, quality = 2, w = PI2 * abs(filter) * 2 / sampleRate, cos = Math.cos(w), alpha = Math.sin(w) / 2 / quality, a0 = 1 + alpha, a1 = -2 * cos / a0, a2 = (1 - alpha) / a0, b0 = (1 + sign(filter) * cos) / 2 / a0, b1 = -(sign(filter) + cos) / a0, b2 = b0, x2 = 0, x1 = 0, y2 = 0, y1 = 0;
    const minAttack = 9;
    attack = attack * sampleRate || minAttack;
    decay *= sampleRate;
    sustain *= sampleRate;
    release *= sampleRate;
    delay *= sampleRate;
    deltaSlide *= 500 * PI2 / sampleRate ** 3;
    modulation *= PI2 / sampleRate;
    pitchJump *= PI2 / sampleRate;
    pitchJumpTime *= sampleRate;
    repeatTime = repeatTime * sampleRate | 0;
    length = attack + decay + sustain + release + delay | 0;
    b = new Float32Array(length > 0 ? length : 0);
    for (; i < length; b[i++] = s * volume) {
      if (!(++crush % (bitCrush * 100 | 0))) {
        s = shape ? shape > 1 ? shape > 2 ? shape > 3 ? shape > 4 ? (
          // wave shape
          t / PI2 % 1 < shapeCurve / 2 ? 1 : -1
        ) : (
          // 5 square duty
          Math.sin(t ** 3)
        ) : (
          // 4 noise
          Math.max(Math.min(Math.tan(t), 1), -1)
        ) : (
          // 3 tan
          1 - (2 * t / PI2 % 2 + 2) % 2
        ) : (
          // 2 saw
          1 - 4 * abs(Math.round(t / PI2) - t / PI2)
        ) : (
          // 1 triangle
          Math.sin(t)
        );
        s = (repeatTime ? 1 - tremolo + tremolo * Math.sin(PI2 * i / repeatTime) : 1) * (shape > 4 ? s : sign(s) * abs(s) ** shapeCurve) * // shape curve
        (i < attack ? i / attack : (
          // attack
          i < attack + decay ? (
            // decay
            1 - (i - attack) / decay * (1 - sustainVolume)
          ) : (
            // decay falloff
            i < attack + decay + sustain ? (
              // sustain
              sustainVolume
            ) : (
              // sustain volume
              i < length - delay ? (
                // release
                (length - i - delay) / release * // release falloff
                sustainVolume
              ) : (
                // release volume
                0
              )
            )
          )
        ));
        s = delay ? s / 2 + (delay > i ? 0 : (
          // delay
          (i < length - delay ? 1 : (length - i) / delay) * // release delay 
          b[i - delay | 0] / 2 / volume
        )) : s;
        if (filter)
          s = y1 = b2 * x2 + b1 * (x2 = x1) + b0 * (x1 = s) - a2 * y2 - a1 * (y2 = y1);
      }
      f = (frequency += slide += deltaSlide) * // frequency
      Math.cos(modulation * modOffset++);
      t += f + f * noise * ((r = r * 48271 % 2147483647) / 2 ** 30 - 1);
      if (jump && ++jump > pitchJumpTime) {
        frequency += pitchJump;
        startFrequency += pitchJump;
        jump = 0;
      }
      if (repeatTime && !(++repeat % repeatTime)) {
        frequency = startFrequency;
        slide = startSlide;
        jump ||= 1;
      }
    }
    return b;
  },
  // get frequency of a musical note on a diatonic scale
  getNote: function(semitoneOffset = 0, rootNoteFrequency = 440) {
    return rootNoteFrequency * 2 ** (semitoneOffset / 12);
  }
};

// ZzFX/presets.js
var waveShapeCount = 6;
var noteScale = Array.from({ length: 3 }, (_, j) => [ZZFX.getNote(12 * j - 33)]);
function BuildSound(volume = 1, randomness = 0.05, frequency = 220, attack = 0, sustain = 0, release = 0.1, shape = 0, shapeCurve = 1, slide = 0, deltaSlide = 0, pitchJump = 0, pitchJumpTime = 0, repeatTime = 0, noise = 0, modulation = 0, bitCrush = 0, delay = 0, sustainVolume = 1, decay = 0, tremolo = 0, filter = 0) {
  const sound = {
    volume,
    randomness,
    frequency,
    attack,
    sustain,
    release,
    shape,
    shapeCurve,
    slide,
    deltaSlide,
    pitchJump,
    pitchJumpTime,
    repeatTime,
    noise,
    modulation,
    bitCrush,
    delay,
    sustainVolume,
    decay,
    tremolo,
    filter
  };
  return sound;
}
function BuildRandomSound(lengthScale = 1, volume = 1, randomness = 0.05) {
  const R = () => Math.random(), C = () => R() < 0.5 ? R() : 0, S = () => C() ? 1 : -1, attack = R() ** 3 / 2 * lengthScale, decay = R() ** 3 / 2 * lengthScale, sustain = R() ** 3 / 2 * lengthScale, release = R() ** 3 / 2 * lengthScale, length = attack + decay + sustain + release, filter = C() ? 0 : R() < 0.5 ? 99 + R() ** 2 * 900 : R() ** 2 * 1e3 - 1500, frequency = 9 + R() ** 2 * 1e3, shape = R() * waveShapeCount | 0, shapeCurve = R() * 4, slide = C() ** 3 * 99 * S(), deltaSlide = C() ** 3 * 99 * S(), pitchJump = C() ** 2 * 500 * S(), pitchJumpTime = R() ** 2 * length, repeatTime = C() * length / 4, noise = C() ** 4, modulation = R() * C() ** 2 * 500, bitCrush = C() ** 4, delay = C() ** 3 / 2, sustainVolume = 1 - R() * 0.5, tremolo = C() ** 2 * 0.5;
  return BuildSound(
    volume,
    randomness,
    frequency,
    attack,
    sustain,
    release,
    shape,
    shapeCurve,
    slide,
    deltaSlide,
    pitchJump,
    pitchJumpTime,
    repeatTime,
    noise,
    modulation,
    bitCrush,
    delay,
    sustainVolume,
    decay,
    tremolo,
    filter
  );
}
function AddPresetSound(presetName = "Random") {
  let sound = BuildSound();
  const R = (a = 1, b = 0) => b + (a - b) * Math.random();
  if (R() < 0.5)
    sound.filter = R() < 0.5 ? 99 + R() ** 2 * 900 : R() ** 2 * 1e3 - 1500;
  sound.shapeCurve = R() * 4;
  switch (presetName) {
    case "Random": {
      sound = BuildRandomSound();
      break;
    }
    case "Default":
      break;
    case "Pickup": {
      sound.frequency = R(200, 700);
      sound.shape = R() < 0.2 ? 5 : R(2) | 0;
      sound.attack = R(0.03);
      sound.decay = R(0.05);
      sound.sustain = R(0.1);
      sound.sustainVolume = R(0.5, 1);
      sound.release = R(0.05, 0.3);
      sound.noise = R() < 0.8 ? 0 : R(0.5);
      sound.slide = R() < 0.5 ? 0 : R(-1, 1) ** 3 * 10;
      sound.deltaSlide = R() < 0.5 ? 0 : R(-1, 1) ** 3 * 200;
      sound.repeatTime = R() < 0.5 ? 0 : R(0.02, 0.1);
      sound.bitCrush = R() < 0.5 ? 0 : R(0.1);
      sound.delay = R() < 0.7 ? 0 : R(0.1);
      sound.modulation = R() < 0.8 ? 0 : R() ** 2 * 50;
      if (R() < 0.5 || !sound.tremolo && !sound.slide && !sound.deltaSlide) {
        sound.pitchJump = R(99, 500);
        sound.pitchJumpTime = R(0.04, 0.1);
      }
      break;
    }
    case "Powerup": {
      sound.frequency = R(99, 700);
      sound.shape = R() < 0.2 ? 5 : R(2) | 0;
      sound.attack = R(0.1);
      sound.decay = R(0.1, 0.3);
      sound.sustain = R(0.1, 0.3);
      sound.sustainVolume = R(0.5, 1);
      sound.release = R(0.05, 0.4);
      sound.delay = R() < 0.8 ? 0 : R(0.2);
      sound.repeatTime = R(0.02, 0.2);
      sound.slide = R() < 0.5 ? 0 : R(-1, 1) ** 3 * 20;
      sound.deltaSlide = R() < 0.5 ? 0 : R(-1, 1) ** 3 * 400;
      sound.noise = R() < 0.8 ? 0 : R(0.5);
      sound.bitCrush = R() < 0.5 ? 0 : R(0.2);
      sound.tremolo = R() < 0.5 ? 0 : R(0.5);
      sound.modulation = R() < 0.8 ? 0 : R() ** 2 * 50;
      if (R() < 0.5 || !sound.tremolo && !sound.slide && !sound.deltaSlide) {
        sound.pitchJump = R() < 0.5 ? -R(50, 200) : R(50, 500);
        sound.pitchJumpTime = !sound.pitchJump ? 0 : R(0.05, 0.2);
      }
      break;
    }
    case "Jump": {
      sound.frequency = R(50, 500);
      sound.shape = R() < 0.2 ? 5 : R(2) | 0;
      sound.attack = R(0.05);
      sound.decay = R(0.05);
      sound.sustain = R(0.05);
      sound.sustainVolume = R(0.5, 1);
      sound.release = R(0.05, 0.1);
      sound.noise = R() < 0.5 ? 0 : R(1);
      sound.slide = R() < 0.5 ? 0 : R() ** 2 * 50;
      sound.deltaSlide = R() < 0.5 && sound.slide ? 0 : R(-50, 200);
      sound.bitCrush = R() < 0.5 ? 0 : R(0.1);
      sound.delay = R() < 0.8 ? 0 : R(0.05);
      break;
    }
    case "Shoot": {
      sound.frequency = R(50, 500);
      sound.shape = R() < 0.2 ? 5 : R(2) | 0;
      sound.attack = R(0.03);
      sound.decay = R(0.05, 0.1);
      sound.sustain = R(0.2);
      sound.sustainVolume = R(0.5, 1);
      sound.release = R(0.05, 0.1);
      sound.delay = R() < 0.5 ? 0 : R(0.3);
      sound.slide = R(-1, 1) * 20;
      sound.deltaSlide = R(-1, 1) * 50;
      sound.noise = R() < 0.8 ? 0 : R(1);
      sound.modulation = R() < 0.8 ? 0 : R() ** 2 * 50;
      sound.bitCrush = R() < 0.5 ? 0 : R(0.5);
      sound.tremolo = R() < 0.5 ? 0 : R(0.3);
      if (R() < 0.4 || sound.tremolo)
        sound.repeatTime = R(0.01, 0.2);
      break;
    }
    case "Blip": {
      sound = BuildRandomSound();
      sound.attack = R(0.03);
      sound.decay = R(0.03);
      sound.sustain = R(0.04);
      sound.release = R(0.04);
      break;
    }
    case "Hit": {
      sound.frequency = R(30, 500);
      sound.shape = R(waveShapeCount) | 0;
      sound.attack = R(0.03);
      sound.decay = R(0.1);
      sound.sustain = R(0.1);
      sound.sustainVolume = R(0.4, 1);
      sound.release = R(0.2);
      sound.delay = R() < 0.5 ? 0 : R(0.2);
      sound.slide = R() < 0.5 ? 0 : R(-1, 1) ** 3 * 10;
      sound.deltaSlide = R() < 0.5 ? 0 : R(-1, 1) ** 3 * 20;
      sound.noise = R(2);
      sound.modulation = R() < 0.8 ? 0 : R() ** 2 * 50;
      sound.bitCrush = R(0.5);
      sound.tremolo = R() < 0.6 ? 0 : R(0.5);
      if (R() < 0.5 || sound.tremolo)
        sound.repeatTime = R(0.01, 0.1);
      sound.filter = R() < 0.5 ? 0 : R() < 0.5 ? 99 + R() ** 2 * 2e3 : R() ** 2 * 1e3 - 2500;
      break;
    }
    case "Explosion": {
      sound.frequency = R(30, 99);
      sound.shape = R(waveShapeCount) | 0;
      sound.attack = R(0.1);
      sound.decay = R(0.05, 0.2);
      sound.sustain = R(0.3);
      sound.sustainVolume = R(0.3, 0.5);
      sound.release = R(0.2, 0.6);
      sound.slide = R() < 0.5 ? 0 : R(-9, 9);
      sound.deltaSlide = R() < 0.5 ? 0 : R(-9, 9);
      sound.delay = R() < 0.5 ? 0 : R(0.5);
      sound.noise = R(2);
      sound.modulation = R() < 0.8 ? 0 : R() ** 2 * 99;
      sound.bitCrush = R(1, 0.1);
      sound.tremolo = R() < 0.5 ? 0 : R(0.5);
      if (R() < 0.5 || sound.tremolo)
        sound.repeatTime = R(0.05, 0.3);
      sound.filter = R() < 0.5 ? 0 : R() < 0.5 ? 99 + R() ** 2 * 2e3 : R() ** 2 * 2e3 - 3500;
      break;
    }
    case "Music": {
      sound.frequency = noteScale[R(3) | 0][0];
      sound.randomness = 0;
      sound.shape = R() < 0.2 ? 5 : R(3) | 0;
      sound.attack = R() < 0.3 ? R(0.05) : R(0.2);
      sound.decay = R(0.2);
      sound.sustain = R(1);
      sound.sustainVolume = R(0.3, 1);
      sound.release = R(0.05, 0.5);
      sound.delay = R() < 0.5 ? 0 : R(0.2);
      sound.noise = R() < 0.3 ? 0 : R(0.4);
      sound.bitCrush = R() < 0.3 ? 0 : R(0.1);
      if (R() < 0.5) {
        sound.repeatTime = R(0.1, 0.4);
        sound.tremolo = R(0.5);
      }
    }
  }
  const Fixed = (v, l = 2) => {
    if (v > 10 || v < -10)
      l = 0;
    const f = v.toFixed(l);
    return !parseFloat(f) ? 0 : f;
  };
  if (typeof sound.frequency != "string")
    sound.frequency = Fixed(sound.frequency, 0);
  sound.shapeCurve = Fixed(sound.shapeCurve, 1);
  sound.attack = Fixed(sound.attack);
  sound.sustain = Fixed(sound.sustain);
  sound.release = Fixed(sound.release);
  sound.slide = Fixed(sound.slide, 0);
  sound.deltaSlide = Fixed(sound.deltaSlide, 0);
  sound.noise = Fixed(sound.noise, 1);
  sound.pitchJump = Fixed(sound.pitchJump, 0);
  sound.pitchJumpTime = Fixed(sound.pitchJumpTime);
  sound.repeatTime = Fixed(sound.repeatTime, 2);
  sound.modulation = Fixed(sound.modulation, 1);
  sound.bitCrush = Fixed(sound.bitCrush, 1);
  sound.delay = Fixed(sound.delay);
  sound.sustainVolume = Fixed(sound.sustainVolume);
  sound.decay = Fixed(sound.decay);
  sound.tremolo = Fixed(sound.tremolo);
  sound.filter = Fixed(sound.filter, 0);
  const length = sound.attack + sound.sustain + sound.delay;
  if (sound.repeatTime > length) {
    sound.repeatTime = 0;
    sound.tremolo = 0;
  }
  if (!sound.tremolo && !sound.pitchJump && !sound.slide && !sound.deltaSlide)
    sound.repeatTime = 0;
  if (!sound.pitchJump)
    sound.pitchJumpTime = 0;
  if (parseFloat(sound.release) == 0)
    sound.release = Fixed(R(0.01), 3);
  if (sound.shape == 5 && (sound.shapeCurve < 0.1 || sound.shapeCurve > 1.9)) sound.shapeCurve = 0.1 + Math.random() * 1.8;
  return Object.fromEntries(Object.entries(sound).map(([k, v]) => [k, Number(v)]));
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AddPresetSound,
  ZZFX
});
