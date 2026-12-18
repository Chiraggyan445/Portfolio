# Chirag Gyanchandani — Portfolio

Animated personal portfolio built with **Next.js (App Router)** and React. The page is statically prerendered.

## Structure

```
app/layout.js            <head>: metadata, fonts, favicon
app/page.js              page markup (all fixed text lives here)
app/globals.css          all styles and animations
lib/data.js              data: marquees, experience, projects, skills, typing roles
components/
  Effects.jsx            scroll progress, sticky nav, cursor, card tilt, magnetic buttons, photo parallax
  ScrollFx.jsx           scroll animations: sets --p on [data-sp] elements + staggered reveals
  Typing.jsx             typewriter role text in the hero
  Counter.jsx            count-up stats
  Projects.jsx           project filters + cards
  ProjectArt.jsx         SVG project covers
  CopyButton.jsx         copy email / phone
public/assets/           photo, project images, favicon
next.config.mjs          security + caching headers
```

## Edit content

- **Projects, experience, skills:** arrays in `lib/data.js` (`jobs`, `projects`, `skills`).
  A project with a `url` shows a **Live** badge and link; without one it shows **Cooking 🍳**
  and appears under the "Still cooking" filter.
- **Photo:** replace `public/assets/img/chirag.jpg` (portrait, about 4:5). Use a new filename when you swap it (and update `app/page.js` + `app/layout.js`), because browsers cache images for a day.
- **Colours:** CSS variables at the top of `app/globals.css` (`--red`, `--lime`, `--blk`).

## Run locally

```
npm install
npm run dev      # http://localhost:3000
```

Production build: `npm run build && npm start`.

## Deploy to Vercel

**Option A, CLI**
```
npm i -g vercel
vercel          # preview
vercel --prod   # production
```

**Option B, GitHub**
1. Push this folder to a GitHub repo.
2. On vercel.com → Add New → Project → import the repo.
3. Framework preset: **Next.js** (detected automatically). Deploy.

Then add a custom domain under Project → Settings → Domains if you like.
