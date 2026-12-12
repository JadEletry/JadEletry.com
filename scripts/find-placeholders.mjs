/**
 * `npm run todo`: lists everything you still need to replace:
 * [square-bracket] placeholders, example links, and missing files.
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const checks = [
  { pattern: /\[(?![\s"'{])[^\]\n]{1,120}\](?!\()/g, label: 'placeholder' },
  { pattern: /your-username/g, label: 'example link' },
  { pattern: /you@example\.com/g, label: 'example email' },
  { pattern: /https:\/\/example\.com/g, label: 'example link' },
  { pattern: /\bTODO\b.*$/g, label: 'to do' },
];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (name.startsWith('_') || name === 'images' || name === 'README.md') return []; // skip templates, images, this guide
    return statSync(path).isDirectory() ? walk(path) : /\.(md|ya?ml)$/.test(name) ? [path] : [];
  });
}

const adminConfig = join(root, 'public/admin/config.yml');
const files = [...walk(join(root, 'content')), adminConfig];
let total = 0;

for (const file of files) {
  const lines = readFileSync(file, 'utf8').split('\n');
  const hits = [];
  lines.forEach((line, i) => {
    // Skip comment-only lines (they explain fields, not content).
    if (/^\s*#/.test(line)) return;
    // In the admin config, only the GitHub repo name needs replacing.
    for (const { pattern, label } of file === adminConfig ? checks.slice(1, 2) : checks) {
      for (const match of line.matchAll(pattern)) hits.push(`  line ${String(i + 1).padStart(3)}  ${label.padEnd(13)} ${match[0].trim()}`);
    }
  });
  if (hits.length) {
    total += hits.length;
    console.log(`\n${relative(root, file)}`);
    console.log(hits.join('\n'));
  }
}

const extras = [];
const PLACEHOLDER_RESUME_SHA = 'd021561c29ca9fa529472ca968d3f677b4ad235064e3c527cbd12a3bc601668c';

// Links that start with "/" (resume, demo videos...) must exist in public/.
for (const file of files.filter((f) => f !== adminConfig)) {
  const text = readFileSync(file, 'utf8');
  for (const [, field, link] of text.matchAll(/^\s*(resume|demo|github):\s*["']?(\/[^"'\s#]+)/gm)) {
    const local = join(root, 'public', decodeURIComponent(link.split(/[?#]/)[0]));
    if (!existsSync(local)) {
      extras.push(`${relative(root, file)}: \`${field}: ${link}\` points to public${link}, which does not exist yet.`);
    } else if (field === 'resume' && createHash('sha256').update(readFileSync(local)).digest('hex') === PLACEHOLDER_RESUME_SHA) {
      extras.push(`public${link} is still the placeholder. Replace it with your real resume (same file name).`);
    }
  }
}
const profile = readFileSync(join(root, 'content/profile.md'), 'utf8');
if (/^photo:\s*""/m.test(profile)) extras.push('No photo yet (optional): put one in content/images/ and set `photo:` in content/profile.md.');
const projectsWithoutImages = readdirSync(join(root, 'content/projects')).filter(
  (f) => f.endsWith('.md') && /^image:\s*""/m.test(readFileSync(join(root, 'content/projects', f), 'utf8')),
);
if (projectsWithoutImages.length) extras.push(`Projects without a case-study screenshot (optional; cards use a drawing either way): ${projectsWithoutImages.join(', ')}`);

if (extras.length) {
  console.log('\nOther things to check');
  extras.forEach((e) => console.log(`  • ${e}`));
}

console.log(total ? `\n${total} placeholder(s) left to replace.\n` : '\nNo placeholders left. Nice work!\n');
