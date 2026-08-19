# Sambhabi Mondal — Portfolio

A modern, recruiter-focused portfolio built with React, Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Deploy

This is a static Vite build, so it deploys as-is to any static host:

- **Vercel**: import the repo, framework preset "Vite", no config needed.
- **Netlify**: build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: run `npm run build`, push the `dist/` folder to a `gh-pages` branch (or use an action).

## Editing content

All text content (name, skills, projects, experience, education, roadmap) lives in
`src/data.js`. Update that one file to change what's shown — no need to touch components
for content edits.

## Structure

```
src/
  components/   Nav, Hero, About, Skills, Projects, Experience, LearningJourney, Contact, ThemeToggle
  data.js       All portfolio content
  App.jsx       Page composition
  index.css     Design tokens / globals
tailwind.config.js  Color, type, and animation tokens
```

## Notes

- Dark/light mode persists via `localStorage` and respects system preference on first visit.
- Reduced-motion preference is respected (animations are disabled automatically).
- Projects are explicitly labeled **Shipped** or **Currently building** — nothing is
  overstated as finished work that isn't.
