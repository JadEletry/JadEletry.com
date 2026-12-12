/**
 * Finds images you put in content/images/ by file name.
 *
 * Content files only need the file name (e.g. image: "dashboard.png"). Paths
 * like "/images/dashboard.png" (what the admin panel writes) also work, since
 * only the last part of the path is used.
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>(
  '/content/images/**/*.{png,jpg,jpeg,webp,avif,gif,PNG,JPG,JPEG,WEBP,AVIF,GIF}',
  { eager: true, import: 'default' },
);

const byName = new Map<string, ImageMetadata>();
for (const [path, image] of Object.entries(files)) {
  byName.set(path.split('/').pop()!.toLowerCase(), image);
}

const warned = new Set<string>();

export function resolveImage(value: string | undefined): ImageMetadata | undefined {
  if (!value) return undefined;
  const name = value.split(/[\\/]/).pop()!.toLowerCase();
  const image = byName.get(name);
  if (!image && !warned.has(name)) {
    warned.add(name);
    console.warn(
      `\n[portfolio] Image "${value}" was not found in content/images/. Showing a placeholder instead.\n`,
    );
  }
  return image;
}
