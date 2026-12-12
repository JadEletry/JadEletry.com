/** /apple-touch-icon.png: icon used when someone saves your site to their home screen. */
import type { APIRoute } from 'astro';
import { getProfile } from '../lib/content';
import { renderAppleIcon } from '../lib/og';

export const GET: APIRoute = async () => {
  const { data } = await getProfile();
  const png = await renderAppleIcon(data);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
