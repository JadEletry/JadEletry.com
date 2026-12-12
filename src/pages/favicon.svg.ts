/** /favicon.svg: browser-tab icon with your initials in your accent color. */
import type { APIRoute } from 'astro';
import { getProfile } from '../lib/content';
import { escapeHtml, initials } from '../lib/format';
import { ACCENTS } from '../lib/og';

export const GET: APIRoute = async () => {
  const { data } = await getProfile();
  const accent = ACCENTS[data.theme.accent];
  const text = escapeHtml(initials(data.name));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="${accent}"/>
  <text x="32" y="42" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif" font-weight="700" letter-spacing="-1" font-size="${text.length > 1 ? 27 : 34}" fill="#032420">${text}</text>
</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
