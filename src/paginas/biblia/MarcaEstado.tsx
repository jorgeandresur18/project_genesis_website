// La marca de estado de un capítulo: siempre con texto (el color solo acompaña).
import type { Lang } from '../../data/textos';
import { BIBLIA, type Estado } from '../../data/biblia/capitulos';

export function MarcaEstado({ estado, lang }: { estado: Estado; lang: Lang }) {
  return <span className={`biblia-marca biblia-marca-${estado}`}>{BIBLIA[lang].estados[estado].t}</span>;
}
