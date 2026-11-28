// «Conoce más del proyecto»: el texto completo aprobado del juego (src/data/conoce/, copia literal de la versión
// publicada 1.4.1), con su misma estructura: aviso, índice por partes, secciones, subtítulos, canciones, anexos,
// cierre y enlaces. No se resume ni se edita. Única excepción a la copia literal (orden del autor, 28/11): el enlace
// al repositorio del juego, que es privado, se sustituyó en los JSON por la Biblia Técnica.
import { TitleBackground } from '../components/TitleBackground';
import { Barra } from '../components/Barra';
import { Pie } from '../components/Pie';
import conoceEs from '../data/conoce/conoce_mas.es.json';
import conoceEn from '../data/conoce/conoce_mas.en.json';
import { destinoDe, TextoConoce } from '../sitio/formatoConoce';
import { inicio, type Ruta } from '../sitio/rutas';
import { definirPagina } from '../sitio/perezosas';

const DATOS = { es: conoceEs, en: conoceEn };

// Los rótulos de la página: los mismos del juego (src/data/i18n del juego, «conoce.*»), más la ruta de navegación.
// Las rutas y los metadatos están en src/paginas/conoce/registro.ts (un módulo ligero: este, con el texto completo,
// se descarga solo en su página).
const UI = {
  es: { escuchar: 'Escúchala en Spotify', aviso: 'Escúchala en Spotify (se abre en una pestaña nueva)', indice: 'Índice', partes: { juego: 'El juego', autor: 'El autor' }, inicio: 'Inicio', migas: 'Ruta de navegación' },
  en: { escuchar: 'Listen on Spotify', aviso: 'Listen on Spotify (opens in a new tab)', indice: 'Contents', partes: { juego: 'The game', autor: 'The author' }, inicio: 'Home', migas: 'Breadcrumb' },
};

type Cancion = { personaje?: string; cancion: string; banda: string; nota?: string; spotify?: string };
type Bloque = { parrafos: string[]; canciones?: Cancion[]; cierre?: string[] };
type Seccion = Bloque & { titulo: string; parte?: string; anexos?: Bloque[] };
type Enlace = { texto: string; url: string; destacado?: boolean };

function BloqueConoce({ b, aviso, escuchar }: { b: Bloque; aviso: string; escuchar: string }) {
  return (
    <>
      {/* Un párrafo que empieza con «### » es un subtítulo dentro de la sección (la nota personal). */}
      {b.parrafos.map((p, i) =>
        p.startsWith('### ') ? (
          <h4 key={i} className="about-subtitulo">
            {p.slice(4)}
          </h4>
        ) : (
          <p key={i}>
            <TextoConoce texto={p} aviso={aviso} />
          </p>
        ),
      )}
      {/* La canción de cada personaje, con su botón a Spotify solo si la obra está en el catálogo. */}
      {b.canciones?.map((c) => {
        const href = destinoDe(c.spotify);
        return (
          <div key={c.cancion} className="about-cancion">
            <p>
              {c.personaje && <b>{c.personaje}:</b>} «{c.cancion}», {c.banda}. {c.nota}
            </p>
            {href && (
              <a className="about-spotify" href={href} target="_blank" rel="noopener noreferrer" title={aviso}>
                ▶ {escuchar}
              </a>
            )}
          </div>
        );
      })}
      {b.cierre?.map((p, i) => (
        <p key={`c${i}`}>
          <TextoConoce texto={p} aviso={aviso} />
        </p>
      ))}
    </>
  );
}

export function ConoceMas({ ruta }: { ruta: Ruta }) {
  const lang = ruta.lang;
  const d = DATOS[lang];
  const ui = UI[lang];
  const secciones = d.secciones as Seccion[];
  // Un enlace que empieza con «/» es una página de este sitio (la Biblia Técnica): se abre en la misma pestaña.
  const enlaces = (d.enlaces as Enlace[]).map((l) => ({ ...l, interno: l.url.startsWith('/') }));
  return (
    <>
      <div className="fondo">
        <TitleBackground lang={lang} />
      </div>
      <Barra lang={lang} ruta={ruta} activa="conoce" />
      <main id="contenido" className="pagina">
        <div className="seccion about">
          <nav className="migas" aria-label={ui.migas}>
            <ol>
              <li>
                <a href={inicio(lang)}>{ui.inicio}</a>
              </li>
              <li aria-current="page">{d.titulo}</li>
            </ol>
          </nav>
          <header className="pagina-cabeza">
            <img className="about-logo" src="/marca/logo.webp" alt="PROJECT GENESIS" />
            <h1>{d.titulo}</h1>
            {d.aviso && <p className="about-aviso">{d.aviso}</p>}
          </header>

          <nav className="about-indice" id="indice" aria-labelledby="about-indice-t">
            <h2 id="about-indice-t" className="about-indice-t">
              {ui.indice}
            </h2>
            {/* Primero lo que va antes de todo (la advertencia); después, el juego y el autor por separado. */}
            {([undefined, 'juego', 'autor'] as const).map((parte) => (
              <div key={parte ?? 'inicio'} className="about-indice-parte">
                {parte && <span>{ui.partes[parte]}</span>}
                <ul>
                  {secciones.map((s, i) =>
                    s.parte === parte ? (
                      <li key={s.titulo}>
                        <a href={`#seccion-${i}`}>{s.titulo}</a>
                      </li>
                    ) : null,
                  )}
                </ul>
              </div>
            ))}
          </nav>

          {secciones.map((s, i) => (
            <section key={s.titulo} className="about-section" id={`seccion-${i}`} aria-labelledby={`seccion-${i}-t`}>
              {/* El título de la parte, antes de su primera sección. */}
              {s.parte && (i === 0 || s.parte !== secciones[i - 1].parte) && <h2 className="about-parte">{ui.partes[s.parte as 'juego' | 'autor']}</h2>}
              <h3 id={`seccion-${i}-t`}>{s.titulo}</h3>
              <BloqueConoce b={s} aviso={ui.aviso} escuchar={ui.escuchar} />
              {s.anexos?.map((b, k) => <BloqueConoce key={k} b={b} aviso={ui.aviso} escuchar={ui.escuchar} />)}
              <a className="about-arriba" href="#indice">
                ↑ {ui.indice}
              </a>
            </section>
          ))}

          <div className="about-links">
            {enlaces.map((l) =>
              l.interno ? (
                <a key={l.url} className="about-link" href={l.url}>
                  {l.texto}
                </a>
              ) : (
                <a key={l.url} className={`about-link ${'destacado' in l && l.destacado ? 'about-link-main' : ''}`} href={l.url} target="_blank" rel="noopener noreferrer">
                  {l.texto}
                  {'destacado' in l && l.destacado && <img src="/marca/paypal.webp" alt="PayPal" />}
                </a>
              ),
            )}
          </div>
        </div>
      </main>
      <Pie lang={lang} arriba="#contenido" />
    </>
  );
}

// Disponible para el selector de páginas (src/sitio/Sitio.tsx) en cuanto este módulo se carga.
definirPagina('conoce', ConoceMas);
