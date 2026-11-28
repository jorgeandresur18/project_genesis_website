// La Biblia Técnica: sus capítulos (escritos y planificados) y los textos de sus páginas, en español e inglés.
// El estado es el de la DOCUMENTACIÓN, no el del sistema que describe. Solo los capítulos con contenido
// (src/paginas/biblia/contenido.tsx) tienen página y URL; los planificados aparecen en el índice, sin enlace.
// Para agregar un capítulo: su entrada aquí (con slug) y su contenido allá. Nada más cambia.
import type { Lang } from '../textos';

export type Estado = 'publicado' | 'en_desarrollo' | 'planificado';

export interface Capitulo {
  id: string;
  n: number;
  estado: Estado;
  /** La fecha de corte del contenido (los planificados no tienen). */
  corte?: string;
  slug: Record<Lang, string>;
  titulo: Record<Lang, string>;
  resumen: Record<Lang, string>;
}

const CORTE = '2026-11-28';

export const CAPITULOS: Capitulo[] = [
  {
    id: 'como-leer', n: 0, estado: 'publicado', corte: CORTE,
    slug: { es: 'como-leer', en: 'how-to-read' },
    titulo: { es: 'Cómo leer esta documentación', en: 'How to read this documentation' },
    resumen: { es: 'Qué cubre la Biblia Técnica, qué significa cada estado y qué se reserva.', en: 'What the Technical Bible covers, what each status means and what is held back.' },
  },
  {
    id: 'proyecto', n: 1, estado: 'planificado',
    slug: { es: 'el-proyecto', en: 'the-project' },
    titulo: { es: 'El proyecto', en: 'The project' },
    resumen: { es: 'Origen, alcance y requisitos de una novela visual con JRPG que corre en el navegador.', en: 'Origin, scope and requirements of a visual novel with a JRPG that runs in the browser.' },
  },
  {
    id: 'arquitectura', n: 2, estado: 'publicado', corte: CORTE,
    slug: { es: 'arquitectura', en: 'architecture' },
    titulo: { es: 'Arquitectura', en: 'Architecture' },
    resumen: { es: 'La historia vive en datos; el motor, en código: cómo se separan los datos, el motor y la interfaz.', en: 'The story lives in data; the engine, in code: how data, engine and interface are kept apart.' },
  },
  {
    id: 'motor-narrativo', n: 3, estado: 'publicado', corte: CORTE,
    slug: { es: 'motor-narrativo', en: 'narrative-engine' },
    titulo: { es: 'Motor narrativo', en: 'Narrative engine' },
    resumen: { es: 'Escenas, condiciones, variables y decisiones como funciones puras; el mapa del Capítulo 1.', en: 'Scenes, conditions, variables and choices as pure functions; the Chapter 1 map.' },
  },
  {
    id: 'sistema-rpg', n: 4, estado: 'en_desarrollo', corte: CORTE,
    slug: { es: 'sistema-rpg', en: 'rpg-system' },
    titulo: { es: 'Sistema RPG', en: 'RPG system' },
    resumen: { es: 'Los combates por turnos, separados del dibujo: daño, estados, especiales y los personajes por dentro.', en: 'Turn-based battles, kept apart from drawing: damage, status effects, specials and the characters inside.' },
  },
  {
    id: 'boringram', n: 5, estado: 'planificado',
    slug: { es: 'boringram', en: 'boringram' },
    titulo: { es: 'Boringram', en: 'Boringram' },
    resumen: { es: 'El celular de Jair como sistema de eventos que sigue la hora del mundo real.', en: 'Jair’s phone as an event system that follows real-world time.' },
  },
  {
    id: 'bootcamp', n: 6, estado: 'planificado',
    slug: { es: 'bootcamp-y-coffeeide', en: 'bootcamp-and-coffeeide' },
    titulo: { es: 'Bootcamp y CoffeeIDE', en: 'Bootcamp and CoffeeIDE' },
    resumen: { es: 'El curso de programación dentro del juego y su IDE: sesiones, reacciones, accesibilidad y temas.', en: 'The coding course inside the game and its IDE: sessions, reactions, accessibility and themes.' },
  },
  {
    id: 'calidad', n: 7, estado: 'en_desarrollo', corte: CORTE,
    slug: { es: 'calidad-y-pruebas', en: 'quality-and-testing' },
    titulo: { es: 'Calidad y pruebas', en: 'Quality and testing' },
    resumen: { es: 'La prueba de rutas, las pruebas unitarias y las de navegador: cómo se protege cada cambio.', en: 'The route test, unit tests and browser tests: how every change is protected.' },
  },
  {
    id: 'gnea', n: 8, estado: 'planificado',
    slug: { es: 'gnea', en: 'gnea' },
    titulo: { es: 'GNEA, el analizador del motor narrativo', en: 'GNEA, the narrative engine analyzer' },
    resumen: { es: 'Grafo, análisis estático, simulación y validación bilingüe del guion. Se desarrolla en una rama independiente del juego.', en: 'Graph, static analysis, simulation and bilingual validation of the script. Developed in a branch separate from the game.' },
  },
  {
    id: 'herramientas', n: 9, estado: 'en_desarrollo', corte: CORTE,
    slug: { es: 'herramientas-internas', en: 'internal-tools' },
    titulo: { es: 'Herramientas internas', en: 'Internal tools' },
    resumen: { es: 'Lo que se construyó para hacer el juego: el editor de diálogos en vivo y la cadena del arte.', en: 'What was built to make the game: the live dialogue editor and the art pipeline.' },
  },
  {
    id: 'requisitos', n: 10, estado: 'planificado',
    slug: { es: 'ingenieria-narrativa', en: 'narrative-engineering' },
    titulo: { es: 'Ingeniería narrativa y de requisitos', en: 'Narrative and requirements engineering' },
    resumen: { es: 'Cómo se registran, se rastrean y se verifican las decisiones narrativas y sus inconsistencias, sin revelar la historia.', en: 'How narrative decisions and their inconsistencies are recorded, traced and checked, without revealing the story.' },
  },
  {
    id: 'metodologia', n: 11, estado: 'planificado',
    slug: { es: 'metodologia', en: 'methodology' },
    titulo: { es: 'Metodología, ramas y versiones', en: 'Methodology, branches and versions' },
    resumen: { es: 'Ramas, versiones publicadas, trabajo en dos entornos y control de cambios.', en: 'Branches, released versions, working across two environments and change control.' },
  },
  {
    id: 'ia', n: 12, estado: 'planificado',
    slug: { es: 'ia-y-desarrollo-multiagente', en: 'ai-and-multi-agent-development' },
    titulo: { es: 'IA y desarrollo multiagente', en: 'AI and multi-agent development' },
    resumen: { es: 'Qué hizo cada herramienta de inteligencia artificial, cómo se supervisó y cuáles son sus límites.', en: 'What each artificial intelligence tool did, how it was supervised and what its limits are.' },
  },
  {
    id: 'investigacion', n: 13, estado: 'planificado',
    slug: { es: 'investigacion-y-decisiones', en: 'research-and-decisions' },
    titulo: { es: 'Investigación tecnológica y decisiones de arquitectura', en: 'Technology research and architecture decisions' },
    resumen: { es: 'Qué tecnologías se evaluaron, cuáles se descartaron y por qué.', en: 'Which technologies were evaluated, which were ruled out and why.' },
  },
  {
    id: 'lecciones', n: 14, estado: 'planificado',
    slug: { es: 'errores-y-lecciones', en: 'mistakes-and-lessons' },
    titulo: { es: 'Errores, deuda técnica y lecciones', en: 'Mistakes, technical debt and lessons' },
    resumen: { es: 'Lo que salió mal, lo que sigue pendiente y lo aprendido.', en: 'What went wrong, what is still pending and what was learned.' },
  },
  {
    id: 'evolucion', n: 15, estado: 'planificado',
    slug: { es: 'evolucion-y-metricas', en: 'evolution-and-metrics' },
    titulo: { es: 'Evolución y métricas', en: 'Evolution and metrics' },
    resumen: { es: 'Cómo creció el proyecto, versión a versión, con métricas verificables.', en: 'How the project grew, version by version, with verifiable metrics.' },
  },
];

// Las fechas, escritas a mano (no con toLocaleDateString): el pre-renderizado y el navegador tienen que dar lo mismo.
const MESES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MESES_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const partes = (iso: string) => iso.split('-').map(Number) as [number, number, number];
const fechaEs = (iso: string) => {
  const [a, m, d] = partes(iso);
  return `${d} de ${MESES_ES[m - 1]} de ${a}`;
};
const fechaEn = (iso: string) => {
  const [a, m, d] = partes(iso);
  return `${MESES_EN[m - 1]} ${d}, ${a}`;
};

export const BIBLIA = {
  es: {
    nombre: 'Biblia Técnica',
    base: '/biblia-tecnica/',
    titulo: 'Biblia Técnica',
    sub: 'Documentación de ingeniería de software de PROJECT GENESIS',
    intro: [
      'Cómo se diseña, se construye y se prueba una novela visual con combates de JRPG que corre en el navegador: su arquitectura, sus sistemas, sus herramientas, sus pruebas y sus límites, escritos a partir del código y de los registros del proyecto.',
      'Cada capítulo indica su estado y su fecha de corte. Lo planificado aparece en el índice para mostrar el alcance previsto, pero no se presenta como hecho.',
    ],
    cifrasTitulo: 'El proyecto en cifras',
    estadosTitulo: 'Los estados',
    capitulosTitulo: 'Capítulos',
    capitulo: 'Capítulo',
    estados: {
      publicado: { t: 'Publicado', d: 'Completo para su fecha de corte.' },
      en_desarrollo: { t: 'En desarrollo', d: 'Tiene contenido publicado, todavía incompleto.' },
      planificado: { t: 'Planificado', d: 'Previsto, todavía sin contenido.' },
    } as Record<Estado, { t: string; d: string }>,
    corte: 'Fecha de corte',
    migas: 'Ruta de navegación',
    inicio: 'Inicio',
    indice: 'Índice de la Biblia',
    anterior: 'Anterior',
    siguiente: 'Siguiente',
    otros: 'Capítulos',
    sinContenido: 'Sin contenido todavía',
    jugar: 'Jugar la demo del Capítulo 1',
    meta: { titulo: 'Biblia Técnica — PROJECT GENESIS', descripcion: 'Documentación de ingeniería de software de PROJECT GENESIS: arquitectura, motor narrativo, sistema RPG, pruebas y herramientas, con su estado y su fecha de corte.' },
    fecha: (iso: string) => fechaEs(iso),
  },
  en: {
    nombre: 'Technical Bible',
    base: '/en/technical-bible/',
    titulo: 'Technical Bible',
    sub: 'Software engineering documentation for PROJECT GENESIS',
    intro: [
      'How a visual novel with JRPG battles that runs in the browser is designed, built and tested: its architecture, systems, tools, tests and limits, written from the code and the project’s records.',
      'Every chapter states its status and its cut-off date. Planned chapters appear in the index to show the intended scope, but they are not presented as done.',
    ],
    cifrasTitulo: 'The project in numbers',
    estadosTitulo: 'Statuses',
    capitulosTitulo: 'Chapters',
    capitulo: 'Chapter',
    estados: {
      publicado: { t: 'Published', d: 'Complete as of its cut-off date.' },
      en_desarrollo: { t: 'In progress', d: 'Some content is published; still incomplete.' },
      planificado: { t: 'Planned', d: 'Intended, no content yet.' },
    } as Record<Estado, { t: string; d: string }>,
    corte: 'Cut-off date',
    migas: 'Breadcrumb',
    inicio: 'Home',
    indice: 'Bible index',
    anterior: 'Previous',
    siguiente: 'Next',
    otros: 'Chapters',
    sinContenido: 'No content yet',
    jugar: 'Play the Chapter 1 demo',
    meta: { titulo: 'Technical Bible — PROJECT GENESIS', descripcion: 'Software engineering documentation for PROJECT GENESIS: architecture, narrative engine, RPG system, testing and tools, each with its status and cut-off date.' },
    fecha: (iso: string) => fechaEn(iso),
  },
};

/** El capítulo 0: cómo leer esta documentación (texto propio de la Biblia, no viene de Aspectos técnicos). */
export const COMO_LEER = {
  es: {
    bloques: [
      {
        t: 'Qué es',
        p: [
          'La Biblia Técnica documenta cómo se diseña, se construye y se prueba PROJECT GENESIS: sus decisiones de arquitectura, sus sistemas, sus herramientas y sus límites. Es documentación de ingeniería, escrita a partir del código y de los registros del proyecto, y crece junto con el juego.',
        ],
      },
      {
        t: 'Los estados',
        p: [
          'Cada capítulo lleva uno de tres estados, y el estado describe la documentación, no el sistema. Un capítulo planificado no dice que algo esté hecho; cuando un capítulo describe algo que todavía no está en la demo publicada, lo dice.',
        ],
        estados: true,
      },
      {
        t: 'La fecha de corte',
        p: [
          'Cada capítulo con contenido indica su fecha de corte: lo que dice es cierto a esa fecha. Las cifras se miden sobre la versión publicada de la demo y llevan su alcance; si un dato viene de otra fuente, se aclara.',
        ],
      },
      {
        t: 'Lo que no está aquí',
        p: [
          'La historia de los capítulos que todavía no se publicaron, y el código fuente completo: el repositorio del juego es privado. Los fragmentos de código que se muestran son recortes reales del motor.',
        ],
      },
    ],
  },
  en: {
    bloques: [
      {
        t: 'What it is',
        p: [
          'The Technical Bible documents how PROJECT GENESIS is designed, built and tested: its architecture decisions, systems, tools and limits. It is engineering documentation, written from the code and the project’s records, and it grows along with the game.',
        ],
      },
      {
        t: 'The statuses',
        p: [
          'Every chapter carries one of three statuses, and the status describes the documentation, not the system. A planned chapter does not claim anything is done; when a chapter describes something that is not yet in the released demo, it says so.',
        ],
        estados: true,
      },
      {
        t: 'The cut-off date',
        p: [
          'Every chapter with content states its cut-off date: what it says is true as of that date. Figures are measured on the released version of the demo and state their scope; when a figure comes from another source, that is made clear.',
        ],
      },
      {
        t: 'What is not here',
        p: [
          'The story of the chapters that have not been released yet, and the full source code: the game’s repository is private. The code fragments shown are real excerpts from the engine.',
        ],
      },
    ],
  },
} satisfies Record<Lang, { bloques: { t: string; p: string[]; estados?: boolean }[] }>;
