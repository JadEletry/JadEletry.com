/** /robots.txt: lets search engines in, keeps them out of the admin panel. */
import type { APIRoute } from 'astro';
import { withBase } from '../lib/format';

export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *\nAllow: /\nDisallow: ${withBase('/admin/')}\n\nSitemap: ${new URL(withBase('/sitemap.xml'), site).href}\n`,
    { headers: { 'Content-Type': 'text/plain' } },
  );
