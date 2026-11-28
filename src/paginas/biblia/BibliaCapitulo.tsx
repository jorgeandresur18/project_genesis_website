// Una página de capítulo de la Biblia Técnica: migas, título, estado y fecha de corte, el contenido, anterior y
// siguiente, y la lista de capítulos (a la izquierda en la computadora; al final en el celular).
import { TitleBackground } from '../../components/TitleBackground';
import { Barra } from '../../components/Barra';
import { Pie } from '../../components/Pie';
import { BIBLIA, CAPITULOS } from '../../data/biblia/capitulos';
import { inicio, type Ruta } from '../../sitio/rutas';
import { CONTENIDO } from './contenido';
import { MarcaEstado } from './MarcaEstado';
import { capitulosConPagina, pathCapitulo } from './registro';

export function BibliaCapitulo({ ruta, id }: { ruta: Ruta; id: string }) {
  const lang = ruta.lang;
  const t = BIBLIA[lang];
  const c = CAPITULOS.find((x) => x.id === id)!;
  const Contenido = CONTENIDO[id];
  const lista = capitulosConPagina();
  const i = lista.findIndex((x) => x.id === id);
  const anterior = i > 0 ? lista[i - 1] : null;
  const siguiente = i < lista.length - 1 ? lista[i + 1] : null;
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
              <li>
                <a href={t.base}>{t.nombre}</a>
              </li>
              <li aria-current="page">{c.titulo[lang]}</li>
            </ol>
          </nav>

          <div className="biblia-grid">
            <article className="biblia-articulo">
              <header className="pagina-cabeza">
                <p className="biblia-cap-n">
                  {t.capitulo} {c.n}
                </p>
                <h1>{c.titulo[lang]}</h1>
                <p className="biblia-cap-pie">
                  <MarcaEstado estado={c.estado} lang={lang} />
                  {c.corte && (
                    <small>
                      {t.corte}: {t.fecha(c.corte)}
                    </small>
                  )}
                </p>
                <p className="seccion-texto">{c.resumen[lang]}</p>
              </header>
              <Contenido lang={lang} />
              <nav className="biblia-pasos" aria-label={t.otros}>
                {anterior ? (
                  <a className="boton" href={pathCapitulo(anterior.id, lang)} rel="prev">
                    ← {t.anterior}: {anterior.titulo[lang]}
                  </a>
                ) : (
                  <a className="boton" href={t.base}>
                    ← {t.indice}
                  </a>
                )}
                {siguiente ? (
                  <a className="boton" href={pathCapitulo(siguiente.id, lang)} rel="next">
                    {t.siguiente}: {siguiente.titulo[lang]} →
                  </a>
                ) : (
                  <a className="boton" href={t.base}>
                    {t.indice} →
                  </a>
                )}
              </nav>
            </article>

            <aside className="biblia-lateral" aria-labelledby="biblia-lateral-t">
              <h2 id="biblia-lateral-t">
                <a href={t.base}>{t.otros}</a>
              </h2>
              <ol>
                {CAPITULOS.map((x) => (
                  <li key={x.id} className={x.id === id ? 'actual' : undefined}>
                    {lista.some((y) => y.id === x.id) ? (
                      <a href={pathCapitulo(x.id, lang)} aria-current={x.id === id ? 'page' : undefined}>
                        <span>{x.n}</span> {x.titulo[lang]}
                      </a>
                    ) : (
                      <span className="biblia-lateral-plan">
                        <span>{x.n}</span> {x.titulo[lang]} <small>({t.estados.planificado.t})</small>
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </main>
      <Pie lang={lang} arriba="#contenido" />
    </>
  );
}
