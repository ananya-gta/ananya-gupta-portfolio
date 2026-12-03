# Ananya Gupta — Portfolio

A static site: plain HTML, CSS and JS with no build step and no dependencies.
Sections: hero → about/timeline → skills box → projects (file folders) → let's connect.
A single pink yarn thread runs from the ball in the hero down to the portrait in the about section.

## Files
```
index.html        page content
styles.css        all styles (desktop + mobile)
script.js         skills box physics, projects grid, scroll-drawn ribbons
assets/hero.webp  hero illustration (transparent background)
assets/ananya.webp  framed portrait for the about section
vercel.json       Vercel settings (clean URLs, caching headers)
```

## Run locally
Open `index.html` directly in a browser, or serve the folder:
```
npx serve .
```

## Deploy on Vercel
**Option A: from GitHub (recommended, redeploys on every push)**
1. Push this folder to a GitHub repo (the files should sit at the repo root).
2. On vercel.com: **Add New → Project** and import the repo.
3. Framework preset: **Other**. Leave **Build Command** empty and set **Output Directory** to `.` (or leave it blank).
4. Click **Deploy**.

**Option B: from the terminal**
```
npm i -g vercel
vercel          # first time: links the folder to a project (preview deploy)
vercel --prod   # production deploy
```

## Editing content
- Skills and projects are arrays at the top of `script.js` (`SKILLS`, `PROJECTS`).
  Each project has a `title`, folder `color`, a short `tag`, a one-line description (`line`), `stack`, `github` and an optional `live` link.
  The second value of each skill sets its colour group: `lang`, `fw`, `cloud`, `data`, `obs`, `test`, `concept`, `ai`.
- Everything else (bio, timeline, contact links) is in `index.html`.

## Skills box
- **Desktop:** hover or click the box. The chips burst out with real physics (gravity, stacking,
  collisions) and can be dragged and thrown.
- **Phones:** tap the box. The chips arc out and land in tidy rows grouped by colour, and you can still
  drag them. Touching anywhere other than a chip scrolls the page normally.
- People who turn on "reduce motion" see the skills laid out with no animation.
