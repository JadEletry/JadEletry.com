/**
 * Reads everything in /content and returns it sorted and ready to display.
 * Components call these helpers, so sorting rules live in exactly one place.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

/** Drafts are visible while you run `npm run dev`, hidden on the live site. */
const isVisible = (entry: { data: { draft?: boolean } }) => import.meta.env.DEV || !entry.data.draft;

export type Project = CollectionEntry<'projects'>;
export type Job = CollectionEntry<'experience'>;
export type SkillCategory = CollectionEntry<'skills'>;
export type Profile = CollectionEntry<'profile'>;

export async function getProfile(): Promise<Profile> {
  const profile = await getEntry('profile', 'profile');
  if (!profile) throw new Error('content/profile.md is missing. It holds your name, links and About text.');
  return profile;
}

/** Featured projects first, then newest first. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects', isVisible);
  return projects.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      b.data.date.getTime() - a.data.date.getTime() ||
      a.data.title.localeCompare(b.data.title),
  );
}

/** Most recent start date first. Current jobs (no end date) win ties. */
export async function getExperience(): Promise<Job[]> {
  const jobs = await getCollection('experience', isVisible);
  return jobs.sort(
    (a, b) =>
      b.data.start.localeCompare(a.data.start) ||
      (b.data.end ?? '9999-99').localeCompare(a.data.end ?? '9999-99'),
  );
}

/** Categories in the order they appear in content/skills.yaml. */
export async function getSkills(): Promise<SkillCategory[]> {
  const categories = await getCollection('skills');
  return categories.sort((a, b) => a.data.order - b.data.order);
}

/** True when a project has case-study text below its settings block. */
export function hasCaseStudy(project: Project): boolean {
  const body = (project.body ?? '').replace(/<!--[\s\S]*?-->/g, '').trim();
  return body.length > 0;
}
