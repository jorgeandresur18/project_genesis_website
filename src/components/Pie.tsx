// El pie y el botón para volver arriba, compartidos por todas las páginas.
import { useEffect, useState } from 'react';
import { TEXTOS, type Lang } from '../data/textos';

export function Pie({ lang, arriba }: { lang: Lang; /** El ancla de arriba de la página (en la portada, `#inicio`). */ arriba: string }) {
  const t = TEXTOS[lang];
  // El botón para volver arriba aparece cuando ya se bajó más de una pantalla.
  const [abajo, setAbajo] = useState(false);
  useEffect(() => {
    const onScroll = () => setAbajo(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <>
      <footer className="pie">
        <img src="/marca/logo.webp" alt="PROJECT GENESIS" />
        <p>
          © 2026 · {t.pie} · +18
        </p>
      </footer>
      <a href={arriba} className={`arriba ${abajo ? 'visible' : ''}`} aria-label={t.arriba} title={t.arriba} tabIndex={abajo ? 0 : -1}>
        ↑
      </a>
    </>
  );
}
