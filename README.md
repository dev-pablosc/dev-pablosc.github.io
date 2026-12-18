# dev-pablosc.github.io

Este repositorio ya no contiene el portafolio: solo redirige la URL histórica
de GitHub Pages a la producción en Vercel.

- **Producción:** <https://devpablo.vercel.app/> (Vercel, desde otro repositorio)
- **GitHub Pages:** la rama `main` sirve `index.html`, un redirect inmediato
  (meta refresh + canonical + enlace visible) a la URL de Vercel.
  GitHub Pages no soporta redirects 301 del servidor.

Para cambiar el destino, alcanza con editar la URL en `index.html`.

El código Next.js que vivía acá quedó respaldado en la rama
`backup/dev-next` y el tag `backup-dev-next-2026-12-18`.
