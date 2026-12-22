// First Sarvam call. Run: node --env-file=.env scripts/first-call.mjs
import { SarvamAIClient } from 'sarvamai';
import fs from 'node:fs';
const client = new SarvamAIClient({ apiSubscriptionKey: process.env.SARVAM_API_KEY });
const r = await client.textToSpeech.convert({ text: 'अरे यार! मैं on the way हूँ, बस five minutes!', language_code: 'hi-IN', model: 'bulbul:v3', speaker: 'shubh', output_audio_codec: 'mp3', speech_sample_rate: 24000 });
fs.writeFileSync('first-call.mp3', Buffer.from(r.audios.join(''), 'base64'));
console.log('request', r.request_id, '-> first-call.mp3', fs.statSync('first-call.mp3').size, 'bytes');
