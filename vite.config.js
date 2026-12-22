import { defineConfig, loadEnv } from 'vite';
// Serves api/*.js on localhost the same way Vercel does online.
const localApi = () => ({
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const name = /^\/api\/([a-z]+)$/.exec(req.url.split('?')[0])?.[1]; if (!name) return next();
      try {
        const chunks = []; for await (const c of req) chunks.push(c);
        const mod = await server.ssrLoadModule(`/api/${name}.js`), fn = mod[req.method]; if (!fn) { res.statusCode = 405; return res.end(); }
        const r = await fn(new Request('http://localhost' + req.url, { method: req.method, headers: { 'content-type': 'application/json' }, body: chunks.length ? Buffer.concat(chunks) : undefined }));
        res.statusCode = r.status; res.setHeader('content-type', 'application/json'); res.end(await r.text());
      } catch (e) { console.error('api/' + name, e.message); res.statusCode = 503; res.end('{}'); }
    });
  },
});
export default defineConfig(({ mode }) => { Object.assign(process.env, loadEnv(mode, process.cwd(), 'ANTHROPIC_')); return { plugins: [localApi()], build: { chunkSizeWarningLimit: 1200 } }; });
