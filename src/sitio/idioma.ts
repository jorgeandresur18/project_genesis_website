// La preferencia de idioma: la URL manda, y la elección del visitante (el botón ES/EN) se guarda con la misma clave
// que usaba la página antes de tener URL por idioma.
import type { Lang } from '../data/textos';
import { alterna, type Ruta } from './rutas';

const CLAVE = 'pg-lang';

export function idiomaGuardado(): Lang | null {
  try {
    const v = localStorage.getItem(CLAVE);
    return v === 'es' || v === 'en' ? v : null;
  } catch {
    return null;
  }
}

export function guardarIdioma(lang: Lang) {
  try {
    localStorage.setItem(CLAVE, lang);
  } catch {
    /* sin almacenamiento: el idioma lo sigue dando la URL */
  }
}

/** El enlace antiguo a los aspectos técnicos (antes de que la Biblia Técnica tuviera su URL). */
export const HASH_TECNICO = '#aspectos-tecnicos';

/**
 * A dónde redirigir al entrar, si hace falta (o null). Solo desde la portada en español (`/`), la puerta de entrada:
 * quien eligió inglés llega a `/en/` con la misma ancla. Nunca por el idioma del navegador: así la versión española
 * sigue siendo indexable. Las direcciones en inglés nunca se redirigen.
 */
export function redireccionInicial(ruta: Ruta, hash: string, destinoTecnico?: (lang: 'es' | 'en') => string | null): string | null {
  if (ruta.pagina.tipo !== 'inicio') return null;
  const guardado = idiomaGuardado();
  const lang = ruta.lang === 'es' && guardado === 'en' ? 'en' : ruta.lang;
  if (hash === HASH_TECNICO && destinoTecnico) {
    const destino = destinoTecnico(lang);
    if (destino) return destino;
  }
  if (lang !== ruta.lang) return alterna(ruta) + hash;
  return null;
}
