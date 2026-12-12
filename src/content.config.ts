/**
 * CONTENT SCHEMA
 * ---------------------------------------------------------------------------
 * Tells Astro where your content files live (the /content folder) and which
 * fields each one has. If a file is missing a required field or has a typo
 * (e.g. a date in the wrong format), the build stops with a clear message
 * naming the file and the field, so a mistake never reaches the live site.
 *
 * You only need to edit this file if you want to ADD a brand-new field.
 */
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse as parseYaml } from 'yaml';
import { ART_KINDS } from './lib/art';

/* ----------------------------- small helpers ----------------------------- */

/** Treat "", null and missing values the same way: "not set". */
const blankToUndefined = (value: unknown) =>
  value === '' || value === null || (typeof value === 'string' && value.trim() === '')
    ? undefined
    : value;

const optionalText = z.preprocess(blankToUndefined, z.string().trim().optional());

const optionalUrl = z.preprocess(
  blankToUndefined,
  z
    .string()
    .trim()
    .regex(/^(https?:\/\/|mailto:|\/)/, 'Links must start with https://, http://, mailto: or /')
    .optional(),
);

/** Accepts "2024-05", "2024-05-12" or a YAML date, and stores "YYYY-MM". */
const toYearMonth = (value: unknown) => {
  if (value instanceof Date) return value.toISOString().slice(0, 7);
  if (typeof value === 'string' && /^\d{4}-\d{2}(-\d{2})?$/.test(value.trim())) {
    return value.trim().slice(0, 7);
  }
  return value;
};
const yearMonth = z.preprocess(
  toYearMonth,
  z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use the format "YYYY-MM", for example "2024-05"'),
);

/** "", "present", "current", "now" or missing all mean "still working here". */
const endMonth = z.preprocess((value) => {
  const v = blankToUndefined(value);
  if (typeof v === 'string' && /^(present|current|now)$/i.test(v.trim())) return undefined;
  return toYearMonth(v);
}, yearMonth.optional());

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/* ------------------------------ collections ------------------------------ */

/** content/projects/*.md (files starting with "_" are ignored). */
const projects = defineCollection({
  loader: glob({ base: './content/projects', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string().min(1, 'Every project needs a title'),
    description: z.string().min(1, 'Add a one-sentence description'),
    date: z.coerce.date({ error: 'Use the format YYYY-MM-DD, for example 2026-05-01' }),
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    image: optionalText,
    imageAlt: optionalText,
    // Drawing on the project card. Leave empty to pick one from the title and tags.
    art: z.preprocess(blankToUndefined, z.enum(ART_KINDS).optional()),
    demo: optionalUrl,
    github: optionalUrl,
    draft: z.boolean().default(false),
  }),
});

/** content/experience/*.md, one file per job. */
const experience = defineCollection({
  loader: glob({ base: './content/experience', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string().min(1),
    company: z.string().min(1),
    companyNote: optionalText,
    companyUrl: optionalUrl,
    location: optionalText,
    start: yearMonth,
    end: endMonth,
    bullets: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/** content/skills.yaml, one entry per category, in the order written. */
const skills = defineCollection({
  loader: file('content/skills.yaml', {
    parser: (text) => {
      const data = (parseYaml(text) ?? {}) as { categories?: Array<Record<string, unknown>> };
      return (data.categories ?? []).map((category, index) => ({
        ...category,
        id: slugify(String(category.name ?? '')) || `category-${index + 1}`,
        order: index,
      }));
    },
  }),
  schema: z.object({
    name: z.string().min(1),
    order: z.number(),
    skills: z
      .array(
        z.union([
          // Shortcut: just a name, e.g.  - "Docker"
          z.string().transform((name) => ({ name, level: undefined })),
          z.object({
            name: z.string().min(1),
            level: z.preprocess(
              blankToUndefined,
              z
                .enum(['advanced', 'proficient', 'familiar'], {
                  error: 'Level must be advanced, proficient or familiar (or leave it out)',
                })
                .optional(),
            ),
          }),
        ]),
      )
      .default([]),
  }),
});

/** content/profile.md: your basic info (top) and About text (body). */
const profile = defineCollection({
  loader: glob({ base: './content', pattern: 'profile.md' }),
  schema: z.object({
    name: z.string().min(1),
    role: z.string().min(1),
    pitch: z.string().min(1),
    location: optionalText,
    availability: optionalText,
    email: optionalText,
    linkedin: optionalUrl,
    github: optionalUrl,
    resume: optionalUrl,
    photo: optionalText,
    photoAlt: optionalText,
    facts: z
      .array(z.object({ label: z.string(), value: z.string() }))
      .nullish()
      .transform((v) => v ?? []),
    contactFormEndpoint: optionalUrl,
    theme: z
      .object({
        accent: z.enum(['teal', 'blue', 'violet']).default('teal'),
        default: z.enum(['dark', 'light', 'system']).default('dark'),
      })
      .default({ accent: 'teal', default: 'dark' }),
    seo: z
      .object({ title: optionalText, description: optionalText })
      .default({ title: undefined, description: undefined }),
  }),
});

export const collections = { projects, experience, skills, profile };
