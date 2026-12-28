/** Tells search engines which page each video is on. */
import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import { getEntries } from 'astro:content';
import { clients, clientPath } from '../data/clients';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => esc(new URL(p, site).href);
  const pages = await Promise.all(clients.map(async (c) => {
    const videos = await getEntries(c.projects.map((id) => ({ collection: 'projects' as const, id })));
    const items = await Promise.all(videos.map(async ({ data: d }) => `<video:video>
<video:thumbnail_loc>${abs((await getImage({ src: d.image!, width: 720, format: 'jpeg' })).src)}</video:thumbnail_loc>
<video:title>${esc(`${d.title}: ${d.category}`)}</video:title>
<video:description>${esc(d.description!)}</video:description>
<video:content_loc>${abs(`/media/${d.video}.mp4`)}</video:content_loc>
<video:duration>${Math.round(d.seconds!)}</video:duration>
<video:publication_date>${d.published}</video:publication_date>
</video:video>`));
    return `<url><loc>${abs(clientPath(c.slug))}</loc>\n${items.join('\n')}\n</url>`;
  }));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${pages.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
};
