// Páginas que se descargan aparte (hoy, Conoce más, por el tamaño de su texto). Su módulo se registra aquí al cargarse:
// el pre-renderizado lo importa de forma estática y el navegador lo importa antes de hidratar (src/main.tsx), así
// el primer render del cliente coincide con el HTML generado.
import type { ComponentType } from 'react';
import type { Ruta } from './rutas';

type Pagina = ComponentType<{ ruta: Ruta }>;
const paginas = new Map<string, Pagina>();

export const definirPagina = (tipo: string, componente: Pagina) => paginas.set(tipo, componente);
export const paginaPerezosa = (tipo: string) => paginas.get(tipo);

/** Carga el módulo de una página perezosa (en el navegador, antes de montar). */
export function cargarPagina(tipo: string): Promise<unknown> {
  if (tipo === 'conoce') return import('../paginas/ConoceMas');
  return Promise.resolve();
}
