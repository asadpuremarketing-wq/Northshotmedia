// Lists what still has to be supplied before the site goes live. Run: npm run launch-check
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { faqs, site } from '../src/data/site.ts';
import { googleReviews, testimonials } from '../src/data/reviews.ts';

try { process.loadEnvFile('.env'); } catch { /* no .env */ }
const env = process.env, todo = [];

if (!env.PUBLIC_SITE_URL) todo.push('Set PUBLIC_SITE_URL. Search engines are blocked until you do.');
if (!env.GMAIL_APP_PASSWORD) todo.push('Set GMAIL_APP_PASSWORD. The inquiry form cannot send until you do. Steps: docs/contact-form-setup.md');
if (!env.PUBLIC_GTM_ID && !env.PUBLIC_GA_ID) todo.push('Set PUBLIC_GTM_ID or PUBLIC_GA_ID to collect analytics.');
if (!existsSync('public/media/hero.mp4')) todo.push('Add the hero montage: media-raw/hero.mp4, then npm run media.');
const dir = 'src/content/projects/';
for (const f of readdirSync(dir).filter((f) => f.endsWith('.json'))) {
  const p = JSON.parse(readFileSync(dir + f, 'utf8'));
  if (!p.image) todo.push(`Add media to ${dir}${f} (${p.type}).`);
  else if (p.video && !existsSync(`public/media/${p.video}.mp4`)) todo.push(`Missing file public/media/${p.video}.mp4, used by ${f}.`);
}
// AI image tools stamp their files. Portfolio photos should be real client work.
if (existsSync('media-raw')) for (const f of readdirSync('media-raw')) {
  if (/\.(png|jpe?g|webp)$/i.test(f) && readFileSync(`media-raw/${f}`).includes('trainedAlgorithmicMedia')) todo.push(`media-raw/${f} is tagged as AI-generated or AI-edited. Replace it with the original photo.`);
}
for (const f of faqs) if (!f.answer) todo.push(`Answer in src/data/site.ts: ${f.question}`);

if (!testimonials.length) todo.push('Add client testimonials to src/data/reviews.ts. The section is hidden until you do.');
if (!googleReviews.url) todo.push('Add your Google reviews link, rating and count to src/data/reviews.ts.');
if (!site.baseCity || !site.googleProfileUrl) todo.push('Add baseCity and googleProfileUrl to src/data/site.ts for local search data.');

if (todo.length) {
  console.log(`${todo.length} things left before launch:\n` + todo.map((t) => `  - ${t}`).join('\n'));
  process.exitCode = 1;
} else console.log('Ready to launch.');
