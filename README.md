# The Hermit's Cabin

A single-page concept pitch site for a themed guest respite room in Epic
Universe's Dark Universe land.

Built with Next.js (App Router). No CSS framework — all styles live in
`app/globals.css`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

Push to GitHub, then import the repo at vercel.com. No environment variables
or build configuration needed — Vercel detects Next.js automatically.

## Structure

```
app/
  layout.js      metadata + web fonts
  page.js        the whole page, section by section
  globals.css    palette, type scale, section styling
public/
  concept-portfolio.png
```

## Editing

Copy lives directly in `app/page.js` as plain JSX — edit the text in place.
The section backgrounds run cold → warm → cold down the page, mirroring the
guest walk from the lychgate through the hearth room and back out. Those are
the `band-cold`, `band-cool`, `band-warming`, `band-warm`, `band-cooling`,
`band-paper`, and `band-dark` classes.
