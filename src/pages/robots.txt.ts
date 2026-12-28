import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) =>
  new Response(
    import.meta.env.PUBLIC_SITE_URL
      ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\nSitemap: ${new URL('video-sitemap.xml', site)}\n`
      : 'User-agent: *\nDisallow: /\n',
  );
