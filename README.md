# Iris Mou | Portfolio — V2

Personal portfolio, published at https://hxmou.github.io/.

Version **2.0.0** moves the homepage from hand-written HTML and `app.js` to **React** (built with **Vite**). The hero animation is drawn with **p5.js**. The two case-study pages under `public/projects/` are unchanged static HTML.

## Structure

| Path | What it holds |
| --- | --- |
| `src/data/records.js` | All work records, lenses and filter options. Add a project here. |
| `src/components/` | React components: `Hero`, `WorkSection`, `WorkCard`, `DetailDialog`, and the static sections. |
| `src/sketches/orbitSketch.js` | The p5.js orbit animation. It highlights the orbit for the selected lens. |
| `src/components/OrbitCanvas.jsx` | Mounts the p5 sketch, loads p5 lazily, pauses it off screen and honours reduced-motion settings. |
| `public/styles.css` | The V1 stylesheet, shared by the homepage and the case-study pages. `src/orbit.css` adds the canvas layer. |
| `public/` | Copied as-is into the build: case-study pages, assets, `.nojekyll`. |

## Local development

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`. `npm run preview` serves that build.

## Hosting

`.github/workflows/deploy.yml` builds the site and deploys `dist/` on every push to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Evidence boundaries

The P0 exhibit is a documented analysis milestone; its monitoring workbook remains in progress. i-WAVE is an evaluated research prototype. Professional experience records are summaries, not employer case files. Existing external Notion reading links retain their own access permissions; the Markdown snapshots are also included in the local evidence pack.

The V1 buildless site remains recoverable in Git history.
