// El contenido de cada capítulo de la Biblia Técnica. Un capítulo sin entrada aquí no tiene página (aparece en el
// índice como planificado, sin enlace). Para agregar uno: su componente aquí y su ficha en src/data/biblia/capitulos.ts.
import type { ReactNode } from 'react';
import type { Lang } from '../../data/textos';
import { BIBLIA, COMO_LEER, type Estado } from '../../data/biblia/capitulos';
import {
  BloqueArquitectura,
  BloqueCalidad,
  BloqueEscena,
  BloqueFlujo,
  BloqueHerramientas,
  BloqueMapa,
  BloquePersonajes,
  BloqueRpg,
} from '../../components/biblia/Bloques';
import { MarcaEstado } from './MarcaEstado';

function ComoLeer({ lang }: { lang: Lang }) {
  const t = BIBLIA[lang];
  return (
    <>
      {COMO_LEER[lang].bloques.map((b) => (
        <div key={b.t} className="cb-bloque">
          <div className="cb-texto">
            <h2>{b.t}</h2>
            {b.p.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {'estados' in b && b.estados && (
              <dl className="biblia-estados">
                {(Object.keys(t.estados) as Estado[]).map((e) => (
                  <div key={e}>
                    <dt>
                      <MarcaEstado estado={e} lang={lang} />
                    </dt>
                    <dd>{t.estados[e].d}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      ))}
    </>
  );
}

export const CONTENIDO: Record<string, (props: { lang: Lang }) => ReactNode> = {
  'como-leer': ComoLeer,
  arquitectura: BloqueArquitectura,
  'motor-narrativo': ({ lang }) => (
    <>
      <BloqueEscena lang={lang} />
      <BloqueFlujo lang={lang} />
      <BloqueMapa lang={lang} />
    </>
  ),
  'sistema-rpg': ({ lang }) => (
    <>
      <BloqueRpg lang={lang} />
      <BloquePersonajes lang={lang} />
    </>
  ),
  calidad: BloqueCalidad,
  herramientas: BloqueHerramientas,
};
