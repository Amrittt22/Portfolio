# Amritanshu Singh — Developer Portfolio

The personal portfolio of Amritanshu Singh, a full-stack developer and
Computer Science student based in Bengaluru. The site presents selected
projects, development services, education, problem-solving work, and contact
links in a dark, motion-led single-page experience.

**Live site:** [amrittt22.me](https://amrittt22.me/)

## What is on the site

The portfolio is organized into four sections:

- **Hero:** A pixel-mosaic portrait drawn on a canvas from the profile photo,
  the name in a large italic serif, a short introduction, and an
  "Explore the work" button. The top bar shows current role, Bengaluru time,
  and navigation.
- **Selected Work:** A 3D-style field of flying project thumbnails. Scrolling
  flies through the work and switches the centered project card, the index
  (`001`–`005`), the project name, and the counter. Selecting the card or the
  name opens a left glass detail panel with tags, service, tools, description,
  screenshots, a "Copy link" button, an external link, and a project CTA.
- **About:** Services (full-stack development, backend and data systems, core
  programming and DSA, tools and automation) in expandable rows, plus an
  experience list for education, independent work, the DayFlow hackathon, and
  LeetCode practice with cursor-following previews.
- **Contact:** A project invitation, direct email CTA, links to GitHub,
  LinkedIn, LeetCode, and email, and a compact footer.

## Featured projects

| Project | Description | Status |
|---|---|---|
| [DayFlow](https://dayflowhrm-eq7f4z79.manus.space/app) | Full-stack HRMS with employee and HR/Admin views, attendance, leave, payroll, announcements, chat, and Google Meet collaboration. | Live platform |
| [DevFlow](https://github.com/Amrittt22/DevFlow) | Team collaboration platform with workspaces, projects, Kanban, list and calendar views, labels, assignments, invitations, and workspace roles. | In development |
| [Live Leaderboard Using Redis](https://github.com/Amrittt22/live-leaderboard-using-redis) | Node.js and Express leaderboard backed by Redis Sorted Sets, with a browser UI, JSON API, automatic refresh, and Docker Compose setup. | Open source |
| [StrataDB](https://github.com/Amrittt22/StrataDB) | Persistent C++17 LSM-tree key-value engine with WAL, SkipList MemTable, SSTables, Bloom filters, compaction, a C++ HTTP API, and a React dashboard. | Live project |
| [Zonify](https://github.com/Amrittt22/Zonify-Extension) | Manifest V3 Chrome focus timer and site blocker with persistent timers, declarative blocking, options, statistics, CI, and tagged releases. | Chrome extension |

## Technology

- **Portfolio:** Semantic HTML, CSS, Canvas 2D, and vanilla JavaScript
- **Languages:** C++, JavaScript, TypeScript, HTML, and CSS
- **Frontend:** React, React 18, Tailwind CSS, Vite, and CRXJS
- **Backend and data:** Node.js, Express, tRPC, PostgreSQL, Supabase,
  Prisma, Redis Sorted Sets, and REST APIs
- **Tools:** Git, GitHub, Docker Compose, Postman, Linux, and Vercel
- **Problem solving:** 425+ problems solved on LeetCode

## Interactive features

- Intro: on page load the A mark draws in the center of a dark screen, then
  flies to the logo slot in the top bar while the hero fades in. It skips for
  reduced motion and deep links.
- Canvas particle field: the portrait dissolves into a flying cloud of project
  thumbnails as you scroll, and returns when you go back to the top.
- Scroll-driven project switcher with a clickable project card and a left
  detail panel with deep links (`#project=<key>`), copy-link, keyboard close
  (Esc), and outside-click close.
- Expandable service rows with preview imagery; the Backend & Data Systems row
  shows the Live Leaderboard (Redis) and StrataDB cards, and the DSA row replaces
  its static preview with the live LeetCode profile (solved count, difficulty
  split, rating, and rank) on first open, with a backup stats source and a
  static fallback.
- Cursor-following previews in the experience list; the Full-Stack & Systems
  Developer row cycles through all five project cards, the Competitive Problem
  Solving row shows the same live LeetCode card as the DSA service row (with the
  static graphic as fallback), and the education row shows no project preview.
- Responsive layout with reduced-motion support.

## Local development

This repository does not require a frontend framework or package installation
to edit the source. Node.js is used for the static build script and the
development server.

```bash
git clone https://github.com/Amrittt22/portfolio.git
cd portfolio
npm run build
npm run start
```

Available scripts:

| Command | Purpose |
|---|---|
| `npm run dev` | Serve the repository locally |
| `npm run build` | Copy the site into `dist/` and syntax-check `dist/script.js` |
| `npm run start` | Serve the repository locally |

The build copies `index.html`, `styles.css`, `script.js`, and `assets/` into
`dist/`. Vercel uses `npm run build` and deploys `dist/`, as configured in
[`vercel.json`](./vercel.json).

## Repository structure

```text
index.html       Page structure, work field, and project detail panel
styles.css       Dark visual system, panel, accordion, and responsive styles
script.js        Project data, canvas field, panel, and interactions
build.js         Static production build
assets/          Portrait, project screenshots, illustrations, and stats graphic
public/images/   Additional source imagery
vercel.json      Vercel build and output configuration
```

## Connect

- [GitHub](https://github.com/Amrittt22)
- [LinkedIn](https://www.linkedin.com/in/amritanshu-kumar-singh-203254333/)
- [LeetCode](https://leetcode.com/u/amrittt_22)
- [Email](mailto:amritanshusingh2205@gmail.com)
