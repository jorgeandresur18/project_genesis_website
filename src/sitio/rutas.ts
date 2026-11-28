// El registro de páginas del sitio: la única fuente de las rutas. Lo usan el navegador (qué página montar), el
// pre-renderizado (qué archivos generar), el sitemap, hreflang y el selector de idioma. Cada página existe en los dos
// idiomas; una página nueva se agrega aquí (y, si es un capítulo de la Biblia, en src/data/biblia/capitulos.ts).
import type { Lang } from '../data/textos';

/** La dirección pública del sitio, para las URL absolutas (canonical, hreflang, Open Graph y sitemap). */
export const SITIO = 'https://project-genesis-website.vercel.app';

export type Pagina =
  | { tipo: 'inicio' }
  | { tipo: 'biblia' }
  | { tipo: 'capitulo'; id: string }
  | { tipo: 'conoce' }
  | { tipo: 'no-encontrada' };

export interface Ruta {
  lang: Lang;
  /** Siempre con barra final: `/`, `/en/`, `/biblia-tecnica/`… */
  path: string;
  pagina: Pagina;
}

/** Una página con su ruta en cada idioma. */
export interface Par {
  pagina: Pagina;
  es: string;
  en: string;
}

// Las fuentes de pares: cada sección del sitio registra las suyas (la Biblia, sus capítulos con contenido; Conoce más).
const fuentes: (() => Par[])[] = [() => [{ pagina: { tipo: 'inicio' }, es: '/', en: '/en/' }]];

/** Registra más páginas (lo hacen los módulos de la Biblia y de Conoce más al cargarse). */
export function registrarPaginas(fuente: () => Par[]) {
  fuentes.push(fuente);
}

export const pares = (): Par[] => fuentes.flatMap((f) => f());

/** Todas las páginas con contenido, en los dos idiomas (lo que se pre-renderiza y va al sitemap). */
export function todasLasRutas(): Ruta[] {
  return pares().flatMap((p) => [
    { lang: 'es' as const, path: p.es, pagina: p.pagina },
    { lang: 'en' as const, path: p.en, pagina: p.pagina },
  ]);
}

/** `/biblia-tecnica` → `/biblia-tecnica/`; `/en` → `/en/`; quita `index.html`. */
export function normalizar(pathname: string): string {
  let p = pathname.replace(/index\.html$/, '');
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/')) p = `${p}/`;
  return p;
}

const idiomaDePath = (path: string): Lang => (path === '/en/' || path.startsWith('/en/') ? 'en' : 'es');

/** La página de una dirección. Lo que no existe es «no encontrada», en el idioma que sugiere la dirección. */
export function rutaDe(pathname: string): Ruta {
  const path = normalizar(pathname);
  for (const p of pares()) {
    if (p.es === path) return { lang: 'es', path, pagina: p.pagina };
    if (p.en === path) return { lang: 'en', path, pagina: p.pagina };
  }
  return { lang: idiomaDePath(path), path, pagina: { tipo: 'no-encontrada' } };
}

const mismaPagina = (a: Pagina, b: Pagina) => a.tipo === b.tipo && (a.tipo !== 'capitulo' || (b.tipo === 'capitulo' && a.id === b.id));

/** La misma página en el otro idioma; si no existe, la portada del otro idioma. */
export function alterna(ruta: Ruta): string {
  const otro: Lang = ruta.lang === 'es' ? 'en' : 'es';
  const par = pares().find((p) => mismaPagina(p.pagina, ruta.pagina));
  return par ? par[otro] : inicio(otro);
}

/** La ruta de una página en un idioma (o la portada, si no está registrada). */
export function rutaPara(pagina: Pagina, lang: Lang): string {
  const par = pares().find((p) => mismaPagina(p.pagina, pagina));
  return par ? par[lang] : inicio(lang);
}

export const inicio = (lang: Lang) => (lang === 'es' ? '/' : '/en/');
