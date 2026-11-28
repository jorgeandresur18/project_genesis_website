// Registra las páginas de la Biblia Técnica (el índice y cada capítulo con contenido) y sus metadatos.
import { BIBLIA, CAPITULOS } from '../../data/biblia/capitulos';
import { registrarMeta } from '../../sitio/cabeza';
import { registrarPaginas } from '../../sitio/rutas';
import { CONTENIDO } from './contenido';

/** Los capítulos que tienen página, en orden. */
export const capitulosConPagina = () => CAPITULOS.filter((c) => c.estado !== 'planificado' && CONTENIDO[c.id]);

export const pathCapitulo = (id: string, lang: 'es' | 'en') => {
  const c = CAPITULOS.find((x) => x.id === id)!;
  return `${BIBLIA[lang].base}${c.slug[lang]}/`;
};

registrarPaginas(() => [
  { pagina: { tipo: 'biblia' }, es: BIBLIA.es.base, en: BIBLIA.en.base },
  ...capitulosConPagina().map((c) => ({ pagina: { tipo: 'capitulo' as const, id: c.id }, es: pathCapitulo(c.id, 'es'), en: pathCapitulo(c.id, 'en') })),
]);

registrarMeta((pagina, lang) => {
  if (pagina.tipo === 'biblia') return BIBLIA[lang].meta;
  if (pagina.tipo !== 'capitulo') return null;
  const c = CAPITULOS.find((x) => x.id === pagina.id);
  if (!c) return null;
  return { titulo: `${c.titulo[lang]} — ${BIBLIA[lang].nombre} · PROJECT GENESIS`, descripcion: c.resumen[lang] };
});
