import 'dotenv/config';
import path from 'node:path';
import express from 'express';
import { createBaseApp } from './server/app.ts';
import { syncYouTubeVideos } from './server/youtubeService.ts';

async function startServer(): Promise<void> {
  const app = createBaseApp();
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Ask Aanmeegam server running on http://0.0.0.0:${port}`);
    // Pre-warm YouTube feed cache in the background without blocking startup
    syncYouTubeVideos(false).catch((err) => {
      console.warn('Initial YouTube feed sync deferred:', err instanceof Error ? err.message : err);
    });
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
