# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for an AI Builder and software engineer (12+ years of experience), built with vanilla HTML, CSS, and JavaScript. Deployed on GitHub Pages (see `CNAME`).

## Build Commands

```bash
# Once: install the minifiers (pnpm only; the lockfile is pnpm-lock.yaml)
pnpm install --frozen-lockfile

# Minify CSS and JS and regenerate en/ (run after any change to the HTML, styles.css or scripts.js)
bash minifica.sh

# Or individually:
pnpm run minify:css   # Outputs styles.min.css
pnpm run minify:js    # Outputs scripts.min.js
pnpm run traduce      # Outputs en/index.html and en/projects.html
```

There are no tests or linters configured.

**Important:** `index.html` references the minified files (`styles.min.css`, `scripts.min.js`). Always run minification after editing source files before committing.

## Architecture

Static portfolio with these source files:

- **`index.html`** — Home page; sections: hero, conocimientos, cómo trabajo, juegos, proyectos (published + a private block), trayectoria, intereses, contacto
- **`projects.html`** — All projects, grouped as juegos, apps & sitios, herramientas and privados (private projects: no links, brief description only)
- **`styles.css`** → compiled to `styles.min.css` — Design system uses CSS custom properties (defined in `:root`). Dark glassmorphism theme with slate palette; 
- **`scripts.js`** → compiled to `scripts.min.js` — Smooth scroll + Intersection Observer for scroll-triggered fade-up animations

- **`i18n/en.json`** + **`traduce.mjs`** → generate `en/*.html` from the Spanish pages. Never edit `en/` by hand. Every visible string must be in `textos` (translated) or `iguales` (unchanged); if one is missing the script lists it and writes nothing

Spanish lives at `/` and English at `/en/`. An inline script in the `<head>` of the Spanish pages redirects by saved choice, then by browser language; crawlers are never redirected.

Project images go in `/images/`.
