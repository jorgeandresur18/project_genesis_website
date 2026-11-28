import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { Sitio } from './sitio/Sitio';
import { redireccionInicial } from './sitio/idioma';
import { cargarPagina } from './sitio/perezosas';
import { rutaDe, rutaPara } from './sitio/rutas';
import './sitio/registro';
import './styles.css';

const ruta = rutaDe(window.location.pathname);
// Enlaces antiguos y preferencia de idioma (ver src/sitio/idioma.ts): `/#aspectos-tecnicos` va a la Biblia Técnica.
const destino = redireccionInicial(ruta, window.location.hash, (lang) => rutaPara({ tipo: 'biblia' }, lang));

if (destino) {
  window.location.replace(destino);
} else {
  // Las páginas que se descargan aparte (Conoce más) se cargan antes de montar, para hidratar lo mismo que se generó.
  void cargarPagina(ruta.pagina.tipo).then(montar);
}

function montar() {
  const raiz = document.getElementById('root')!;
  const app = (
    <StrictMode>
      <Sitio ruta={ruta} />
    </StrictMode>
  );
  // Con el HTML pre-renderizado, React lo hidrata; en `npm run dev` (sin pre-renderizado) lo dibuja desde cero.
  if (raiz.hasChildNodes()) hydrateRoot(raiz, app);
  else createRoot(raiz).render(app);
}
