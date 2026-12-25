JSCAMP: es un bootcamp creado por MiduDev donde yo Crearé mi propia web con tecnologías actuales

## Desplegar con Netlify Drop

El proyecto es estático y no necesita instalar dependencias ni ejecutar una compilación.

1. Sube la carpeta raíz del proyecto a Netlify Drop. Debe incluir `index.html`, `public/` y `views/`.
2. No subas únicamente `public/`: las páginas de empleos y detalles y sus datos están en `views/`.
3. La entrada de la raíz redirige a `public/index.html`.

[url](https://gleaming-gecko-0e0ac7.netlify.app)

## Variante React + Vite

La versión original sigue disponible en la raíz y no depende de esta copia. La web completa en `react-vite/` usa React, Vite y SWC; incluye inicio, listado de empleos, detalles, catálogo, estilos e imágenes dentro de esa carpeta.

1. Instala Node.js 20.19+ o 22.12+.
2. Ejecuta `cd react-vite` y `npm install`.
3. Ejecuta `npm run dev` para iniciar el servidor local.
4. Ejecuta `npm run build` para generar la versión de producción en `react-vite/dist/`.

La copia React mantiene búsqueda, filtros combinables, paginación y páginas de detalle. Sus datos están en `react-vite/src/data/jobs.json` y sus recursos estáticos en `react-vite/public/`.