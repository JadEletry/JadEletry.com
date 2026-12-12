/** Small formatting helpers shared by the components. */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2024-05" → "May 2024" */
export function formatMonth(yearMonth: string): string {
  const [year, month] = yearMonth.split('-').map(Number);
  return `${MONTHS[month - 1]} ${year}`;
}

/** Length of a job, e.g. "1 yr 7 mos". Current jobs count up to today. */
export function duration(start: string, end?: string): string {
  const [sy, sm] = start.split('-').map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const total = Math.max(1, (ey - sy) * 12 + (em - sm) + 1); // inclusive of both months
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
  if (months) parts.push(`${months} mo${months > 1 ? 's' : ''}`);
  return parts.join(' ');
}

/** "2026-09-01" → "Sep 2026" */
export function formatDate(date: Date): string {
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/** "[Jane Doe]" → "JD" (brackets are ignored). */
export function initials(name: string): string {
  const words = name.replace(/[[\]]/g, '').trim().split(/\s+/).filter(Boolean);
  const letters = words.length > 1 ? words[0][0] + words[words.length - 1][0] : (words[0] ?? '?').slice(0, 2);
  return letters.toUpperCase();
}

/** Removes [square brackets] so placeholders read cleanly in titles and meta tags. */
export const stripBrackets = (text: string) => text.replace(/\[([^\]]*)\]/g, '$1');

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * While you run `npm run dev`, text in [square brackets] is highlighted so you
 * can spot placeholders you haven't replaced yet. On the live site it's plain text.
 */
export function highlightPlaceholders(html: string): string {
  if (!import.meta.env.DEV) return html;
  // Only touch text between tags, never attributes.
  return html.replace(/>([^<]*)</g, (_m, text: string) =>
    '>' + text.replace(/\[[^\]\n]{1,120}\]/g, (ph) => `<mark class="placeholder">${ph}</mark>`) + '<',
  );
}

/** Escape plain text, then highlight placeholders (dev only). */
export const textWithPlaceholders = (text: string) =>
  highlightPlaceholders(`>${escapeHtml(text)}<`).slice(1, -1);

/** Prefix an internal path with the site's base path (needed on GitHub Pages). */
export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
