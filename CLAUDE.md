# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for an AI Builder and software engineer (12+ years of experience), built with vanilla HTML, CSS, and JavaScript. Deployed on GitHub Pages (see `CNAME`).

## Build Commands

```bash
# Once: install the minifiers (pnpm only; the lockfile is pnpm-lock.yaml)
pnpm install --frozen-lockfile

# Minify both CSS and JS (run after any changes to styles.css or scripts.js)
bash minifica.sh

# Or individually:
pnpm run minify:css   # Outputs styles.min.css
pnpm run minify:js    # Outputs scripts.min.js
```

There are no tests or linters configured.

**Important:** `index.html` references the minified files (`styles.min.css`, `scripts.min.js`). Always run minification after editing source files before committing.

## Architecture

Static portfolio with these source files:

- **`index.html`** — Home page; sections: hero, conocimientos, cómo trabajo, juegos, proyectos (published + a private block), trayectoria, intereses, contacto
- **`projects.html`** — All projects, grouped as juegos, apps & sitios, herramientas and privados (private projects: no links, brief description only)
- **`styles.css`** → compiled to `styles.min.css` — Design system uses CSS custom properties (defined in `:root`). Dark glassmorphism theme with slate palette; 
- **`scripts.js`** → compiled to `scripts.min.js` — Smooth scroll + Intersection Observer for scroll-triggered fade-up animations

Project images go in `/images/`.
