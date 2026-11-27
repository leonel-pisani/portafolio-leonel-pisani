# Portfolio – Leonel Pisani

Portfolio personal: Desarrollador Full Stack. Sitio publicado en https://leonel-pisani.github.io/portafolio-leonel-pisani/

## Stack
Vite + React + TypeScript, CSS plano (sin dependencias de UI). Publicado en GitHub Pages desde la rama `gh-pages`.

## Estructura
- `src/data.ts`: **todo el contenido** (proyectos, habilidades, experiencia, formación, links). Se edita acá.
- `src/App.tsx`: estructura de la página. `src/styles.css`: estilos (modo claro/oscuro automático).
- `public/CV_Leonel_Pisani_FullStack.pdf`: CV descargable desde el sitio. Para actualizarlo, reemplazar el archivo manteniendo el nombre.
- `legacy/`: diseño anterior (componentes, hooks y estilos), conservado por si se quiere recuperar algo. No se compila ni se lintea.

## Comandos
```bash
npm install        # una sola vez
npm run dev        # desarrollo local
npm run build      # compila a dist/
npm run lint
npm run deploy     # publica dist/ en la rama gh-pages
```

## Publicar una nueva versión
1. `npm run build` (verifica que compile).
2. `git add . && git commit -m "mensaje" && git push` (guarda el código fuente en `main`).
3. `npm run deploy` (sube el build a `gh-pages`; en 1-2 minutos se actualiza el sitio).
