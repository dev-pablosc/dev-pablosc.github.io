# dev-pablosc.github.io

Portafolio personal de **Pablo Sánchez Calvimontes**: desarrollo web, docencia y ciberseguridad.

> **Estado:** Etapa 3 — Shell global y navegación.
> El plan completo, las etapas y las reglas de trabajo están en [`PLAN.md`](./PLAN.md).

## Stack

- [Next.js 16](https://nextjs.org/) (App Router) + TypeScript
- CSS Modules + variables CSS
- [Motion](https://motion.dev/) para animaciones
- ESLint + Prettier
- Contenido centralizado y tipado en `content/`

## Requisitos

- Node.js `>= 20.9` (recomendado: 22 LTS, ver `.nvmrc`)
- npm

## Instalación

```bash
npm install
npm run dev
```

El sitio queda disponible en <http://localhost:3000>.

## Scripts

| Script                 | Qué hace                         |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Servidor de desarrollo           |
| `npm run build`        | Build de producción              |
| `npm run start`        | Sirve el build de producción     |
| `npm run lint`         | ESLint                           |
| `npm run lint:fix`     | ESLint con autocorrección        |
| `npm run typecheck`    | TypeScript sin emitir archivos   |
| `npm run format`       | Prettier sobre todo el proyecto  |
| `npm run format:check` | Verifica el formato sin escribir |

## Estructura

```txt
app/                  Rutas y layout de Next.js
components/           Componentes reutilizables (layout, ui, sections)
content/              Contenido editable y tipado
styles/               Tokens y estilos globales
public/               Assets estáticos (CV, imágenes)
PRODUCT.md            Verdad del producto: usuarios, alcance y restricciones
DESIGN.md             Contrato visual: tokens, tipografía, componentes y reglas
PLAN.md               Plan de trabajo por etapas
index.html            Página de "sitio en construcción" para GitHub Pages
```

## Sistema de diseño

- La identidad vive en [`DESIGN.md`](./DESIGN.md) y en `styles/tokens.css`.
- El sitio usa **tema oscuro por defecto**: papel `#121110`, tinta `#F1EADF`, rojo `#FF5A5F` y azul `#7AA2FF`.
- Los componentes base están en `components/ui/`.
- La ruta interna `/design-system` documenta color, tipografía, espaciado, componentes, movimiento y reglas. Está marcada como `noindex`.
- Tipografías: Bricolage Grotesque (display), Public Sans (texto) y JetBrains Mono (datos), autoalojadas con `next/font`.
- El recurso memorable es el desfase de impresión rojo/azul; se usa una sola vez, no como decoración repetida.

## Contenido

Todo el contenido editable vive en `content/`:

- `site.ts`: datos personales, navegación y links.
- `projects.ts`: proyectos.
- `teaching.ts`: materias y enfoque docente.
- `security.ts`: formación y áreas de ciberseguridad.
- `stack.ts`: tecnologías agrupadas por área.
- `types.ts`: tipos compartidos.

Los datos de ejemplo están marcados con `TODO:` y deben reemplazarse antes de la Etapa 10.

## Flujo de trabajo

- Se trabaja **solo en la rama `dev`**.
- Cada etapa genera **un commit automático** en `dev` con un mensaje breve (Conventional Commits en español); el agente lo crea al terminar.
- El usuario revisa cada etapa y puede pedir correcciones (`cambios: ...`), que se commitean aparte. Para avanzar de etapa hace falta su visto bueno.
- El **push lo hace el usuario manualmente**. El agente nunca pushea.
- `main` se actualiza únicamente por merge manual del usuario.

## Deploy

- **Producción:** Vercel, desde otro repositorio (este repo no es la fuente del deploy). URL: <https://devpablo.vercel.app/>.
- **GitHub Pages:** este repo solo redirige. `main` sirve un `index.html` con redirect inmediato (meta refresh + canonical) a la URL de Vercel; GitHub Pages no soporta redirects 301 del servidor.

## Calidad antes de cerrar una etapa

```bash
npm run lint
npm run typecheck
npm run build
```

Además: responsive de 320 px a 1440 px, navegación por teclado, foco visible y respeto por `prefers-reduced-motion`.
