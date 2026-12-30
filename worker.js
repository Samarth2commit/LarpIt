// Cloudflare entry point. Files in dist/ are served first; only /api/ reaches this code.
import * as health from './api/health.js';
import * as sam from './api/sam.js';
import * as roast from './api/roast.js';

const routes = { '/api/health': health, '/api/sam': sam, '/api/roast': roast };

export default {
  async fetch(req) {
    const route = routes[new URL(req.url).pathname]; if (!route) return Response.json({ error: 'not found' }, { status: 404 });
    if (!['GET', 'POST'].includes(req.method) || !route[req.method]) return new Response(null, { status: 405 });
    // The visitor limit in lib/claude.js reads x-forwarded-for, which a visitor can fake. Cloudflare sets cf-connecting-ip itself.
    const headers = new Headers(req.headers); headers.set('x-forwarded-for', req.headers.get('cf-connecting-ip') || 'local');
    return route[req.method](new Request(req, { headers }));
  },
};
