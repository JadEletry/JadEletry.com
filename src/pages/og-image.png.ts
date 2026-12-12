/** /og-image.png: the preview image shown when your link is shared. */
import type { APIRoute } from 'astro';
import { getProfile } from '../lib/content';
import { renderOgImage } from '../lib/og';

export const GET: APIRoute = async ({ site }) => {
  const { data } = await getProfile();
  const host = site && site.hostname !== 'localhost' ? site.hostname : 'portfolio';
  const png = await renderOgImage(data, host);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
