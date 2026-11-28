// El <head> de cada página (título, descripción, canonical, hreflang y Open Graph), con URL absolutas. Lo escribe el
// pre-renderizado en el HTML servido; en el navegador solo se actualiza el título.
import type { Lang } from '../data/textos';
import { SITIO, pares, type Pagina, type Ruta } from './rutas';

export interface Meta {
  titulo: string;
  descripcion: string;
}

type Fuente = (pagina: Pagina, lang: Lang) => Meta | null;
const fuentes: Fuente[] = [];

/** Registra los metadatos de un tipo de página (lo hacen la portada, la Biblia y Conoce más). */
export function registrarMeta(fuente: Fuente) {
  fuentes.push(fuente);
}

const META_INICIO: Record<Lang, Meta> = {
  es: {
    titulo: 'PROJECT GENESIS — novela visual y JRPG',
    descripcion: 'Una novela visual de ciencia ficción psicológica, comedia negra y meta-horror, con combates de JRPG por turnos. Juega gratis la demo del Capítulo 1.',
  },
  en: {
    titulo: 'PROJECT GENESIS — visual novel and JRPG',
    descripcion: 'A visual novel of psychological sci-fi, dark comedy and meta-horror, with turn-based JRPG battles. Play the Chapter 1 demo for free.',
  },
};

const META_NO_ENCONTRADA: Record<Lang, Meta> = {
  es: { titulo: 'Página no encontrada — PROJECT GENESIS', descripcion: 'Esta página no existe.' },
  en: { titulo: 'Page not found — PROJECT GENESIS', descripcion: 'This page does not exist.' },
};

export function metaDe(ruta: Ruta): Meta {
  if (ruta.pagina.tipo === 'inicio') return META_INICIO[ruta.lang];
  if (ruta.pagina.tipo === 'no-encontrada') return META_NO_ENCONTRADA[ruta.lang];
  for (const f of fuentes) {
    const m = f(ruta.pagina, ruta.lang);
    if (m) return m;
  }
  return META_INICIO[ruta.lang];
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Las etiquetas del <head> de una página. Las páginas sin par (404) no llevan canonical ni hreflang. */
export function cabezaHtml(ruta: Ruta): string {
  const m = metaDe(ruta);
  const par = ruta.pagina.tipo === 'no-encontrada' ? null : pares().find((p) => (ruta.lang === 'es' ? p.es : p.en) === ruta.path);
  const lineas = [
    `<title>${esc(m.titulo)}</title>`,
    `<meta name="description" content="${esc(m.descripcion)}" />`,
  ];
  if (par) {
    lineas.push(
      `<link rel="canonical" href="${SITIO}${ruta.path}" />`,
      `<link rel="alternate" hreflang="es" href="${SITIO}${par.es}" />`,
      `<link rel="alternate" hreflang="en" href="${SITIO}${par.en}" />`,
      `<link rel="alternate" hreflang="x-default" href="${SITIO}${par.es}" />`,
      `<meta property="og:url" content="${SITIO}${ruta.path}" />`,
    );
  } else {
    lineas.push('<meta name="robots" content="noindex" />');
  }
  lineas.push(
    `<meta property="og:site_name" content="PROJECT GENESIS" />`,
    `<meta property="og:title" content="${esc(m.titulo)}" />`,
    `<meta property="og:description" content="${esc(m.descripcion)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${ruta.lang === 'es' ? 'es_ES' : 'en_US'}" />`,
    `<meta property="og:locale:alternate" content="${ruta.lang === 'es' ? 'en_US' : 'es_ES'}" />`,
    `<meta property="og:image" content="${SITIO}/og.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${ruta.lang === 'es' ? 'PROJECT GENESIS: Jair, Nikki, Cami y Rikka junto al logo' : 'PROJECT GENESIS: Jair, Nikki, Cami and Rikka next to the logo'}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${SITIO}/og.jpg" />`,
  );
  return lineas.join('\n    ');
}
