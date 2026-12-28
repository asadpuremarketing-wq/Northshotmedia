import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

try { process.loadEnvFile('.env'); } catch { /* no .env: host environment variables are used */ }

/** Answers the contact form in the local preview. On the live site api/inquiry.mjs does. */
const inquiryPreview = {
  name: 'inquiry-preview',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use('/api/inquiry', async (req, res) => {
        const chunks = [];
        for await (const c of req) chunks.push(c);
        const { handleInquiry } = await import('./email/inquiry.mjs');
        const answer = await handleInquiry(new Request(`http://${req.headers.host}/api/inquiry`, {
          method: req.method, headers: { origin: req.headers.origin ?? '' }, body: chunks.length ? Buffer.concat(chunks) : undefined,
        }));
        res.writeHead(answer.status, { 'Content-Type': 'application/json' }).end(await answer.text());
      });
    },
  },
};

export default defineConfig({
  // Until PUBLIC_SITE_URL is set the site builds with this dummy domain and tells search engines not to index it.
  site: process.env.PUBLIC_SITE_URL || 'https://northshotmedia.example',
  integrations: [sitemap(), inquiryPreview],
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
});
