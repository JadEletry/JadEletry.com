// @ts-check
/**
 * Astro configuration.
 *
 * You normally never need to touch this file. Your content lives in /content.
 *
 * The site URL is detected automatically:
 *  - If public/CNAME holds a custom domain (e.g. jadeletry.com), that domain is used
 *  - Otherwise: Netlify sets `URL`, Vercel sets `VERCEL_PROJECT_PRODUCTION_URL`, and the
 *    GitHub Pages workflow (.github/workflows/deploy.yml) sets `SITE_URL` and `BASE_PATH`
 * To force a value, set the SITE_URL environment variable in your host's dashboard.
 */
import { existsSync, readFileSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';

const env = process.env;
const cname = existsSync('public/CNAME') ? readFileSync('public/CNAME', 'utf8').trim() : '';
const site =
  (cname ? `https://${cname}` : '') ||
  env.SITE_URL ||
  env.URL ||
  (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  'http://localhost:4321';

export default defineConfig({
  site,
  // A custom domain always serves the site from its root.
  base: cname ? '/' : env.BASE_PATH || '/',
  trailingSlash: 'ignore',

  // Put the (small) CSS directly in each page: one less request before first paint.
  build: { inlineStylesheets: 'always' },

  // Self-hosted fonts. Astro preloads them and generates size-matched
  // fallback fonts, so the layout doesn't jump when the fonts finish loading.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Space Grotesk',
      cssVariable: '--font-grotesk',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2'],
            weight: '300 700',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
