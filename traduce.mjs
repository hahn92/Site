// Genera en/*.html a partir de las páginas en español y de i18n/en.json.
// Las páginas de en/ no se editan a mano. Si falta una traducción, no escribe nada.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const SITIO = 'https://site.hahndev.com/';
const PAGINAS = ['index.html', 'projects.html'];
const ATRIBUTOS = /\b(alt|aria-label|data-label)="([^"]*)"/g;
const METAS = /^<meta (?:name|property)="(?:description|og:title|og:description|og:image:alt|twitter:title|twitter:description)"/;

const { textos, iguales } = JSON.parse(readFileSync('i18n/en.json', 'utf8'));
const sinCambios = new Set(iguales);
const usados = new Set();
const faltan = new Set();

function traduce(original) {
  const clave = original.replace(/\s+/g, ' ').trim();
  if (!/\p{L}/u.test(clave)) return original;
  usados.add(clave);
  if (sinCambios.has(clave)) return original;
  if (!Object.hasOwn(textos, clave)) { faltan.add(clave); return original; }
  const [, antes, despues] = original.match(/^(\s*)[\s\S]*?(\s*)$/);
  return antes + textos[clave] + despues;
}

// Sustituye un fragmento que debe existir: si el HTML cambia, avisa en vez de callar.
function cambia(html, de, a, pagina) {
  if (!html.includes(de)) throw new Error(`${pagina}: no encuentro ${de}`);
  return html.replaceAll(de, a);
}

function genera(pagina) {
  const ruta = pagina === 'index.html' ? '' : pagina;
  const html = readFileSync(pagina, 'utf8');

  // Trozos: comentarios, <script> y <style> enteros, etiquetas y texto.
  const trozos = html.match(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<[^>]+>|[^<]+/g);
  let salida = trozos.filter(t => !t.startsWith('<!--')).map(t => {
    if (/^<(script|style)\b/.test(t)) return t;
    if (!t.startsWith('<')) return traduce(t);
    let etiqueta = t.replace(ATRIBUTOS, (_, nombre, valor) => `${nombre}="${traduce(valor)}"`);
    if (METAS.test(etiqueta)) etiqueta = etiqueta.replace(/content="([^"]*)"/, (_, v) => `content="${traduce(v)}"`);
    return etiqueta;
  }).join('').replace(/^[ \t]+\n/gm, '');

  const pares = [
    ['<html lang="es">', '<html lang="en">'],
    [`<link rel="canonical" href="${SITIO}${ruta}">`, `<link rel="canonical" href="${SITIO}en/${ruta}">`],
    [`<meta property="og:url" content="${SITIO}${ruta}">`, `<meta property="og:url" content="${SITIO}en/${ruta}">`],
    ['<meta property="og:locale" content="es_CO">', '<meta property="og:locale" content="en_US">'],
    ['<meta property="og:locale:alternate" content="en_US">', '<meta property="og:locale:alternate" content="es_CO">'],
    [`href="en/${ruta}" class="va-lang" hreflang="en" lang="en"`, `href="../${ruta}" class="va-lang" hreflang="es" lang="es"`],
    ['images/og.png', 'images/og-en.png'],
    ['href="styles.min.css"', 'href="../styles.min.css"'],
    ['href="favicon.svg"', 'href="../favicon.svg"'],
    ['src="scripts.min.js"', 'src="../scripts.min.js"'],
    ['src="images/', 'src="../images/'],
  ];
  for (const [de, a] of pares) salida = cambia(salida, de, a, pagina);
  return salida.replace('<!DOCTYPE html>', `<!DOCTYPE html>\n<!-- Generado por traduce.mjs desde ${pagina}: no editar a mano -->`);
}

const paginas = PAGINAS.map(p => [p, genera(p)]);
if (faltan.size) {
  console.error(`Faltan ${faltan.size} textos en i18n/en.json:\n` + JSON.stringify([...faltan], null, 1));
  process.exit(1);
}
const sobran = [...Object.keys(textos), ...iguales].filter(k => !usados.has(k));
if (sobran.length) console.warn('Ya no se usan en i18n/en.json:\n' + JSON.stringify(sobran, null, 1));
mkdirSync('en', { recursive: true });
for (const [p, html] of paginas) writeFileSync(`en/${p}`, html);
console.log(`Generadas: ${PAGINAS.map(p => 'en/' + p).join(', ')} (${usados.size} textos)`);
