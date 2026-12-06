# Sophia Nguyen · Portfolio

My personal portfolio site, built with Next.js, React and TypeScript.

## Run it on your computer

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

| File | What it is |
|---|---|
| `content.ts` | All the words on the site: about me, experience, projects, toolbox, contact. Edit text here. |
| `components/Portfolio.tsx` | The page layout and the clickable folders (uses React's `useState`). |
| `components/Cat.tsx` | The calico cat on the ID card. |
| `app/globals.css` | All the colors and styles. The colors are at the top. |
| `app/layout.tsx` | The page title, description and fonts (Doto and DM Sans from Google Fonts). |
| `public/` | Images and files the site serves, like `cursor.svg`. |

## Adding screenshots and GIFs

1. Put the file in `public/`, for example `public/careloop.gif`.
2. In `content.ts`, add `image: "/careloop.gif",` to that project.

## Adding your resume

Put `resume.pdf` in `public/`, then set `resume: "/resume.pdf"` in `content.ts`.
