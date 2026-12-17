// Small original demo instrumental. No external service or copyrighted recording.
import { writeFileSync } from 'node:fs';

const sampleRate = 22_050;
const durationSeconds = 32;
const samples = new Float32Array(sampleRate * durationSeconds);

function addNote(midi, start, duration, volume) {
  const frequency = 440 * 2 ** ((midi - 69) / 12);
  const firstSample = Math.floor(start * sampleRate);
  const sampleCount = Math.min(Math.floor(duration * sampleRate), samples.length - firstSample);

  for (let index = 0; index < sampleCount; index++) {
    const time = index / sampleRate;
    const attack = Math.min(time / 0.018, 1);
    const release = Math.min((duration - time) / 0.25, 1);
    const envelope = attack * release * Math.exp(-2.4 * time);
    const wave = Math.sin(2 * Math.PI * frequency * time)
      + 0.24 * Math.sin(2 * Math.PI * frequency * 2 * time)
      + 0.08 * Math.sin(2 * Math.PI * frequency * 3 * time);

    samples[firstSample + index] += wave * envelope * volume;

    // A quiet delay softens the simple piano-like tone.
    const echoSample = firstSample + index + Math.floor(sampleRate * 0.23);
    if (echoSample < samples.length) {
      samples[echoSample] += wave * envelope * volume * 0.15;
    }
  }
}

const chords = [
  [48, 55, 60, 64],
  [45, 52, 57, 60],
  [41, 48, 53, 57],
  [43, 50, 55, 59],
];
const melody = [
  [72, 76, 79, 76, 74, 72],
  [69, 72, 76, 74, 72, 69],
  [69, 72, 77, 76, 72, 69],
  [67, 71, 74, 72, 71, 67],
];

for (let bar = 0; bar < 8; bar++) {
  const start = bar * 4;
  const chord = chords[bar % chords.length];

  for (let step = 0; step < 8; step++) {
    addNote(chord[step % chord.length], start + step * 0.5, 1.8, 0.15);
  }
  melody[bar % melody.length].forEach((midi, index) => {
    addNote(midi, start + 0.25 + index * 0.5, 1.25, 0.12);
  });
}

const headerBytes = 44;
const bytesPerSample = 2;
const sampleBytes = samples.length * bytesPerSample;
const wav = Buffer.alloc(headerBytes + sampleBytes);

// WAV mono em PCM de 16 bits.
wav.write('RIFF', 0);
wav.writeUInt32LE(36 + sampleBytes, 4);
wav.write('WAVEfmt ', 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(sampleRate, 24);
wav.writeUInt32LE(sampleRate * bytesPerSample, 28);
wav.writeUInt16LE(bytesPerSample, 32);
wav.writeUInt16LE(16, 34);
wav.write('data', 36);
wav.writeUInt32LE(sampleBytes, 40);

for (let index = 0; index < samples.length; index++) {
  const time = index / sampleRate;
  const fade = Math.min(time / 0.5, (durationSeconds - time) / 0.8, 1);
  const amplitude = Math.max(-1, Math.min(1, samples[index] * fade));
  wav.writeInt16LE(Math.round(amplitude * 32_767), headerBytes + index * bytesPerSample);
}

writeFileSync(new URL('../public/audio/trilha.wav', import.meta.url), wav);
console.log(`Trilha instrumental criada: ${durationSeconds}s, ${(wav.length / 1024 / 1024).toFixed(2)} MB.`);
