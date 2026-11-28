# PROJECT GENESIS — sitio web

La website de **PROJECT GENESIS**, una novela visual con peleas por turnos (+18), en sus tres dimensiones: el juego
como obra, su dimensión creativa («Conoce más») y su documentación de ingeniería de software («Biblia Técnica»).
El juego: https://project-genesis-yeah.vercel.app/ (su código está en un repositorio privado; la website solo muestra
fragmentos recortados en la Biblia Técnica).

Hecha con React + Vite + TypeScript, en español e inglés, sin más dependencias que React.

## Páginas

| Español | Inglés | Qué es |
| --- | --- | --- |
| `/` | `/en/` | La portada: el proyecto, personajes, capturas, Boringram, Bootcamp, el RPG en el televisor CRT, el autor y Apoyar |
| `/biblia-tecnica/` | `/en/technical-bible/` | Índice de la Biblia Técnica: cifras verificadas (con fecha de corte y alcance), estados y capítulos |
| `/biblia-tecnica/<capítulo>/` | `/en/technical-bible/<chapter>/` | Un capítulo (solo los que tienen contenido; los planificados aparecen en el índice, sin enlace) |
| `/conoce-mas/` | `/en/about/` | El texto completo de «Conoce más» del juego (copia literal de la versión publicada) |

El enlace antiguo `/#aspectos-tecnicos` redirige a la Biblia Técnica. El idioma lo fija la URL; el botón ES/EN lleva a
la página equivalente y recuerda la elección (`pg-lang`): quien eligió inglés y entra a `/` va a `/en/`.

## Cómo está hecho

- **Un registro de rutas** (`src/sitio/rutas.ts`) es la única fuente de las páginas: lo usan el navegador, el
  pre-renderizado, el sitemap, `hreflang` y el selector de idioma.
- **Pre-renderizado sin dependencias nuevas:** `npm run build` compila el cliente, compila `src/entry-server.tsx` con
  `vite build --ssr` y ejecuta `scripts/prerender.mjs`, que escribe un `index.html` por página (en su idioma, con su
  título, descripción, `canonical`, `hreflang` y Open Graph absolutos, y su contenido), `404.html` y `sitemap.xml`. El
  navegador hidrata ese HTML.
- **Conoce más** se descarga aparte (solo en su página); el pre-renderizado lo incluye completo.
- `vercel.json` fija el build (`npm run build`), la salida (`dist`) y la barra final de las URL.

### Agregar un capítulo a la Biblia Técnica

1. Su ficha en `src/data/biblia/capitulos.ts` (número, estado, títulos, resumen y slug en los dos idiomas).
2. Su contenido en `src/paginas/biblia/contenido.tsx`.

Con eso tiene página, URL, lugar en el índice, anterior/siguiente, metadatos y entrada en el sitemap. Un capítulo sin
contenido queda «Planificado»: aparece en el índice, sin enlace ni página.

## Comandos
```
npm install
npm run dev      # en local (sin pre-renderizado; todas las rutas funcionan)
npm run build    # la versión para publicar, en dist/ (con pre-renderizado)
```

Los assets (`public/`) salen del juego: los sprites, las hojas del RPG, el fondo del bar, los logos y las capturas.
