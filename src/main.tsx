import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { Sitio } from './sitio/Sitio';
import { redireccionInicial } from './sitio/idioma';
import { rutaDe } from './sitio/rutas';
import './sitio/registro';
import './styles.css';

const ruta = rutaDe(window.location.pathname);
// Enlaces antiguos y preferencia de idioma: solo desde la portada en español (ver src/sitio/idioma.ts).
const destino = redireccionInicial(ruta, window.location.hash);

if (destino) {
  window.location.replace(destino);
} else {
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
