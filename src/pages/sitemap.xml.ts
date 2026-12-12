/** /sitemap.xml: helps search engines find every page. Generated automatically. */
import type { APIRoute } from 'astro';
import { getProjects, hasCaseStudy } from '../lib/content';
import { withBase } from '../lib/format';

export const GET: APIRoute = async ({ site }) => {
  const projects = (await getProjects()).filter(hasCaseStudy);
  const urls = ['/', ...projects.map((p) => `/projects/${p.id}/`)].map((path) => new URL(withBase(path), site).href);
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
