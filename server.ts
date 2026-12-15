import express, { Request, Response } from 'express';
import path from 'path';
import app, { renderHtmlWithSeo } from './backend/app.js';

const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// File chạy trên máy cá nhân / VPS. Trên Vercel dùng api/index.ts thay thế.
async function startServer() {
  if (!isProduction) {
    // In dev: mount Vite middlewares
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // In production: serve static assets, and inject live SEO tags into HTML responses
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath, { index: false }));
    app.get('*', (req: Request, res: Response) => {
      void renderHtmlWithSeo(req, res);
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`🌸 Wedding Invitation Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
