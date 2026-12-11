# jadeletry.com

Personal portfolio of Jad Eletry, Data Engineer. A single-page site in plain HTML, CSS and JavaScript: no frameworks, no build step, nothing to install.

**Lighthouse (local run):** Performance 99 mobile / 100 desktop · Accessibility 100 · Best Practices 100 · SEO 100.

---

## Why plain HTML/CSS/JS (and not React or Next.js)

- **Nothing to install or build.** Edit a file, refresh, done. There is no `npm install`, no build to break and no dependencies to keep updated.
- **Fastest possible page.** The whole page (HTML, CSS, JS and two fonts) is under 100 KB as served, so a 90+ Lighthouse score comes easily.
- **Works on any free host.** GitHub Pages (where this site already lives), Netlify and Vercel all serve it as-is.
- **Content is still in one place.** `content.js` holds all text, and a small script turns it into the page, so you get the "edit data, not layout" benefit of React without the tooling.

React or Next.js would make sense later if the site grows into a blog with many pages.

---

## Project structure

```
index.html            Page layout + SEO/social tags (in <head>)
content.js            ← EDIT THIS: all text, links, experience, projects, skills
assets/
  css/styles.css      Look and feel (colours are at the top)
  js/main.js          Renders content.js; theme toggle, menu, case studies, form
  fonts/              Inter + Space Grotesk, self-hosted (free OFL licence)
  img/og-image.png    Preview image for LinkedIn/Slack/X shares (1200×630)
  img/posters/        Still frames shown before demo videos play
demos/                One page per demo video (linked from project cards)
videos/               Demo videos (.mp4)
Downloads/            Résumé PDF
favicon.svg/.ico, apple-touch-icon.png
404.html, robots.txt, sitemap.xml, CNAME, .nojekyll
```

---

## Run it locally

**Option A: double-click `index.html`.** It opens in your browser and everything works, but browsers block custom fonts on pages opened from disk, so headings use a system font. Fine for checking content.

**Option B: run a tiny local server (recommended, looks exactly like the live site).** Open a terminal in this folder and run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser. Press `Ctrl+C` in the terminal to stop it. (On Windows, use `python` instead of `python3`.)

**Option C: VS Code.** Install the "Live Server" extension, right-click `index.html` → "Open with Live Server". The page reloads every time you save.

---

## How to edit content

Open **`content.js`** in any text editor. Everything is labelled:

| To change… | Edit in `content.js` |
| --- | --- |
| Name, role, pitch, email, links | `person` |
| "Open to data engineering roles" badge | `person.availability` (set to `""` to hide) |
| Your photo | Add the image to `assets/img/`, then set `person.photo: "assets/img/profile.webp"` |
| About paragraphs and quick facts | `about` |
| Jobs and bullet points | `experience` (most recent first) |
| Projects and case studies | `projects` (`featured: true` = shown immediately) |
| Skills and certifications | `skills`, `certifications` |
| Section intro sentences | `intros` |

**Placeholders:** anything in `[square brackets]` shows up **highlighted in yellow** on the page, so you can spot what's left. The browser console (F12) also tells you how many remain.

**If the page goes blank after an edit**, you almost certainly removed a comma or a quote. Press F12, open the Console tab and it will point to the line.

**Two things live outside `content.js`:**
1. The `<head>` of `index.html` (title, description, social-preview tags, structured data). Search engines and LinkedIn read these without running JavaScript. Update them if your name, role or pitch changes.
2. `assets/img/og-image.png`, the preview image shown when someone shares your link. If you change your role, ask me to regenerate it, or make a 1200×630 image in Canva.

**To change the accent colour**, edit `--accent`, `--accent-strong` and `--accent-soft` in both theme blocks at the top of `assets/css/styles.css`.

---

## Make the contact form deliver to your inbox (optional, 3 minutes)

Out of the box, "Send message" opens the visitor's email app with the message pre-filled, which needs no setup. To receive messages directly instead:

1. Sign up free at <https://formspree.io> and create a form (free tier: 50 messages/month).
2. Copy its endpoint, which looks like `https://formspree.io/f/abcdwxyz`.
3. Paste it into `content.js` → `contact.formEndpoint`.
4. Submit the form once on your live site and confirm the email Formspree sends you.

A hidden "honeypot" field already filters out most spam bots.

---

## Deploy for free

### GitHub Pages (this repo is already set up for it)

Your `CNAME` file already points GitHub Pages at **www.jadeletry.com**, so publishing is just merging:

1. On GitHub, open a pull request from branch `claude/epic-wright-1sdkya` into `main`, review it and merge.
2. Go to the repo's **Settings → Pages** and check that **Source** is "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Wait 1–2 minutes, then visit <https://www.jadeletry.com>. Check **Enforce HTTPS** is ticked on the same Settings page.

**Starting from scratch on a new repo instead?** Create a public repo, upload these files, then in Settings → Pages choose branch `main` and folder `/ (root)`. The site appears at `https://<username>.github.io/<repo>/`. To use your own domain, put it in a `CNAME` file and add the DNS records GitHub shows you.

### Netlify (drag and drop)

1. Sign in at <https://app.netlify.com>.
2. Go to **Sites → Add new site → Deploy manually** and drag this whole folder onto the page.
3. You get a live `*.netlify.app` URL immediately. Add a custom domain under **Domain management**.

For automatic deploys on every push, choose **Import from Git** instead, pick this repo, leave the build command empty and set the publish directory to `/`.

### Vercel

1. Sign in at <https://vercel.com> with GitHub and click **Add New → Project**.
2. Import this repo. Framework preset: **Other**. Leave the build command empty and the output directory as `./`.
3. Click **Deploy**. Every push to `main` redeploys automatically.

---

## What to replace with your own content

**Must do before sharing**
- [ ] **Dates and city** for CI Financial and Subprime Platforms / deepidv (`experience`, shown as `[Month Year]` and `[City]`).
- [ ] **Metrics** in the CI Financial and Subprime / deepidv bullets (`[N]`, `[X]%`, `[milestone]`). Use real numbers; approximate is fine ("~40 tickets a month"). The bullet wording is a draft, so check that each one says what you actually did.
- [ ] **Résumé PDF:** `Downloads/Jad Eletry Resume.pdf` is from June 2025 and doesn't list CI Financial or deepidv. Replace it with your current résumé (same file name), or upload a new one and update `person.resume`.
- [ ] **Cloud-Based Risk Analysis System:** add its GitHub link (`links.github`), since the card currently has no code link.

**Should do**
- [ ] **Photo:** add a square headshot (~400×400 WebP or JPG) and set `person.photo`. Until then your initials show.
- [ ] **Case-study results** marked `[Add a metric…]` for P2P Social, Smart Job Tracker, AWS Email App and Text-to-Speech.
- [ ] **Skill levels:** check which skills are "core" and which are "familiar" in `skills`.
- [ ] **About text and pitch:** make sure they sound like you.
- [ ] **Contact form:** add a Formspree endpoint (see above) if you'd rather not rely on the email-app fallback.

**Optional**
- [ ] Which projects are featured (`featured: true/false`) and their order.
- [ ] Unused files you can delete: `SmartPlay.mp4` in the root (a duplicate of `videos/SmartPlay.mp4`, 20 MB), `images/profile-icon.png`, and the older `Downloads/Resume.pdf` and `Downloads/Cover Letter Gen.pdf`.
- [ ] Note: the SmartPlay demo video shows a personal Gmail address on its login screen. Re-record or trim it if you'd rather not publish that address.

---

## Accessibility and performance notes

- Semantic landmarks, a skip link, visible keyboard focus, labelled form fields with error messages, and a native `<dialog>` for case studies (Esc closes it and focus returns to the card).
- Colour contrast meets WCAG AA in both themes; axe-core reports no violations.
- Animations are subtle and switch off completely for visitors who set "reduce motion" in their OS.
- Fonts are self-hosted and preloaded; videos load only when played; there are no third-party scripts or trackers.

Fonts: [Inter](https://github.com/rsms/inter) and [Space Grotesk](https://github.com/floriankarsten/space-grotesk), both under the SIL Open Font License (see `assets/fonts/`).
