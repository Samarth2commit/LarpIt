// Makes public/audio/v/*.mp3, src/voices.json (Hinglish) and src/voices-en.json (English) with Sarvam. Skips lines that already exist.
import { SarvamAIClient } from 'sarvamai';
import fs from 'node:fs'; import { createHash } from 'node:crypto'; import { execFileSync } from 'node:child_process';
import { LINES } from '../src/lines.js'; import { EN } from '../src/lang.js';
const WHO = { lalit: ['rahul', 1.12], sam: ['shubh', 1.12], driver: ['kabir', 1.08], mate: ['sumit', .95] };
const client = new SarvamAIClient({ apiSubscriptionKey: process.env.SARVAM_API_KEY, maxRetries: 4 }), dir = 'public/audio/v/', out = { hi: {}, en: {} }; let made = 0, bad = 0;
// English voices read the English text. Words in capitals are for the eye only, so they are not spelled out.
const english = t => (EN[t] ?? t).replace(/\b[A-Z]{3,}\b/g, w => (w === 'GPS' ? w : w.toLowerCase())).replace(/["…]/g, m => (m === '…' ? '... ' : ''));
const todo = Object.entries(LINES).flatMap(([t, [who, spoken]]) => [['hi', t, who, spoken], ['en', t, who, english(t)]]);
fs.mkdirSync(dir, { recursive: true });
await Promise.all([1, 2, 3, 4, 5].map(async () => { for (let l; (l = todo.shift());) {
  const [lang, text, who, spoken] = l, [speaker, pace] = WHO[who], id = createHash('md5').update((lang === 'en' ? 'en' : '') + speaker + pace + spoken).digest('hex').slice(0, 8), f = `${dir}${id}.mp3`;
  try {
    if (!fs.existsSync(f)) {
      const r = await client.textToSpeech.convert({ text: spoken, language_code: lang + '-IN', model: 'bulbul:v3', speaker, pace, temperature: .8, output_audio_codec: 'mp3', speech_sample_rate: 24000 });
      fs.writeFileSync(f + '.raw', Buffer.from(r.audios.join(''), 'base64'));   // trim the silence at both ends and even out the loudness
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'mp3', '-i', f + '.raw', '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5', '-ar', '24000', '-ac', '1', '-b:a', '48k', f]); fs.unlinkSync(f + '.raw'); made++;
    }
    out[lang][text] = [id, +(+execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f])).toFixed(2)];
  } catch (e) { bad++; console.log('FAILED', text, e.statusCode || '', String(e.message).slice(0, 120)); }
} }));
for (const [lang, file] of [['hi', 'voices'], ['en', 'voices-en']]) {
const o = out[lang], sorted = Object.fromEntries(Object.keys(LINES).filter(k => o[k]).map(k => [k, o[k]]));
fs.writeFileSync(`src/${file}.json`, JSON.stringify(sorted, null, 1)); const d = Object.values(sorted).map(v => v[1]);
console.log(`${lang}: ${d.length} lines ready, ${made} new, ${bad} failed. Shortest ${Math.min(...d)}s, longest ${Math.max(...d)}s`);
}
