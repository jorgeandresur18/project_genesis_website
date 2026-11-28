// La página para lo que no existe: bilingüe por si la dirección no dice el idioma, con salida a la portada.
import { TitleBackground } from '../components/TitleBackground';
import { Barra } from '../components/Barra';
import { Pie } from '../components/Pie';
import { inicio, type Ruta } from '../sitio/rutas';

const TEXTO = {
  es: { titulo: 'Esta página no existe', texto: 'Quizá se movió o el enlace está mal escrito.', volver: 'Ir a la portada' },
  en: { titulo: 'This page does not exist', texto: 'Maybe it moved, or the link is misspelled.', volver: 'Go to the home page' },
};

export function NoEncontrada({ ruta }: { ruta: Ruta }) {
  const t = TEXTO[ruta.lang];
  return (
    <>
      <div className="fondo">
        <TitleBackground lang={ruta.lang} />
      </div>
      <Barra lang={ruta.lang} ruta={ruta} activa={null} />
      <main id="contenido" className="pagina">
        <section className="seccion pagina-cabeza">
          <p className="cb-ojo">
            <span>$</span> npm run dev
          </p>
          <h1>{t.titulo}</h1>
          <p className="seccion-texto">{t.texto}</p>
          <a className="boton boton-principal" href={inicio(ruta.lang)}>
            {t.volver}
          </a>
        </section>
      </main>
      <Pie lang={ruta.lang} arriba="#contenido" />
    </>
  );
}
