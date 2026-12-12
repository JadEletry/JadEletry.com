/**
 * Generates the link-preview image (/og-image.png) and the app icon
 * (/apple-touch-icon.png) at build time from your name, role and accent color.
 * When you change content/profile.md, these update on the next deploy.
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { heroPipeline } from './art';
import type { Profile } from './content';
import { initials, stripBrackets } from './format';

const require = createRequire(join(process.cwd(), 'package.json'));
const font = (file: string) => readFile(require.resolve(file));

/** Accent colors for the dark-theme image (match src/styles/global.css). */
export const ACCENTS = { teal: '#2dd4bf', blue: '#6aa8ff', violet: '#a995ff' } as const;

async function loadFonts() {
  const [display, regular, semibold] = await Promise.all([
    font('@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff'),
    font('@fontsource/inter/files/inter-latin-400-normal.woff'),
    font('@fontsource/inter/files/inter-latin-600-normal.woff'),
  ]);
  return [
    { name: 'Space Grotesk', data: display, weight: 700 as const, style: 'normal' as const },
    { name: 'Inter', data: regular, weight: 400 as const, style: 'normal' as const },
    { name: 'Inter', data: semibold, weight: 600 as const, style: 'normal' as const },
  ];
}

// Satori takes a React-like tree; this tiny helper keeps it readable without React.
type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: Array<Node | string>): Node => ({
  type,
  props: { style, children: children.length === 1 ? children[0] : children },
});

async function toPng(tree: Node, width: number, height: number) {
  const svg = await satori(tree as never, { width, height, fonts: await loadFonts() });
  return sharp(Buffer.from(svg)).png().toBuffer();
}

/** The hero pipeline drawing with fixed colours (no CSS variables or text), for the preview image. */
function pipelineImage(accent: string) {
  const css = `.w{fill:none;stroke:#2b333d;stroke-width:1.25}.ws{fill:none;stroke:#46515e;stroke-width:1.25}
.a{fill:none;stroke:${accent};stroke-width:1.5}.box{fill:#11151a;stroke:#46515e;stroke-width:1.25}
.box-a{fill:#11151a;stroke:${accent};stroke-width:1.5}.fill{fill:#2b333d}.fill-s{fill:#46515e}.fill-a{fill:${accent}}
.soft-a{fill:${accent};fill-opacity:.14}.dash{stroke-dasharray:2 3}.port{fill:#090b0e;stroke:${accent};stroke-width:1.5}.flow{display:none}`;
  const markup = heroPipeline()
    .replace(/<text[^>]*>[^<]*<\/text>/g, '')
    .replace(/^<svg class="art"/, `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="440"`)
    .replace(/viewBox="0 0 600 476"/, 'viewBox="0 0 600 440"')
    .replace(/(<svg[^>]*>)/, `$1<style>${css}</style>`);
  return `data:image/svg+xml;base64,${Buffer.from(markup).toString('base64')}`;
}

export async function renderOgImage(profile: Profile['data'], siteHost: string) {
  const accent = ACCENTS[profile.theme.accent];
  const name = stripBrackets(profile.name);
  const role = stripBrackets(profile.role);
  const pitch = stripBrackets(profile.pitch);
  const location = profile.location ? stripBrackets(profile.location) : '';

  const tree = h(
    'div',
    {
      width: '1200px',
      height: '630px',
      boxSizing: 'border-box', // keep the padding inside the image
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px',
      backgroundColor: '#090b0e',
      backgroundImage: `radial-gradient(circle at 88% 20%, ${accent}30 0%, #090b0e00 50%), radial-gradient(circle, #ffffff14 1.2px, #090b0e00 1.6px)`,
      backgroundSize: '1200px 630px, 28px 28px',
      color: '#e9ecef',
      fontFamily: 'Inter',
    },
    h(
      'div',
      { display: 'flex', alignItems: 'center', gap: '18px' },
      h(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '64px',
          height: '64px',
          borderRadius: '16px',
          backgroundColor: accent,
          color: '#032420',
          fontFamily: 'Space Grotesk',
          fontSize: '26px',
        },
        initials(profile.name),
      ),
      h('div', { fontSize: '24px', color: '#a0a8b3' }, siteHost),
    ),
    h(
      'div',
      { display: 'flex', flexDirection: 'column' },
      h('div', { fontFamily: 'Space Grotesk', fontSize: '104px', lineHeight: 1, letterSpacing: '-4px' }, name),
      h(
        'div',
        { display: 'flex', marginTop: '22px', fontSize: '30px', fontWeight: 600, color: accent },
        location ? `${role}  ·  ${location}` : role,
      ),
      h('div', { marginTop: '26px', fontSize: '30px', lineHeight: 1.35, color: '#a0a8b3', maxWidth: '560px' }, pitch),
    ),
    {
      type: 'img',
      props: {
        src: pipelineImage(accent),
        width: 540,
        height: 396,
        style: { position: 'absolute', right: '56px', top: '118px' },
      },
    },
  );
  return toPng(tree, 1200, 630);
}

export async function renderAppleIcon(profile: Profile['data']) {
  const accent = ACCENTS[profile.theme.accent];
  const tree = h(
    'div',
    {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: accent,
      color: '#032420',
      fontFamily: 'Space Grotesk',
      fontSize: '76px',
      letterSpacing: '-3px',
    },
    initials(profile.name),
  );
  return toPng(tree, 180, 180);
}
