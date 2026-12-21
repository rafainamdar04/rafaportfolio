# Editing the site

All content is plain Markdown in `content/`. Add one file, commit, Vercel deploys.

The build checks every file. If a required field is missing or a date is malformed,
the build fails and names the file and field. Optional fields that are left out are
simply not shown. Dates are `YYYY-MM` (a bare `YYYY` also works).

## Home: `content/home.md`

```md
---
name: Rafa Inamdar
tagline: One line under your name.
footer: Small line at the bottom of the page.
links:
  email: you@example.com
  linkedin: https://www.linkedin.com/in/...
  github: https://github.com/...
  instagram: https://www.instagram.com/...
---
```

## Projects: `content/projects/<name>.md`

Required: `title`, `blurb`, `href`. Optional: `result`, `date`. Dated projects show newest
first; otherwise they follow file name order, so prefix names with `01-`, `02-` and so on.

```md
---
title: Project name
blurb: One sentence on what it is.
href: https://link-the-card-opens
result: One line with the measured result and its baseline.
date: 2026-03
---
```

## Experience: `content/experience/<name>.md`

Required: `title`, `org`. Optional: `start`, `end` (`YYYY-MM` or `present`), `photos`
(up to 2), `alt` (required when there are photos). The body is the detail text; a
blank line starts a new paragraph. Education goes here too. Sorted by `start`, newest
first; entries without a `start` go last.

```md
---
title: Role or degree
org: Organisation
start: 2025-01
end: present
photos: [team.jpg, event.jpg]
alt: What the photos show.
---
What you did there.
```

Photos go in `public/experience/` and are referenced by file name only.

## Writing: `content/writing/<name>.md`

Required: `title`, `date`, `href`. Optional: `venue`, `status`. Papers go here too.

```md
---
title: Piece title
date: 2026-07
venue: Medium
href: https://link-to-the-piece
status: Under review
---
```
