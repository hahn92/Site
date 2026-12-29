# site.hahndev.com

Portfolio de Holman Hernandez, AI Builder e ingeniero de software en Bogotá: conocimientos, forma de trabajar, proyectos y trayectoria.

Sitio estático en HTML, CSS y JavaScript sin frameworks, publicado con GitHub Pages.

## Estructura

- `index.html`: portada, conocimientos, cómo trabajo, juegos, proyectos destacados (con los privados), trayectoria y contacto.
- `projects.html`: todos los proyectos, agrupados en juegos, apps y sitios, herramientas y privados.
- `styles.css` y `scripts.js`: fuentes; el HTML carga `styles.min.css` y `scripts.min.js`.
- `en/`: versión en inglés, generada; no se edita a mano.
- `i18n/en.json`: traducciones (`textos`) y textos que no cambian (`iguales`).
- `traduce.mjs`: genera `en/` a partir de las páginas en español.
- `images/`: capturas de los proyectos en WebP (1280×800) e imágenes para compartir (`og.png` y `og-en.png`).

## Idiomas

El español está en `/` y el inglés en `/en/`. En la primera visita se sigue el idioma del navegador (si no es español ni inglés, se muestra el inglés); el enlace del menú lo cambia y la elección se recuerda.

Al cambiar un texto en español hay que actualizar su traducción en `i18n/en.json`: si falta alguna, `traduce.mjs` la lista y no genera nada.

## Desarrollo

```bash
pnpm install --frozen-lockfile # una vez: instala terser y clean-css
bash minifica.sh               # regenera styles.min.css, scripts.min.js y en/
python3 -m http.server 8000    # vista previa en http://localhost:8000
```
