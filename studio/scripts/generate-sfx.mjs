import fs from 'node:fs';
import path from 'node:path';

const SAMPLE_RATE = 44100;
const outDir = path.resolve('public', 'audio');
fs.mkdirSync(outDir, { recursive: true });

function writeStereoWav(filename, durationSec, generatorFn) {
  const numSamples = Math.floor(SAMPLE_RATE * durationSec);
  const numChannels = 2;
  const bytesPerSample = 2;
  const dataSize = numSamples * numChannels * bytesPerSample;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * numChannels * bytesPerSample, 28);
  buffer.writeUInt16LE(numChannels * bytesPerSample, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const t = i / SAMPLE_RATE;
    const [left, right] = generatorFn(t, durationSec, i);
    buffer.writeInt16LE(Math.floor(Math.max(-1, Math.min(1, left)) * 32767), 44 + i * 4);
    buffer.writeInt16LE(Math.floor(Math.max(-1, Math.min(1, right)) * 32767), 44 + i * 4 + 2);
  }

  fs.writeFileSync(path.join(outDir, filename), buffer);
}

// 1. Ambient Tech-Editorial Drone + Rhythmic Pulse (15s, 110 BPM)
writeStereoWav('bgm-drone.wav', 15.0, (t, dur) => {
  const envIn = Math.min(1, t / 1.8);
  const envOut = Math.min(1, (dur - t) / 1.8);
  const beatPhase = (t * (110 / 60)) % 1;
  const pulse = Math.exp(-beatPhase * 5.5) * 0.28;

  const sub = Math.sin(2 * Math.PI * 65.41 * t) * (0.28 + pulse);
  const fifth = Math.sin(2 * Math.PI * 98.0 * t) * 0.16;
  const midArp = Math.sin(2 * Math.PI * (261.63 + (Math.floor(t * 2) % 3) * 65) * t) * pulse * 0.35;
  const air = Math.sin(2 * Math.PI * 523.25 * t) * (0.05 + pulse * 0.15);

  const mix = (sub + fifth + midArp + air) * envIn * envOut;
  const spread = Math.sin(2 * Math.PI * 0.5 * t) * 0.03;
  return [mix + spread, mix - spread];
});

// 2. Sub-Bass Impact Hit (2.0s)
writeStereoWav('impact-hit.wav', 2.0, (t) => {
  const freq = 115 * Math.exp(-t * 9) + 38;
  const boom = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 2.5) * 0.72;
  const snap = (Math.random() * 2 - 1) * Math.exp(-t * 30) * 0.3;
  return [boom + snap, boom + snap];
});

// 3. Metallic Light Whoosh (1.6s)
let lp = 0;
writeStereoWav('light-whoosh.wav', 1.6, (t, dur) => {
  const norm = t / dur;
  const env = Math.sin(Math.PI * norm) ** 2;
  lp = lp * 0.82 + (Math.random() * 2 - 1) * 0.18;
  const sheen = Math.sin(2 * Math.PI * (920 + norm * 480) * t) * 0.08 * env;
  const sig = lp * env * 0.5 + sheen;
  return [sig * Math.cos(norm * Math.PI * 0.5), sig * Math.sin(norm * Math.PI * 0.5)];
});

// 4. Tactile UI Cursor Click Pop (0.25s)
writeStereoWav('ui-click.wav', 0.25, (t) => {
  const pop = Math.sin(2 * Math.PI * (1400 * Math.exp(-t * 35) + 320) * t) * Math.exp(-t * 26) * 0.55;
  return [pop, pop];
});

// 5. Harmonic Section Transition Chime (1.8s)
writeStereoWav('text-riser.wav', 1.8, (t) => {
  const env = Math.min(1, t / 0.12) * Math.exp(-t * 2.1);
  const sig =
    (Math.sin(2 * Math.PI * 523.25 * t) * 0.16 +
      Math.sin(2 * Math.PI * 659.25 * t) * 0.12 +
      Math.sin(2 * Math.PI * 783.99 * t) * 0.1) *
    env;
  return [sig * 0.96, sig * 1.04];
});

console.log('[SFX] 5 file audio stereo berhasil disiapkan di public/audio/');
