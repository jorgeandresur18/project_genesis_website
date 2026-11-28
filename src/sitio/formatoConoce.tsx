// El formato de los textos de «Conoce más» (el mismo que usa el juego, escrito aparte para la website): vínculos
// `[texto](https://…)` o `[texto](musica:<id>)`, negritas `**texto**` y cursivas `*texto*`. Nunca se interpreta HTML.
// Un `musica:` que no está en el catálogo queda como texto: nunca un enlace roto ni una búsqueda.
import type { ReactNode } from 'react';
import catalogo from '../data/conoce/musica.json';

const MUSICA = new Map((catalogo.obras as { id: string; url: string }[]).map((o) => [o.id, o.url]));

/** A dónde lleva un destino del texto, o undefined si no es un enlace válido. */
export function destinoDe(ref: string | undefined): string | undefined {
  if (!ref) return undefined;
  if (ref.startsWith('musica:')) return MUSICA.get(ref.slice('musica:'.length));
  return /^https:\/\/\S+$/.test(ref) ? ref : undefined;
}

const VINCULO = /\[([^\]]+)\]\((musica:[a-z0-9_]+|https:\/\/[^)\s]+)\)/;
const NEGRITA = /\*\*([^*]+)\*\*/;
// Cursiva: sin espacio junto a los asteriscos («5 * 3» no es cursiva).
const CURSIVA = /\*([^*\s](?:[^*]*[^*\s])?)\*/;

/** Negritas y cursivas de un trozo sin vínculos. */
function estilos(texto: string, clave: string): ReactNode[] {
  const out: ReactNode[] = [];
  let resto = texto;
  let n = 0;
  while (resto) {
    const b = NEGRITA.exec(resto);
    const c = CURSIVA.exec(resto);
    // El primero que aparezca; a igual posición, la negrita (`**` empieza como una cursiva).
    const m = b && (!c || b.index <= c.index) ? { r: b, tipo: 'b' } : c ? { r: c, tipo: 'i' } : null;
    if (!m) {
      out.push(resto);
      break;
    }
    if (m.r.index > 0) out.push(resto.slice(0, m.r.index));
    const k = `${clave}-${n++}`;
    out.push(m.tipo === 'b' ? <strong key={k}>{m.r[1]}</strong> : <em key={k}>{m.r[1]}</em>);
    resto = resto.slice(m.r.index + m.r[0].length);
  }
  return out;
}

/** Un párrafo con su formato. `aviso`: la descripción de los vínculos (al pasar el mouse y para lectores de pantalla). */
export function TextoConoce({ texto, aviso }: { texto: string; aviso?: string }) {
  const out: ReactNode[] = [];
  let resto = texto;
  let n = 0;
  while (resto) {
    const m = VINCULO.exec(resto);
    if (!m) {
      out.push(...estilos(resto, `t${n}`));
      break;
    }
    if (m.index > 0) out.push(...estilos(resto.slice(0, m.index), `t${n}`));
    const href = destinoDe(m[2]);
    const etiqueta = estilos(m[1], `v${n}`);
    out.push(
      href ? (
        <a key={`v${n}`} className="about-vinculo" href={href} target="_blank" rel="noopener noreferrer" title={aviso}>
          {etiqueta}
        </a>
      ) : (
        etiqueta
      ),
    );
    n++;
    resto = resto.slice(m.index + m[0].length);
  }
  return <>{out}</>;
}

/** El texto visible de un párrafo, sin marcas (para comparar con lo aprobado). */
export function textoVisible(texto: string): string {
  return texto
    .replace(new RegExp(VINCULO.source, 'g'), '$1')
    .replace(new RegExp(NEGRITA.source, 'g'), '$1')
    .replace(new RegExp(CURSIVA.source, 'g'), '$1');
}
