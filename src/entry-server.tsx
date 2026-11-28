// El pre-renderizado: dibuja cada página a HTML en el build (`vite build --ssr`), sin dependencias nuevas. Lo usa
// scripts/prerender.mjs; no se publica.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { Sitio } from './sitio/Sitio';
import { cabezaHtml } from './sitio/cabeza';
import { pares, rutaDe, todasLasRutas, SITIO } from './sitio/rutas';
import './sitio/registro';
// En el pre-renderizado, las páginas que el navegador descarga aparte se importan de una vez.
import './paginas/ConoceMas';

export { cabezaHtml, pares, rutaDe, todasLasRutas, SITIO };

export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <Sitio ruta={rutaDe(path)} />
    </StrictMode>,
  );
}
