# site.hahndev.com

Portfolio de Holman Hernandez, AI Builder e ingeniero de software en Bogotá: conocimientos, forma de trabajar, proyectos y trayectoria.

Sitio estático en HTML, CSS y JavaScript sin frameworks, publicado con GitHub Pages.

## Estructura

- `index.html`: portada, conocimientos, cómo trabajo, juegos, proyectos destacados (con los privados), trayectoria y contacto.
- `projects.html`: todos los proyectos, agrupados en juegos, apps y sitios, herramientas y privados.
- `styles.css` y `scripts.js`: fuentes; el HTML carga `styles.min.css` y `scripts.min.js`.
- `images/`: capturas de los proyectos en WebP (1280×800) e imagen para compartir (`og.png`).

## Desarrollo

```bash
pnpm install --frozen-lockfile # una vez: instala terser y clean-css
bash minifica.sh               # regenera styles.min.css y scripts.min.js
python3 -m http.server 8000    # vista previa en http://localhost:8000
```
