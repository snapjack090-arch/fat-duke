// Gebruik: node stem.mjs <regels.json> <uitvoermap>
// regels.json: { "voice": "am_fenrir", "speed": 1.08, "lines": ["...", "..."] }
// Maakt per regel een wav, en in kort/ een versie zonder stiltes. duren.json bevat de lengtes in seconden.
// Zet FFMPEG op het pad van ffmpeg als dat niet in PATH staat.
import { KokoroTTS } from 'kokoro-js';
import { env } from '@huggingface/transformers';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';

// Korte modelmap: Windows kan het model niet openen als het pad langer is dan 260 tekens.
env.cacheDir = process.env.KOKORO_CACHE ?? path.join(os.tmpdir(), 'kokoro');

const [, , input, outDir] = process.argv;
const cfg = JSON.parse(fs.readFileSync(input, 'utf8').replace(/^\uFEFF/, ''));
const kort = path.join(outDir, 'kort');
fs.mkdirSync(kort, { recursive: true });

const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
  dtype: 'q8',
  device: 'cpu',
});

const durations = [];
for (const [i, line] of cfg.lines.entries()) {
  const audio = await tts.generate(line, { voice: cfg.voice, speed: cfg.speed ?? 1 });
  const file = path.join(outDir, `regel-${i + 1}.wav`);
  await audio.save(file);
  const seconds = audio.audio.length / audio.sampling_rate;
  durations.push(Number(seconds.toFixed(3)));
  console.log(`${path.basename(file)}  ${seconds.toFixed(2)}s  ${line}`);
}
fs.writeFileSync(path.join(outDir, 'duren.json'), JSON.stringify(durations));

// Knip stiltes aan begin en eind weg en zet elke regel op hetzelfde volume, voor de montage.
const stil = 'silenceremove=start_periods=1:start_threshold=-42dB';
const lengtes = cfg.lines.map((_, i) => {
  const uit = path.join(kort, `r${i + 1}.wav`);
  execFileSync(process.env.FFMPEG ?? 'ffmpeg', ['-v', 'error', '-y', '-i', path.join(outDir, `regel-${i + 1}.wav`),
    '-af', `${stil},areverse,${stil},areverse,loudnorm=I=-15:TP=-1.5:LRA=7,aresample=48000`,
    '-ac', '1', '-c:a', 'pcm_s16le', '-fflags', '+bitexact', uit]);
  return Number(((fs.statSync(uit).size - 44) / 2 / 48000).toFixed(3));
});
fs.writeFileSync(path.join(kort, 'duren.json'), JSON.stringify(lengtes));
console.log('zonder stiltes', JSON.stringify(lengtes));
execFileSync(process.execPath, [path.join(import.meta.dirname, 'stem-gelijk.mjs'), kort], { stdio: 'inherit' });
