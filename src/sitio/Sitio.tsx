// Qué página se monta para cada ruta. El mismo componente lo usan el navegador y el pre-renderizado.
import { useEffect } from 'react';
import { App } from '../App';
import { metaDe } from './cabeza';
import type { Ruta } from './rutas';
import { NoEncontrada } from '../paginas/NoEncontrada';
import { BibliaIndice } from '../paginas/biblia/BibliaIndice';
import { BibliaCapitulo } from '../paginas/biblia/BibliaCapitulo';
import { paginaPerezosa } from './perezosas';

export function Sitio({ ruta }: { ruta: Ruta }) {
  // En el navegador (también en `npm run dev`, sin pre-renderizado) el título y el idioma del documento siguen a la página.
  useEffect(() => {
    document.documentElement.lang = ruta.lang;
    document.title = metaDe(ruta).titulo;
  }, [ruta]);

  switch (ruta.pagina.tipo) {
    case 'inicio':
      return <App lang={ruta.lang} ruta={ruta} />;
    case 'biblia':
      return <BibliaIndice ruta={ruta} />;
    case 'capitulo':
      return <BibliaCapitulo ruta={ruta} id={ruta.pagina.id} />;
    case 'conoce': {
      // Se descarga aparte (src/sitio/perezosas.ts); ya está cargada cuando se monta.
      const ConoceMas = paginaPerezosa('conoce');
      return ConoceMas ? <ConoceMas ruta={ruta} /> : null;
    }
    default:
      return <NoEncontrada ruta={ruta} />;
  }
}
