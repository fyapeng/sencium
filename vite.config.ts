import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { appendFile, mkdir } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { validateFeedbackPayload } from './src/server/feedbackCore';

const LOCAL_INBOX_PATH =
  'C:/Users/ENAN/.gemini/antigravity/brain/4fd973ea-cbee-44bd-a819-d5b4f5585c2c/scratch/local-feedback-inbox.jsonl';

function localFeedbackPreviewPlugin(): Plugin {
  return {
    name: 'local-feedback-preview',
    configureServer(server) {
      server.middlewares.use('/api/feedback', async (req, res, next) => {
        if (req.method !== 'POST') return next();
        try {
          const chunks: Buffer[] = [];
          let totalBytes = 0;
          for await (const chunk of req) {
            const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
            totalBytes += buf.length;
            if (totalBytes > 32 * 1024) {
              res.statusCode = 413;
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(JSON.stringify({ ok: false, error: '反馈内容过大。' }));
              return;
            }
            chunks.push(buf);
          }

          const rawBody = JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>;
          const clientIp = req.socket.remoteAddress || '127.0.0.1';
          const verdict = validateFeedbackPayload(rawBody, clientIp);

          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          if (verdict.action === 'honeypot') {
            res.statusCode = 200;
            res.end(JSON.stringify({ ok: true, referenceId: 'FB-ACCEPTED', mode: 'preview' }));
            return;
          }
          if (verdict.action === 'reject') {
            res.statusCode = verdict.status;
            res.end(JSON.stringify({ ok: false, error: verdict.error }));
            return;
          }

          const referenceId = `FB-${randomUUID().slice(0, 8).toUpperCase()}`;
          await mkdir(dirname(LOCAL_INBOX_PATH), { recursive: true });
          await appendFile(
            LOCAL_INBOX_PATH,
            JSON.stringify({ referenceId, ...verdict.data }) + '\n',
            'utf8',
          );

          res.statusCode = 200;
          res.end(JSON.stringify({ ok: true, referenceId, mode: 'preview' }));
        } catch {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: false, error: '提交格式无效，请重试。' }));
        }
      });
    },
  };
}

// Inline the small HLS indexes and decoder headers to avoid three serial
// requests before the first frame. Native HLS uses the same files on disk.
const filmPath = '/brand/jin/v7/';
const filmHeaders = Object.fromEntries(
  readdirSync('public' + filmPath)
    .filter(name => name.endsWith('.m3u8') || name.endsWith('-init.mp4'))
    .map(name => {
      const mime = name.endsWith('.m3u8') ? 'application/vnd.apple.mpegurl' : 'video/mp4';
      const data = readFileSync('public' + filmPath + name).toString('base64');
      return [filmPath + name, 'data:' + mime + ';base64,' + data];
    }),
);

export default defineConfig({
  define: { __FILM_HEADERS__: JSON.stringify(filmHeaders) },
  plugins: [react(), tailwindcss(), localFeedbackPreviewPlugin()],
  base: '/',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'motion-vendor': ['framer-motion'],
          'icons-vendor': ['lucide-react'],
          'markdown-katex': ['react-markdown', 'remark-gfm', 'remark-math', 'rehype-katex', 'katex'],
        },
      },
    },
  },
});
