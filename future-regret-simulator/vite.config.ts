import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Serves /api/futures during `npm run dev` and `npm run preview` with the same
 * handler Vercel runs in production. Put ANTHROPIC_API_KEY in
 * future-regret-simulator/.env.local (git-ignored) to use real AI locally.
 */
function apiRoutes(): Plugin {
  type Handler = { GET: () => Response; POST: (r: Request) => Promise<Response> };
  const mount = (
    middlewares: import('vite').Connect.Server,
    load: () => Promise<Handler>,
  ) => {
    middlewares.use('/api/futures', async (req, res) => {
      try {
        const chunks: Buffer[] = [];
        for await (const c of req) chunks.push(c as Buffer);
        const request = new Request(`http://localhost${req.originalUrl ?? '/api/futures'}`, {
          method: req.method,
          headers: req.headers as Record<string, string>,
          body: req.method === 'POST' ? Buffer.concat(chunks) : undefined,
        });
        const api = await load();
        const response = req.method === 'POST' ? await api.POST(request) : api.GET();
        res.statusCode = response.status;
        response.headers.forEach((v, k) => res.setHeader(k, v));
        res.end(await response.text());
      } catch (err) {
        console.error(err);
        res.statusCode = 500;
        res.end(JSON.stringify({ error: 'Local API error' }));
      }
    });
  };
  return {
    name: 'local-api-routes',
    configureServer(server) {
      mount(server.middlewares, () => server.ssrLoadModule('/api/futures.ts') as Promise<Handler>);
    },
    configurePreviewServer(server) {
      mount(server.middlewares, () => import('./api/futures.ts') as Promise<Handler>);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Expose server-only secrets from .env files to the local API handler (never to the browser)
  const env = loadEnv(mode, process.cwd(), '');
  if (env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_API_KEY) {
    process.env.ANTHROPIC_API_KEY = env.ANTHROPIC_API_KEY;
  }
  return {
    plugins: [react(), apiRoutes()],
  };
});
