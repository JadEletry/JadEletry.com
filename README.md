# Portfolio

A fast, minimal, single-page portfolio. **All content lives in the [`content/`](content/) folder.** You never have to touch the design code to add a project, a job or a skill.

- Dark mode by default, light-mode toggle, one accent color (teal, blue or violet)
- Sections: Hero → About → Experience timeline → Projects (with case-study pop-ups) → Skills → Contact
- Scored Lighthouse 100 / 100 / 100 / 100 (performance, accessibility, best practices, SEO) on mobile and desktop in testing
- Auto-generated link-preview image, favicon, sitemap and search-engine data, all from your content
- Optional `/admin` page to edit everything in a browser form

---

## Contents

1. [Why this stack](#1-why-this-stack)
2. [Run it on your computer](#2-run-it-on-your-computer)
3. [Make it yours: what to replace](#3-make-it-yours-what-to-replace)
4. [How to add a project, a job, or a skill](#4-how-to-add-a-project-a-job-or-a-skill)
5. [Put it online for free (auto-deploys)](#5-put-it-online-for-free-auto-deploys)
6. [Optional: the /admin page](#6-optional-the-admin-page)
7. [Customizing the look](#7-customizing-the-look)
8. [Project structure](#8-project-structure)
9. [Troubleshooting](#9-troubleshooting)

---

## 1. Why this stack

**[Astro](https://astro.build)** with plain CSS and a few lines of vanilla JavaScript.

- **Content in files, design in code.** Astro reads your Markdown/YAML files in `content/` and builds the pages from them. If a file has a mistake (for example a date in the wrong format), the build stops with a message naming the file and the field, so a typo never breaks the live site.
- **Fast by default.** Astro ships plain HTML with almost no JavaScript (under 5 KB here, 2 KB compressed). That's a big part of why the site scores 100 on Lighthouse. Images are converted to AVIF/WebP at several sizes automatically.
- **No framework to learn.** You don't need React or Tailwind to keep this site up to date. If you ever want them, Astro supports both.
- **Free hosting anywhere.** The output is a static site, so Netlify, GitHub Pages, Vercel or Cloudflare can host it for free.

Plain HTML can't build pages from content files on its own. Next.js could, but it brings more JavaScript and complexity than a portfolio needs.

---

## 2. Run it on your computer

**One-time setup**

1. Install **Node.js 22 LTS (or newer)** from [nodejs.org](https://nodejs.org). Pick the "LTS" download.
2. Install [VS Code](https://code.visualstudio.com) (or any editor).
3. Unzip this project, open a terminal in the folder (in VS Code: *Terminal → New Terminal*), and run:

```bash
npm install
```

**Every time you work on it**

```bash
npm run dev
```

Open **http://localhost:4321**. The page refreshes by itself when you save a file. Press `Ctrl + C` in the terminal to stop.

While running locally, every `[placeholder]` you haven't replaced yet is **highlighted in orange**, and a counter in the bottom-left corner shows how many are left. Live visitors never see these highlights.

| Command | What it does |
| --- | --- |
| `npm run dev` | Preview the site locally while you edit |
| `npm run todo` | List every placeholder still left to replace, with file and line number |
| `npm run build` | Build the final site into `dist/` (your host does this for you) |
| `npm run preview` | Preview the built site exactly as it will be online |
| `npm run cms` | Use the `/admin` form editor locally, no login needed ([details](#6-optional-the-admin-page)) |

---

## 3. Make it yours: what to replace

Most content is already filled in from the old jadeletry.com site, the resumes and the project repos. Run `npm run todo` for the exact list of what's left, with line numbers. In short:

**Still to fill in or confirm**

| Where | What |
| --- | --- |
| `content/experience/ci-financial.md` | Real start month (currently a guess), city, and numbers for the bullets when you have them (the comment above the bullets shows an example) |
| `content/experience/subprime-platforms.md` | Real start and end months (currently guesses), city, and numbers for the bullets when you have them |
| `content/experience/sun-life-financial.md` | Check the job title. The 2025 resume says "Software Engineer – Information Security"; the 2024 one says "Engineering Intern – Information Security" |
| `content/projects/cloud-risk-analysis.md` | Confirm the date, and add a GitHub link if the code is public |
| `content/profile.md` | Confirm the target role ("Data Engineer") and the About text |
| `content/skills.yaml` | The levels are a first draft. Adjust them to what you'd defend in an interview |
| `public/Jad-Eletry-Resume.pdf` | This is the June 2025 resume. Replace it with one that includes CI Financial and Subprime/deepidv (keep the file name, or update `resume:` in `profile.md`) |

**Demo videos** live in `public/videos/` (about 140 MB in total). `npm run todo` lists any that a project links to but are missing. If you ever want a lighter repo, upload them to YouTube and paste those links into `demo:` instead.

**Recommended**

- **Photo:** put a portrait in `content/images/` (e.g. `me.jpg`, roughly 800×1000) and set `photo: "me.jpg"` in `profile.md`. Without one, your initials are shown.
- **Project screenshots:** wide images (16:9, at least 1200 px wide) in `content/images/`, then `image: "file-name.png"` in the project file. They appear at the top of the case study. Cards always show a line drawing matching the project (set with `art:`), so the grid stays consistent.
- **Metrics:** recruiters skim for numbers. Even estimates help ("~30%", "40+ tickets/week"), as long as you can explain them in an interview.

> **Tip for impact bullets:** *Did X* → *by doing Y* → *resulting in Z (number)*. For example: "Cut average investigation time by 35% by building a library of reusable SQL diagnostic queries."

---

## 4. How to add a project, a job, or a skill

You never need to touch the layout. Save the file, then [push to GitHub](#publish-a-change), and the site updates within a minute or two. (Or use the [/admin page](#6-optional-the-admin-page) and skip files entirely.)

### Add a new project

1. Copy `content/_templates/project.md` into `content/projects/`.
2. Rename the copy, for example `content/projects/ticket-dashboard.md`. Use lowercase letters and dashes; the name becomes the URL `/projects/ticket-dashboard/`.
3. Fill in the fields at the top. Each one is explained by the comment above it. The required ones are `title`, `description` and `date` (as `YYYY-MM-DD`).
4. Optional: add a screenshot to `content/images/` and write its file name in `image:` (shown in the case study), and pick the card drawing with `art:` (the options are listed in the template).
5. Optional: write the case study under the second `---`. If you leave it empty, the card shows links only.
6. Save. The project appears automatically, **featured projects first, then newest first.** Set `featured: true` to pin it. With more than 6 projects, only the featured ones show at first and the rest are behind a "Show N more projects" button, so keep about 3–6 featured.

To hide a project without deleting it, set `draft: true`. It stays visible in `npm run dev` with a "Draft" badge.

### Add a new job

1. Copy `content/_templates/experience.md` into `content/experience/`.
2. Rename it after the company, e.g. `content/experience/acme-corp.md`.
3. Fill in `title`, `company`, `start` (as `"YYYY-MM"`), and `end` (`"YYYY-MM"`, or `""` if you still work there, which shows "Present" and a "Current" badge).
4. Write 2–4 `bullets`, impact first.
5. Save. The timeline re-sorts itself by start date, and the hero's "Now" line updates if this is your current job.

### Add a new skill

1. Open `content/skills.yaml`.
2. Under the right category, add a line, copying the style of the others:
   ```yaml
         - { name: "Docker", level: proficient }
   ```
   `level` is `advanced`, `proficient` or `familiar`, or leave it out for a plain tag.
3. To add a **new category**, copy a whole block (from `- name:` down to its last skill) and change the name.

YAML is picky about spacing. Keep the same indentation as the lines around it, using spaces, not tabs.

### Edit your name, links, About text or resume

Everything is in `content/profile.md`. The About text is the part below the second `---`. Use `**bold**` for emphasis and leave a blank line between paragraphs.

### Publish a change

If you set up GitHub Desktop: write a short summary, click **Commit to main**, then **Push origin**. From a terminal:

```bash
git add .
git commit -m "Add ticket dashboard project"
git push
```

GitHub rebuilds and publishes automatically. **If a file has a mistake, the build fails and the previous version stays live.** The repo's **Actions** tab shows the error message (see [Troubleshooting](#9-troubleshooting)).

---

## 5. Hosting: GitHub Pages at jadeletry.com

The site lives in the **JadEletry/JadEletry.com** repo and is published free by **GitHub Pages** at **https://jadeletry.com**. The old hand-written site is kept on the `old-site` branch.

**How publishing works:** every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it. It takes about 1–2 minutes; watch it in the repo's **Actions** tab. There's no monthly limit.

### One-time setup (already described in the chat; listed here for reference)

1. **Pages source:** repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. **Custom domain:** same page → **Custom domain:** `jadeletry.com` → **Save**. (Keep this the same as `public/CNAME`.)
3. **DNS at your domain registrar** (where you bought the domain). Remove any "parking" or "forwarding" records, then add:

   | Type | Name / Host | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `jadeletry.github.io` |

   DNS changes take from a few minutes to a few hours. `www.jadeletry.com` then redirects to `jadeletry.com` automatically.
4. **HTTPS:** once GitHub shows "DNS check successful" under Custom domain, tick **Enforce HTTPS** (the certificate can take up to an hour to appear).
5. **Recommended:** protect the domain from takeover by verifying it: GitHub → your profile picture → **Settings → Pages → Add a domain**, then add the TXT record it shows at your registrar.

**Contact form on GitHub Pages:** GitHub Pages can't receive form messages, so the form opens the visitor's email app with the message filled in. To receive messages directly instead, create a free form at [formspree.io](https://formspree.io), copy its URL (like `https://formspree.io/f/abcdwxyz`) and paste it into `contactFormEndpoint:` in `content/profile.md`.

### Other hosts

**Netlify**, **Vercel** and **Cloudflare Pages** also work with no code changes: import the GitHub repo, keep the detected "Astro" settings, and deploy. Netlify also gives you a built-in contact form and the `/admin` login (see section 6), but its free plan allows about 20 deploys a month. If you move hosts, point your domain's DNS at the new host instead.

---

## 6. Optional: the /admin page

`/admin` is a form-based editor ([Decap CMS](https://decapcms.org)) for projects, jobs, skills and your profile. You can upload images and your resume and write case studies, with no files or code involved. Each save becomes a commit on GitHub, and your host redeploys automatically.

It's protected by **GitHub login**: only people with write access to your repository (you) can save anything.

### Try it on your computer first (no setup)

```bash
npm run cms
```

Open **http://localhost:4321/admin/** and click **Login** (no password needed locally). Edits are saved straight into your `content/` files. Review them at http://localhost:4321, then commit and push as usual.

### Turn it on for the live site (Netlify, about 10 minutes, once)

1. In `public/admin/config.yml`, change `repo: your-username/portfolio` to your GitHub username and repo name. Commit and push.
2. Create a GitHub "OAuth app" (this lets the admin page log you in with GitHub):
   - On GitHub, go to **Settings → Developer settings → OAuth Apps → New OAuth App**.
   - **Application name:** `Portfolio admin`
   - **Homepage URL:** your site, e.g. `https://janedoe.netlify.app`
   - **Authorization callback URL:** `https://api.netlify.com/auth/done` (exactly this)
   - Click **Register application**, then **Generate a new client secret**. Keep this tab open.
3. On Netlify, open your project → **Project configuration → Access & security → OAuth → Install provider → GitHub**. Paste the **Client ID** and **Client secret**, then click **Install**.
4. Go to `https://your-site.netlify.app/admin/`, click **Login with GitHub**, and approve. Done.

To add something: **Projects → New Project →** fill in the form **→ Publish**. The site updates a minute or two later.

> **On GitHub Pages or another host?** The GitHub login above uses Netlify's free login service, so it only works out of the box on Netlify. Elsewhere, you can still use `npm run cms` locally, or swap in [Sveltia CMS](https://github.com/sveltia/sveltia-cms), a drop-in Decap replacement that lets you sign in with a GitHub access token. It uses the same `config.yml`; only the script line in `src/pages/admin/index.astro` changes.

---

## 7. Customizing the look

All of these are optional.

- **Accent color and default theme:** `theme:` in `content/profile.md` (`teal`, `blue` or `violet`; `dark`, `light` or `system`).
- **Section headings** ("Selected work.", "Tools of the trade.", …): at the top of `src/pages/index.astro`.
- **Colors, spacing, fonts:** the "Design tokens" block at the top of `src/styles/global.css`. The fonts are Inter (body) and Space Grotesk (headings), self-hosted and set in `astro.config.mjs`.
- **Drawings:** the hero pipeline and the project-card drawings are plain SVG built in `src/lib/art.ts`. Pick a card's drawing with `art:` in its project file. They follow the theme and accent colour automatically, and stay still for visitors who turn off motion.
- **Menu links:** `src/components/Header.astro`.

---

## 8. Project structure

```
content/                  ← YOUR CONTENT (edit these)
  profile.md              name, role, links, theme + About text
  experience/*.md         one file per job
  projects/*.md           one file per project (+ optional case study)
  skills.yaml             skills by category
  images/                 photo + project screenshots
  _templates/             commented templates to copy
public/                   files served as-is
  Jad-Eletry-Resume.pdf   your resume
  videos/                 demo videos (copy from the old repo)
  CNAME                   your custom domain
  admin/config.yml        admin-page settings
src/                      ← design and layout (no need to touch)
  components/             one file per section (Hero, About, Experience, ...)
  layouts/Base.astro      <head>, SEO tags, header and footer
  pages/                  home page, project pages, admin, 404, og-image, sitemap
  lib/                    reading/sorting content, formatting, images, line drawings (art.ts)
  scripts/main.ts         the small amount of JavaScript (theme, menu, pop-ups, form)
  styles/global.css       colors, typography, shared styles
  content.config.ts       the list of fields each content file can have
scripts/                  helpers for `npm run todo` and `npm run cms`
.github/workflows/deploy.yml  builds and publishes to GitHub Pages on every push
netlify.toml              Netlify settings
```

---

## 9. Troubleshooting

**The live site didn't update.** Check your host's deploy log (Netlify: **Deploys**; GitHub Pages: **Actions**). A failed build means the previous version is still live. The log names the file and field to fix, for example:

```
experience → ci-financial data does not match collection schema.
  start: Use the format "YYYY-MM", for example "2024-05"
```

Run `npm run build` locally to see the same message.

**"YAML" or "frontmatter" errors.** Usually a missing quote, a tab instead of spaces, or a `:` inside unquoted text. Put text values in "double quotes".

**My image doesn't show.** Check that the file is in `content/images/` and that the name in the content file matches exactly, including the extension (`.jpg` vs `.jpeg`). The build log warns about missing images.

**`npm install` complains about the Node version.** Install Node.js 22 LTS or newer from [nodejs.org](https://nodejs.org).

**Security warnings from `npm install`.** They come from build-time tools (the local admin helper and Astro's SVG optimizer), not from anything shipped to visitors. The live site is static HTML and runs none of that code.
