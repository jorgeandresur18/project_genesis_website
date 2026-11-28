// Las rutas y los metadatos de «Conoce más» (ligero: la página con el texto completo se descarga aparte).
import { registrarMeta } from '../../sitio/cabeza';
import { registrarPaginas } from '../../sitio/rutas';

const META = {
  es: { titulo: 'Conoce más del proyecto — PROJECT GENESIS', descripcion: 'Qué es PROJECT GENESIS, de qué trata, sus temas, su tono, sus ideas de fondo, sus influencias y las notas del autor.' },
  en: { titulo: 'About the project — PROJECT GENESIS', descripcion: 'What PROJECT GENESIS is, what it is about, its themes, tone, underlying ideas, influences and the author’s notes.' },
};

registrarPaginas(() => [{ pagina: { tipo: 'conoce' }, es: '/conoce-mas/', en: '/en/about/' }]);
registrarMeta((pagina, lang) => (pagina.tipo === 'conoce' ? META[lang] : null));
