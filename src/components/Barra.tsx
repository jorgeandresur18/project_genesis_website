// La barra de arriba, compartida por todas las páginas. En la portada sus enlaces son anclas; en las demás páginas
// llevan a la sección de la portada del mismo idioma. El botón de idioma es un enlace a la página equivalente.
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { CAJA } from '../data/caja_blanca';
import { DEMO, TEXTOS, type Lang } from '../data/textos';
import { guardarIdioma } from '../sitio/idioma';
import { alterna, inicio, type Ruta } from '../sitio/rutas';

// La barra: a la vista, lo principal; en «Más», el resto. En el celular, todo en el menú ☰.
const NAV_PRINCIPAL = ['proyecto', 'personajes', 'capturas', 'bootcamp', 'rpg'] as const;
const NAV_MAS = ['boringram', 'caja', 'autor'] as const;
const NAV_MOVIL = ['proyecto', 'personajes', 'capturas', 'boringram', 'bootcamp', 'rpg', 'caja', 'autor', 'apoyar'] as const;

// El enlace de los aspectos técnicos (antes «Caja blanca»).
export const TECNICO = 'aspectos-tecnicos';

interface Props {
  lang: Lang;
  ruta: Ruta;
  /** Lo que se está viendo: una sección de la portada, o null. */
  activa: string | null;
  /** La vista de aspectos técnicos abierta (en la portada). */
  tecnico?: boolean;
}

export function Barra({ lang, ruta, activa, tecnico = false }: Props) {
  const t = TEXTOS[lang];
  const enPortada = ruta.pagina.tipo === 'inicio';
  // Un ancla de la portada: en la portada, `#k`; en otra página, la portada del mismo idioma con su ancla.
  const ancla = (k: string) => (enPortada ? `#${k}` : `${inicio(lang)}#${k}`);
  const destino = (k: string) => ancla(k === 'caja' ? TECNICO : k);

  const [menu, setMenu] = useState(false);
  // La barra: transparente arriba del todo; al bajar se oscurece y se hace más baja.
  const [compacta, setCompacta] = useState(false);
  // El botón «Jugar demo» de la barra aparece cuando ya se bajó más de una pantalla.
  const [abajo, setAbajo] = useState(false);
  useEffect(() => {
    let cuadro = 0;
    const medir = () => {
      cuadro = 0;
      setCompacta(window.scrollY > 24);
      setAbajo(window.scrollY > window.innerHeight);
    };
    const onScroll = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(cuadro);
    };
  }, []);

  // «Más»: se abre al pasar el mouse o con un clic (y se cierra al elegir, con Escape o al tocar fuera).
  const [mas, setMas] = useState(false);
  const masRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!mas) return;
    const fuera = (e: PointerEvent) => {
      if (!masRef.current?.contains(e.target as Node)) setMas(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMas(false);
    document.addEventListener('pointerdown', fuera);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', fuera);
      window.removeEventListener('keydown', onKey);
    };
  }, [mas]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  // La línea plateada bajo el enlace de lo que se ve: se desliza de uno a otro.
  const navRef = useRef<HTMLElement>(null);
  const clave = tecnico ? 'mas' : activa && (NAV_MAS as readonly string[]).includes(activa) ? 'mas' : activa;
  const [linea, setLinea] = useState<{ left: number; width: number } | null>(null);
  useLayoutEffect(() => {
    const medir = () => {
      const el = clave ? navRef.current?.querySelector<HTMLElement>(`[data-k="${clave}"]`) : null;
      const nav = navRef.current;
      if (!el || !nav) return setLinea(null);
      const r = el.getBoundingClientRect();
      setLinea({ left: r.left - nav.getBoundingClientRect().left, width: r.width });
    };
    medir();
    // Otra vez cuando la barra termina de cambiar de alto (al bajar o volver arriba) y cargan las fuentes.
    const otra = window.setTimeout(medir, 350);
    document.fonts?.ready.then(medir);
    window.addEventListener('resize', medir);
    return () => {
      window.clearTimeout(otra);
      window.removeEventListener('resize', medir);
    };
  }, [clave, lang, compacta]);

  // El idioma: la misma página en el otro idioma (en la portada, con la sección que se está viendo) y se recuerda.
  const otro: Lang = lang === 'es' ? 'en' : 'es';
  const cambiarIdioma = (e: MouseEvent<HTMLAnchorElement>) => {
    guardarIdioma(otro);
    if (enPortada && window.location.hash) e.currentTarget.href = alterna(ruta) + window.location.hash;
  };

  return (
    <>
      <header className={`nav ${compacta || menu ? 'compacta' : ''}`}>
        <a href={enPortada ? '#inicio' : inicio(lang)} className="nav-marca" aria-label="PROJECT GENESIS" title="PROJECT GENESIS">
          <img src="/marca/icono-256.png" alt="" />
          <i className="nav-marca-brillo" aria-hidden />
        </a>

        {/* En la computadora: lo principal a la vista y el resto en «Más». */}
        <nav className="nav-principal" ref={navRef} aria-label={t.nav.mas}>
          {NAV_PRINCIPAL.map((k) => (
            <a key={k} data-k={k} href={ancla(k)} className={clave === k ? 'activo' : undefined}>
              {t.nav[k]}
            </a>
          ))}
          <div className={`nav-mas ${mas ? 'abierto' : ''}`} ref={masRef}>
            <button
              type="button"
              data-k="mas"
              className={clave === 'mas' ? 'activo' : undefined}
              aria-expanded={mas}
              aria-haspopup="true"
              onClick={() => setMas((m) => !m)}
            >
              {t.nav.mas}
              <svg viewBox="0 0 10 6" aria-hidden>
                <path d="M1 1l4 4 4-4" />
              </svg>
            </button>
            <div className="nav-mas-menu" onClick={() => setMas(false)}>
              {NAV_MAS.map((k) => (
                <a key={k} href={destino(k)} className={(k === 'caja' ? tecnico : activa === k) ? 'activo' : undefined}>
                  {k === 'caja' ? (
                    <>
                      <img className="nav-tecnico-icono" src="/marca/tecnico_emblema.webp" alt="" /> {CAJA[lang].nav}
                    </>
                  ) : (
                    t.nav[k]
                  )}
                </a>
              ))}
            </div>
          </div>
          {linea && <span className="nav-linea" style={{ transform: `translateX(${linea.left}px)`, width: linea.width }} aria-hidden />}
        </nav>

        <div className="nav-acciones">
          <a className={`nav-jugar ${abajo ? 'visible' : ''}`} href={DEMO} target="_blank" rel="noreferrer" tabIndex={abajo ? 0 : -1}>
            ▶ {t.nav.jugar}
          </a>
          <a className={`nav-apoyar ${!tecnico && activa === 'apoyar' ? 'activo' : ''}`} href={ancla('apoyar')}>
            ♥ {t.nav.apoyar}
          </a>
          <a className="nav-idioma" href={alterna(ruta)} hrefLang={otro} lang={otro} onClick={cambiarIdioma}>
            {t.idioma}
          </a>
          {/* En el celular los enlaces van en un menú desplegable. */}
          <button
            type="button"
            className={`nav-hamburguesa ${menu ? 'abierto' : ''}`}
            aria-label={CAJA[lang].menu}
            aria-expanded={menu}
            aria-controls="nav-enlaces"
            onClick={() => setMenu((m) => !m)}
          >
            <i />
            <i />
            <i />
          </button>
        </div>

        {/* El menú del celular: todo, en una lista. */}
        <nav id="nav-enlaces" className={`nav-movil ${menu ? 'abierto' : ''}`} onClick={() => setMenu(false)} aria-label={CAJA[lang].menu}>
          {NAV_MOVIL.map((k) => (
            <a key={k} href={destino(k)} className={(k === 'caja' ? tecnico : !tecnico && activa === k) ? 'activo' : undefined}>
              {k === 'caja' ? CAJA[lang].nav : t.nav[k]}
            </a>
          ))}
          <a className="boton boton-principal nav-movil-jugar" href={DEMO} target="_blank" rel="noreferrer">
            ▶ {t.hero.jugar}
          </a>
        </nav>
      </header>
      {menu && <div className="nav-velo" onClick={() => setMenu(false)} aria-hidden />}
    </>
  );
}
