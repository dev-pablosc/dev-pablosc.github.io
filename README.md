# dev-pablosc.github.io

Portafolio personal de **Pablo Sánchez Calvimontes**: desarrollo web, docencia y ciberseguridad.

> **Estado:** Etapa 1 — Fundaciones técnicas.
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
PLAN.md               Plan de trabajo por etapas
index.html            Página de "sitio en construcción" para GitHub Pages
```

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
- Cada etapa del plan requiere **aprobación explícita** antes de avanzar.
- Al aprobar cada etapa, el agente entrega un **mensaje de commit** con Conventional Commits en español.
- El agente **no ejecuta `git add`, `git commit` ni `git push`**; el usuario registra y publica manualmente.
- `main` se actualiza únicamente por merge manual del usuario.

## Deploy

- **Producción:** Vercel (conectado al repositorio, branch `main`).
- **Previews:** rama `dev` y pull requests.
- **GitHub Pages:** se mantiene `index.html` como página de "sitio en construcción" hasta la Etapa 11; luego se reemplaza por un redirect a Vercel.

## Calidad antes de cerrar una etapa

```bash
npm run lint
npm run typecheck
npm run build
```

Además: responsive de 320 px a 1440 px, navegación por teclado, foco visible y respeto por `prefers-reduced-motion`.
