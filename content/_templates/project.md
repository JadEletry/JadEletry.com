---
# ═════════════════════════════════════════════════════════════════════════════
#  PROJECT TEMPLATE
#  1. Copy this file into content/projects/
#  2. Rename it, e.g. content/projects/ticket-dashboard.md
#     (lowercase, dashes instead of spaces; the name becomes the page URL:
#      /projects/ticket-dashboard/)
#  3. Fill in the fields below, save, and push to GitHub. That's it.
#  Text values go inside "double quotes". Lines starting with # are comments.
# ═════════════════════════════════════════════════════════════════════════════

# REQUIRED: the project name shown on the card.
title: "Ticket Insights Dashboard"

# REQUIRED: one sentence: what it does + why it matters.
description: "A pipeline that turns raw support tickets into a daily SLA dashboard."

# REQUIRED: when you finished (or last updated) it, as YYYY-MM-DD.
# Projects are sorted newest first.
date: 2026-10-15

# true = pinned to the top of the grid with a "Featured" badge.
# Featured projects are also sorted newest first among themselves.
# With more than 6 projects, only featured ones show at first; the rest
# sit behind a "Show N more projects" button.
featured: false

# Tech tags shown on the card. Keep it to 3–5.
tags: ["Python", "PostgreSQL", "Airflow"]

# OPTIONAL: a screenshot, shown at the top of the case study. Put the image
# in content/images/ and write its file name here. Wide images (16:9, at
# least 1200px wide) look best. The site converts it to fast, modern formats.
image: "ticket-dashboard.png"

# Describe the image for screen-reader users (what does it show?).
imageAlt: "Dashboard showing ticket volume and SLA compliance by week"

# OPTIONAL: the line drawing on the project card. One of:
#   pipeline, email, speech, classify, regression, pathfinding, network,
#   driving, board, mobile, game, website, graph
# Leave "" to let the site pick one from the title and tags.
art: "pipeline"

# OPTIONAL links. Leave "" to hide a button.
# demo can also be a video you host yourself: put it in public/videos/
# and write "/videos/file-name.mp4". The button then says "Demo video".
demo: "https://ticket-dashboard.example.com"
github: "https://github.com/your-username/ticket-dashboard"

# OPTIONAL: true = hidden from the live site (still visible in `npm run dev`).
draft: false
---

<!--
  OPTIONAL CASE STUDY (everything below the second ---).
  If you write anything here, the card gets a "Read case study" button that
  opens it in a pop-up, plus its own page at /projects/<file-name>/.
  Delete everything below to have a card with links only.
  Formatting: ## for headings, - for bullets, **bold**, [link text](https://...).
-->

## Problem

Support leads had no view of SLA performance until month-end, so problems surfaced weeks late.

## Approach

- Pulled ticket exports nightly with Python and loaded them into PostgreSQL.
- Modeled the data with a simple star schema so queries stayed fast and readable.
- Added data-quality checks that alert on missing or duplicate tickets.

## Result

- **Daily** instead of monthly SLA visibility for 4 team leads.
- **30%** fewer SLA breaches in the first quarter after launch.
