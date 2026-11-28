// Qué página se monta para cada ruta. El mismo componente lo usan el navegador y el pre-renderizado.
import { useEffect } from 'react';
import { App } from '../App';
import { metaDe } from './cabeza';
import type { Ruta } from './rutas';
import { NoEncontrada } from '../paginas/NoEncontrada';

export function Sitio({ ruta }: { ruta: Ruta }) {
  // En el navegador (también en `npm run dev`, sin pre-renderizado) el título y el idioma del documento siguen a la página.
  useEffect(() => {
    document.documentElement.lang = ruta.lang;
    document.title = metaDe(ruta).titulo;
  }, [ruta]);

  switch (ruta.pagina.tipo) {
    case 'inicio':
      return <App lang={ruta.lang} ruta={ruta} />;
    default:
      return <NoEncontrada ruta={ruta} />;
  }
}
