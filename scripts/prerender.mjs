// Pre-renderizado del sitio, después de `vite build` y `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
// Escribe un index.html por página (en su idioma, con su <head> y su contenido), 404.html y sitemap.xml. Sin
// dependencias: Node y lo que ya compiló Vite.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

process.env.NODE_ENV = 'production';
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(raiz, 'dist');
const ssr = join(raiz, 'dist-ssr');
const { render, cabezaHtml, todasLasRutas, pares, rutaDe, SITIO } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href);

const plantilla = readFileSync(join(dist, 'index.html'), 'utf8');
if (!plantilla.includes('<!--cabeza-->') || !plantilla.includes('<div id="root"></div>')) {
  throw new Error('La plantilla dist/index.html no tiene los marcadores esperados.');
}

function pagina(ruta) {
  return plantilla
    .replace(/<html lang="[^"]*">/, `<html lang="${ruta.lang}">`)
    .replace(/<!--cabeza-->[\s\S]*<!--\/cabeza-->/, cabezaHtml(ruta))
    .replace('<div id="root"></div>', `<div id="root">${render(ruta.path)}</div>`);
}

const escritas = [];
for (const ruta of todasLasRutas()) {
  const archivo = join(dist, ruta.path, 'index.html');
  mkdirSync(dirname(archivo), { recursive: true });
  writeFileSync(archivo, pagina(ruta));
  escritas.push(ruta.path);
}

// 404: Vercel la sirve para cualquier dirección que no exista. En español; su barra permite pasar al inglés.
writeFileSync(join(dist, '404.html'), pagina(rutaDe('/404/')));

// Sitemap: solo las páginas con contenido (las registradas), con su alterna de idioma.
const url = (path) => `${SITIO}${path}`;
const entradas = pares().flatMap((p) =>
  [p.es, p.en].map(
    (loc) => `  <url>
    <loc>${url(loc)}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${url(p.es)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${url(p.en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url(p.es)}"/>
  </url>`,
  ),
);
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entradas.join('\n')}\n</urlset>\n`,
);

rmSync(ssr, { recursive: true, force: true });
console.log(`Pre-renderizado: ${escritas.length} páginas (${escritas.join(', ')}), 404.html y sitemap.xml.`);
