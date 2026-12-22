// Shared by the server functions. The key stays on the server and is never sent to the browser.
import Anthropic from '@anthropic-ai/sdk';

const visits = new Map(), WINDOW = 10 * 60 * 1000, LIMIT = 40;
export function tooMany(req) {
  const who = (req.headers.get('x-forwarded-for') || 'local').split(',')[0].trim(), now = Date.now(), list = (visits.get(who) || []).filter(t => now - t < WINDOW);
  list.push(now); visits.set(who, list); if (visits.size > 5000) visits.clear(); return list.length > LIMIT;
}
export const text = (v, max) => (typeof v === 'string' && v.trim() && v.length <= max ? v.trim() : null);
export function cleanClaims(list) {
  if (!Array.isArray(list) || list.length > 12) return null;
  const out = list.map(c => ({ at: text(c?.at, 8), claim: text(c?.claim, 200) })); return out.every(c => c.at && c.claim) ? out : null;
}
// Returns the parsed answer, or null when anything goes wrong.
export async function ask({ system, input, schema }) {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  try {
    const r = await new Anthropic({ timeout: 6000, maxRetries: 0 }).messages.create({
      model: 'claude-haiku-5-5', max_tokens: 400, thinking: { type: 'disabled' }, system,
      output_config: { format: { type: 'json_schema', schema } }, messages: [{ role: 'user', content: JSON.stringify(input) }],
    });
    if (r.stop_reason !== 'end_turn') return null;
    return JSON.parse(r.content.filter(b => b.type === 'text').map(b => b.text).join(''));
  } catch (e) { console.error('AI call failed:', e instanceof Anthropic.APIError ? e.status : e.name); return null; }
}
