// El índice general de la Biblia Técnica: presentación, cifras verificadas, los estados y todos los capítulos.
// Los capítulos con contenido son enlaces; los planificados, solo texto (sin enlaces rotos ni páginas vacías).
import { TitleBackground } from '../../components/TitleBackground';
import { Barra } from '../../components/Barra';
import { Pie } from '../../components/Pie';
import { Cifras } from '../../components/biblia/Bloques';
import { BIBLIA, CAPITULOS, type Estado } from '../../data/biblia/capitulos';
import { DEMO } from '../../data/textos';
import { inicio, type Ruta } from '../../sitio/rutas';
import { MarcaEstado } from './MarcaEstado';
import { capitulosConPagina, pathCapitulo } from './registro';

export function BibliaIndice({ ruta }: { ruta: Ruta }) {
  const lang = ruta.lang;
  const t = BIBLIA[lang];
  const conPagina = new Set(capitulosConPagina().map((c) => c.id));
  return (
    <>
      <div className="fondo">
        <TitleBackground lang={lang} />
      </div>
      <Barra lang={lang} ruta={ruta} activa="biblia" />
      <main id="contenido" className="pagina">
        <div className="seccion caja biblia">
          <nav className="migas" aria-label={t.migas}>
            <ol>
              <li>
                <a href={inicio(lang)}>{t.inicio}</a>
              </li>
              <li aria-current="page">{t.nombre}</li>
            </ol>
          </nav>
          <header className="pagina-cabeza">
            <img className="tecnico-emblema" src="/marca/tecnico_emblema.webp" alt="" />
            <p className="cb-ojo">
              <span>$</span> npm run dev
            </p>
            <h1>{t.titulo}</h1>
            <p className="biblia-sub">{t.sub}</p>
            {t.intro.map((p) => (
              <p key={p} className="seccion-texto">
                {p}
              </p>
            ))}
          </header>

          <section aria-labelledby="biblia-cifras">
            <h2 id="biblia-cifras" className="biblia-h2">
              {t.cifrasTitulo}
            </h2>
            <Cifras lang={lang} />
          </section>

          <section aria-labelledby="biblia-capitulos">
            <h2 id="biblia-capitulos" className="biblia-h2">
              {t.capitulosTitulo}
            </h2>
            <ul className="biblia-leyenda" aria-label={t.estadosTitulo}>
              {(Object.keys(t.estados) as Estado[]).map((e) => (
                <li key={e}>
                  <MarcaEstado estado={e} lang={lang} /> {t.estados[e].d}
                </li>
              ))}
            </ul>
            <ol className="biblia-capitulos">
              {CAPITULOS.map((c) => {
                const cuerpo = (
                  <>
                    <span className="biblia-cap-n">
                      {t.capitulo} {c.n}
                    </span>
                    <h3>{c.titulo[lang]}</h3>
                    <p>{c.resumen[lang]}</p>
                    <span className="biblia-cap-pie">
                      <MarcaEstado estado={c.estado} lang={lang} />
                      {c.corte ? (
                        <small>
                          {t.corte}: {t.fecha(c.corte)}
                        </small>
                      ) : (
                        <small>{t.sinContenido}</small>
                      )}
                    </span>
                  </>
                );
                return (
                  <li key={c.id} className={`biblia-cap biblia-cap-${c.estado}`}>
                    {conPagina.has(c.id) ? (
                      <a className="biblia-cap-enlace" href={pathCapitulo(c.id, lang)}>
                        {cuerpo}
                      </a>
                    ) : (
                      <div className="biblia-cap-enlace">{cuerpo}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>

          <div className="cb-repo">
            <a className="boton boton-principal" href={DEMO} target="_blank" rel="noreferrer">
              ▶ {t.jugar}
            </a>
          </div>
        </div>
      </main>
      <Pie lang={lang} arriba="#contenido" />
    </>
  );
}
