# CV de Andrés Calva

Sitio del CV hecho con **React + TypeScript + Vite**, listo para desplegar en Vercel.

## Comandos

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # genera dist/
pnpm preview    # sirve el build de producción
pnpm lint
```

## Estructura

- `src/data/cv.ts`: todo el contenido del CV. **Para actualizar el CV, edita solo este archivo.**
- `src/components/`: Encabezado, Seccion, ListaEntradas, Habilidades, Referencias y PiePagina.
- `src/styles.css`: estilos.
- `public/`: foto, icono y el PDF descargable (`CV_Andres_Calva.pdf`).

## Despliegue en Vercel

Importa el repositorio en Vercel. `vercel.json` ya indica el framework (Vite), el comando de build y la carpeta `dist`.
