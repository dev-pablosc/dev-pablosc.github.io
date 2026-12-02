# PLAN.md — Portafolio personal de Pablo Sánchez Calvimontes

> **Estado:** Etapa 4 — Hero / portada lista para revisión
> **Repositorio:** `dev-pablosc/dev-pablosc.github.io`
> **Rama de trabajo:** `dev` (nunca se commitea directo en `main`)
> **Hosting:** Vercel (principal) + redirect en GitHub Pages
> **Idioma del sitio:** español
> **Fecha:** 2026-12-01

---

## 1. Resumen

Sitio personal y portafolio profesional para presentar el perfil de **Pablo Sánchez Calvimontes** como desarrollador web, docente de programación / desarrollo web / bases de datos, y diplomado en ciberseguridad.

La prioridad declarada es la **calidad estética**: el sitio debe verse intencional, con personalidad y a la altura de un portafolio profesional, no como una plantilla genérica. La dirección elegida es **brutalista / tipográfica**: tipografía de gran escala, grilla visible, bordes duros, alto contraste, composición asimétrica y movimiento medido.

El trabajo se organiza en **etapas con visto bueno para avanzar**. Ninguna etapa siguiente arranca sin un "aprobado" explícito. Cada etapa terminada genera **un commit automático y breve en `dev`** creado por el agente; el **push lo hace el usuario manualmente**.

---

## 2. Objetivos

- [ ] Construir un portafolio profesional, rápido, accesible y responsive.
- [ ] Mostrar con claridad los tres pilares del perfil: desarrollo, docencia y ciberseguridad.
- [ ] Lograr una estética brutalista/tipográfica de alto impacto, coherente en todas las secciones.
- [ ] Dejar una base mantenible: contenido centralizado, componentes reutilizables, tokens de diseño.
- [ ] Publicar en Vercel conservando `dev-pablosc.github.io` como URL de redirección.
- [ ] Documentar el flujo de trabajo para poder retomar el proyecto sin contexto previo.

## 3. No objetivos (por ahora)

- Blog o sección de artículos.
- Internacionalización (ES/EN).
- CMS, panel de administración o backend propio.
- Analytics o cookies de terceros.
- Tienda, newsletter o membresías.
- Dominio propio (queda previsto para más adelante).

> Cualquier funcionalidad fuera de este alcance requiere una etapa nueva y aprobación explícita.

---

## 4. Decisiones técnicas

| Área | Decisión | Motivo |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | Stack elegido por el usuario; componentes, rutas y SEO sólidos. |
| Estilos | **CSS Modules + variables CSS** | Control fino del look brutalista; evita el aspecto de plantilla. |
| Animación | **Motion** (`motion/react`) | Microinteracciones y reveals; respeta `prefers-reduced-motion`. |
| Tipografía | `next/font/google` | Carga optimizada, sin FOUT agresivo. Candidatas: Archivo Black / Anton + JetBrains Mono + Inter. |
| Contenido | Archivos TypeScript en `content/` | Placeholders centralizados y tipados; reemplazo simple. |
| Formulario | **Web3Forms** | Funciona sin backend; solo requiere access key. |
| Hosting | **Vercel** | Next.js nativo, previews por rama, deploy automático. |
| GitHub Pages | `index.html` de redirección + `.nojekyll` | Conserva `dev-pablosc.github.io` apuntando a Vercel. |
| Paquete | **npm** | Disponible en el entorno; sin configuración extra. |
| Node | **22 LTS** (`.nvmrc` / `engines`) | Estable en Vercel; el entorno local tiene Node 26 y es compatible. |
| Analytics | Ninguno | Privacidad y simplicidad; se evalúa después del lanzamiento. |

### Estructura de carpetas prevista

```txt
app/
  layout.tsx
  page.tsx
  proyectos/[slug]/page.tsx
  design-system/page.tsx      # interno, noindex
  not-found.tsx
  sitemap.ts
  robots.ts
components/
  layout/       # Nav, Footer, Container, SkipLink
  ui/           # Button, Tag, SectionHeading, Marquee, Field
  sections/     # Hero, About, Stack, Projects, Teaching, Security, Contact
content/
  site.ts
  projects.ts
  teaching.ts
  security.ts
  stack.ts
styles/
  tokens.css
  globals.css
public/
  cv/
  images/
docs/           # documentación de mantenimiento (opcional)
```

---

## 5. Principios de diseño (brutalista / tipográfico)

- **La tipografía es la protagonista.** Titulares enormes, tracking ajustado, labels en mono y mayúsculas.
- **Grilla visible y honesta.** Líneas de 1–2 px, bordes duros, bloques que se tocan, sin sombras difusas.
- **Alto contraste.** Texto y fondos con contraste AA mínimo; el acento se usa con intención, no decorativamente.
- **Asimetría controlada.** Composición editorial, no todo centrado; ritmo visual entre secciones.
- **Tramas, no imágenes.** Grilla, líneas de registro y superficies planas; nada de imágenes de stock genéricas.
- **Movimiento medido.** Una entrada orquestada y respuestas a acciones; sin parallax, scroll-jacking ni reveals repetidos.
- **Mobile first real.** Probado de 320 px a 1440 px; sin scroll horizontal.
- **Accesibilidad desde el inicio.** Foco visible, navegación por teclado, `prefers-reduced-motion`, HTML semántico.
- **Cero placeholders olvidados.** Todo dato de ejemplo vive en `content/` y está marcado para reemplazo.

### Paleta aprobada

Dirección elegida: **rojo principal + azul técnico**, sobre papel oscuro y tinta cálida, con **tema oscuro por defecto**. Aprobada el 2026-12-01.

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `--ink` | `#F1EADF` | Texto, bordes y superficies claras | 15.79:1 sobre paper |
| `--paper` | `#121110` | Fondo principal | — |
| `--paper-2` | `#1A1815` | Secciones alternas y bloques | — |
| `--paper-3` | `#221F1B` | Superficies elevadas y campos | — |
| `--red` | `#FF5A5F` | Links, CTA, errores y texto de acento | 6.18:1 ✅ |
| `--red-bright` | `#FF7A7A` | Marcas y acentos de alta visibilidad | 7.47:1 ✅ |
| `--blue` | `#7AA2FF` | Metadata técnica, stack y seguridad | 7.58:1 ✅ |
| `--blue-bright` | `#A8C7FF` | Acento azul de máxima legibilidad | 11.03:1 ✅ |
| `--muted` | `#A79F92` | Texto secundario | 7.20:1 ✅ |
| `--line-soft` | `rgba(241,234,223,.16)` | Grilla y separadores suaves | — |

> El tema oscuro es el único tema y el valor por defecto. En esta inversión, `--ink` es la tinta clara y `--paper` el papel oscuro: los nombres conservan la metáfora editorial. El rojo es el acento principal; el azul se usa con disciplina para información técnica. La identidad se apoya en tipografía propia y un desfase de impresión usado una sola vez, no en decoración repetida.

---

## 6. Reglas de trabajo

### 6.1 Rama, commits y push

- Todo el trabajo se hace en **`dev`**.
- **Nunca** se modifica `main` ni se hace merge automático.
- **El agente crea un commit por cada etapa aprobada**, en `dev`.
- **El agente nunca ejecuta `git push`**; el usuario pushea manualmente cuando lo decida.
- El agente tampoco crea ramas, tags ni reescribe historial.
- No se usan `--force` ni rebases destructivos sin pedido explícito.

### 6.2 Cierre de etapa y aprobación

Al terminar una etapa se entrega:

1. Resumen de lo hecho.
2. Checklist de la etapa con ítems tildados.
3. Cómo probarlo (`npm run dev`, rutas, viewports).
4. Riesgos, deudas o decisiones pendientes.

**Commits automáticos (acuerdo del 2026-12-01):** el agente crea el commit de la etapa en cuanto termina, con un **mensaje breve**, sin esperar aprobación previa. El usuario revisa después y puede pedir `cambios: ...`; los ajustes se registran en un commit de corrección.

Para **avanzar a la siguiente etapa** hace falta el visto bueno del usuario (`aprobado`, `continúa`, etc.). Sin respuesta no se avanza. La aprobación es explícita, no implícita.

El push siempre lo hace el usuario; el agente nunca pushea.

### 6.3 Commits

- **Un commit por etapa terminada**, en `dev`, creado por el agente **automáticamente**.
- Formato: **Conventional Commits en español**, con **mensaje breve** (solo asunto; el detalle queda en `PLAN.md`).
- El agente **no ejecuta `git push`** en ningún caso.
- Ejemplos:

```txt
docs: agregar plan de trabajo por etapas
chore: inicializar Next.js con TypeScript y estructura base
feat(design): crear sistema de diseño brutalista
feat(layout): implementar navegación y shell global
feat(hero): construir portada tipográfica
feat(about): agregar biografía, trayectoria y stack
feat(projects): crear grilla y páginas de proyecto
feat(teaching): documentar materias y enfoque docente
feat(security): agregar sección de ciberseguridad
feat(contact): integrar formulario Web3Forms y descarga de CV
chore(qa): optimizar SEO, accesibilidad y rendimiento
chore(deploy): publicar en Vercel y configurar redirect de Pages
```

### 6.4 Calidad mínima antes de cerrar una etapa

- [ ] `npm run lint` sin errores.
- [ ] `npm run build` exitoso.
- [ ] `npx tsc --noEmit` sin errores (cuando aplique).
- [ ] Sin errores ni warnings en consola del navegador.
- [ ] Sin scroll horizontal entre 320 px y 1440 px.
- [ ] Navegación completa por teclado y foco visible.
- [ ] `prefers-reduced-motion` respetado.
- [ ] Contraste AA en texto y controles.

### 6.5 Contenido y datos

- Ningún dato personal hardcodeado en componentes.
- Todo el contenido editable vive en `content/*.ts` con tipos.
- Los placeholders se marcan con `TODO:` y se listan en la sección 8.
- Las imágenes de ejemplo se generan localmente (SVG/duotono), no se hotlinkean.

### 6.6 Secretos y configuración

- Variables locales en `.env.local` (ignorado por git).
- En Vercel se cargan en Production y Preview.
- Solo se exponen al cliente las variables `NEXT_PUBLIC_*` que sean públicas por diseño.
- La access key de Web3Forms se restringe por dominio en el panel del proveedor.

### 6.7 Skills de diseño

- El usuario buscará skills de estética/frontend y avisará cuando las tenga.
- Se integran al inicio de la **Etapa 2**; si llegan más tarde, se hace una pasada de diseño dentro de la etapa en curso.
- Si no están disponibles, se avanza con criterio propio y se revisa el acabado en la Etapa 10.

### 6.8 Alcance

- No se agregan secciones, dependencias pesadas ni funcionalidades sin aprobación.
- Si aparece una idea nueva, se anota como "backlog" y se evalúa al cerrar la etapa.

---

## 7. Etapas

### Etapa 0 — Plan y acuerdos

**Objetivo:** dejar el plan escrito, aprobado y versionado.

- [ ] Crear `PLAN.md` en la raíz del proyecto.
- [ ] Confirmar stack, hosting, secciones, idioma y reglas de trabajo.
- [ ] Registrar los inputs pendientes del usuario.
- [ ] Aprobar el plan.

**Criterio de aceptación:** el usuario responde `aprobado` al contenido del plan.

**Commit:** `docs: agregar plan de trabajo por etapas`

---

### Etapa 1 — Fundaciones técnicas

**Objetivo:** tener un proyecto Next.js limpio que compile y corra, sin decisiones visuales todavía.

- [ ] Scaffold de Next.js (App Router) + TypeScript + ESLint + Prettier.
- [ ] Instalar `motion` y definir scripts (`dev`, `build`, `start`, `lint`, `typecheck`).
- [ ] Configurar `.nvmrc`, `engines`, `.editorconfig` y `.gitignore`.
- [ ] Crear estructura de carpetas (`app/`, `components/`, `content/`, `styles/`, `public/`).
- [ ] Crear `content/*.ts` con tipos y placeholders realistas.
- [ ] Preservar el `index.html` de "sitio en construcción" para GitHub Pages.
- [ ] Crear `README.md` con scripts, ramas, deploy y convenciones.
- [ ] Verificar `npm run dev`, `npm run lint`, `npm run build` y `tsc --noEmit`.
- [ ] Commit en `dev`.

**Criterio de aceptación:** el proyecto levanta en local, compila sin errores y el contenido editable está centralizado.

**Commit:** `chore: inicializar Next.js con TypeScript y estructura base`

---

### Etapa 2 — Sistema de diseño brutalista

**Objetivo:** definir la identidad visual y los componentes base antes de armar secciones.

**Gate de entrada:** paleta aprobada por el usuario + skills de diseño disponibles (o decisión explícita de avanzar sin ellas).

- [x] Documento de producto (`PRODUCT.md`) y contrato de dirección visual (`DESIGN.md`).
- [x] Paleta definitiva con roles (`ink`, `paper`, `red`, `blue`, `muted`, `line-soft`).
- [x] Tema oscuro por defecto con contrastes AA y `color-scheme: dark`.
- [x] Tipografías definitivas (Bricolage Grotesque, Public Sans, JetBrains Mono) y escala fluida.
- [x] Tokens: espaciado, grilla, bordes, radios 0, duraciones y easings.
- [x] Reset y estilos globales con foco visible y `prefers-reduced-motion`.
- [x] Componentes base: `Button`, `LinkButton`, `Tag`, `SectionHeading`, `Container`, `Divider`, `Marquee`, `Field`, `GridOverlay` y `MotionDemo`.
- [x] Página interna `/design-system` con tokens, estados y reglas (noindex).
- [x] Primitiva de movimiento con Motion y fallback `prefers-reduced-motion`.
- [x] Revisión de contraste AA y foco visible.
- [x] Commit en `dev`.

**Criterio de aceptación:** la página `/design-system` se ve coherente en tema oscuro, no parece una plantilla y todos los componentes tienen estados hover/focus/disabled documentados.

**Commit:** `feat(design): crear sistema de diseño brutalista en tema oscuro`

---

### Etapa 3 — Shell global y navegación

**Objetivo:** armar el esqueleto de todas las páginas.

- [x] `layout.tsx` con metadata base, fuentes y fondo global.
- [x] `Nav` brutalista: logo/monograma, links, estado activo, versión mobile accesible.
- [x] `Footer` con links, año dinámico y crédito.
- [x] `SkipLink` y landmarks (`header`, `main`, `footer`, `nav`).
- [x] Página `not-found` con estética del sitio.
- [x] Comportamiento de scroll y anclas entre secciones.
- [x] Prueba responsive 320 / 768 / 1024 / 1440.
- [x] Commit en `dev`.

**Criterio de aceptación:** se puede navegar todo el sitio con teclado y el menú mobile funciona sin trampas de foco.

**Commit:** `feat(layout): navegación y shell global`

---

### Etapa 4 — Hero / portada

**Objetivo:** causar impacto en los primeros segundos y explicar quién sos.

- [x] Titular tipográfico de gran escala con nombre y apellido.
- [x] Rol y propuesta de valor en una o dos líneas.
- [x] Badge de disponibilidad/estado.
- [x] CTAs: "Ver proyectos" y "Contacto".
- [x] Marquee con stack o palabras clave.
- [x] Espacio del retrato ocupado por un panel de señal; la foto real se integra antes de la Etapa 10.
- [x] Panel de señal en canvas que reacciona al scroll y al puntero.
- [x] Indicador de scroll y animación de entrada escalonada.
- [x] Metadata y OG básicos.
- [x] Commit en `dev`.

**Criterio de aceptación:** el hero se ve contundente en mobile y desktop, sin texto que se corte ni animaciones molestas.

**Commit:** `feat(hero): construir portada tipográfica`

---

### Etapa 5 — Sobre mí + Stack

**Objetivo:** contar el perfil dev/docente/ciberseguridad y mostrar tecnologías.

- [ ] Bio breve con enfoque profesional y docente.
- [ ] Trayectoria o timeline (dev, docencia, diplomado).
- [ ] Foto o placeholder con tratamiento visual coherente.
- [ ] Stack agrupado: Frontend, Backend, Bases de datos, Docencia, Ciberseguridad, Herramientas.
- [ ] Chips/tags con hover y accesibilidad.
- [ ] Enlaces a GitHub/LinkedIn/CV desde esta sección.
- [ ] Commit en `dev`.

**Criterio de aceptación:** la sección no repite el hero y el stack se lee rápido sin parecer una nube de logos.

**Commit:** `feat(about): agregar biografía, trayectoria y stack`

---

### Etapa 6 — Proyectos

**Objetivo:** demostrar trabajo real (o placeholders creíbles) con detalle.

- [ ] Modelo de datos: título, slug, resumen, descripción, stack, rol, año, links, imagen, destacado.
- [ ] Grilla de proyectos con tarjetas brutalistas.
- [ ] Filtros por tecnología o categoría.
- [ ] Proyecto destacado con tratamiento visual diferenciado.
- [ ] Página de detalle `/proyectos/[slug]` con `generateStaticParams`.
- [ ] Imágenes placeholder generadas (SVG/duotono), sin stock externo.
- [ ] Estados vacío, hover y focus.
- [ ] Commit en `dev`.

**Criterio de aceptación:** se puede recorrer la grilla, filtrar y abrir un proyecto; las tarjetas mantienen la jerarquía visual.

**Commit:** `feat(projects): crear grilla y páginas de proyecto`

---

### Etapa 7 — Docencia

**Objetivo:** mostrar la faceta docente con seriedad y claridad.

- [ ] Materias: Programación, Desarrollo Web, Bases de Datos.
- [ ] Institución, niveles y modalidad (placeholder hasta tener datos reales).
- [ ] Enfoque pedagógico y metodología.
- [ ] Materiales o recursos destacados (opcional).
- [ ] Timeline o cards coherentes con el sistema de diseño.
- [ ] CTA a contacto para consultas docentes.
- [ ] Commit en `dev`.

**Criterio de aceptación:** la sección se diferencia de "Sobre mí" y explica qué enseñás y cómo.

**Commit:** `feat(teaching): documentar materias y enfoque docente`

---

### Etapa 8 — Ciberseguridad

**Objetivo:** dar peso al diplomado y al perfil de seguridad.

- [ ] Bloque de diplomado en ciberseguridad.
- [ ] Áreas de interés: pentesting, hardening, OWASP, redes, análisis de vulnerabilidades.
- [ ] Laboratorios/CTF o proyectos de seguridad (placeholder si no hay).
- [ ] Badges o certificaciones (placeholder).
- [ ] Nota de ética y responsabilidad.
- [ ] Tratamiento visual diferenciado (bloque de acento).
- [ ] Commit en `dev`.

**Criterio de aceptación:** la sección aporta valor real al perfil y no parece un listado de buzzwords.

**Commit:** `feat(security): agregar sección de ciberseguridad`

---

### Etapa 9 — Contacto, CV y formulario

**Objetivo:** convertir visitas en contacto y permitir descargar el CV.

**Gate de entrada:** PDF de CV real + access key de Web3Forms.

- [ ] Sección de contacto con email, GitHub, LinkedIn y ubicación.
- [ ] Botón de copiar email con feedback accesible.
- [ ] Formulario con Web3Forms (`NEXT_PUBLIC_WEB3FORMS_KEY`).
- [ ] Validación client-side, honeypot y estados idle/enviando/éxito/error.
- [ ] Mensajes de error accesibles y asociados a campos.
- [ ] Descarga de CV desde `public/cv/` con nombre, peso y fecha.
- [ ] Prueba real de envío y recepción.
- [ ] Commit en `dev`.

**Criterio de aceptación:** el formulario envía y muestra confirmación; el CV descarga correctamente; todo funciona con teclado.

**Commit:** `feat(contact): integrar formulario Web3Forms y descarga de CV`

---

### Etapa 10 — QA, SEO, accesibilidad y performance

**Objetivo:** dejar el sitio listo para producción.

- [ ] Metadata por página, canonical y Open Graph.
- [ ] Imagen OG generada y favicon set.
- [ ] `sitemap.ts` y `robots.ts`.
- [ ] JSON-LD `Person`.
- [ ] Lighthouse mobile: Performance ≥ 95, Accessibility 100, Best Practices 100, SEO 100.
- [ ] axe sin issues críticos.
- [ ] Revisión de contraste, foco, teclado y `prefers-reduced-motion`.
- [ ] QA responsive y cross-browser (Chrome, Firefox, Safari/Edge).
- [ ] Revisión de links rotos y 404.
- [ ] Checklist de reemplazo de placeholders.
- [ ] Commit en `dev`.

**Criterio de aceptación:** se cumplen los umbrales de Lighthouse y no quedan placeholders sin marcar.

**Commit:** `chore(qa): optimizar SEO, accesibilidad y rendimiento`

---

### Etapa 11 — Go-live en Vercel + redirect de Pages

**Objetivo:** publicar y dejar el dominio anterior redirigiendo.

- [ ] Crear proyecto en Vercel y conectar el repositorio.
- [ ] Configurar Production Branch = `main`, Preview = `dev`.
- [ ] Cargar `NEXT_PUBLIC_WEB3FORMS_KEY` en Production y Preview.
- [ ] Verificar deploy de producción y preview.
- [ ] Reemplazar `index.html` raíz por redirect a la URL de Vercel + `.nojekyll`.
- [ ] Confirmar que `dev-pablosc.github.io` redirige correctamente.
- [ ] Actualizar `README.md` con el runbook de deploy.
- [ ] Probar formulario, CV y OG en producción.
- [ ] Commit en `dev`.

**Criterio de aceptación:** la URL de Vercel funciona, Pages redirige y el formulario envía en producción.

**Commit:** `chore(deploy): publicar en Vercel y configurar redirect de Pages`

---

## 8. Inputs pendientes del usuario

| Input | Se necesita en | Impacto si falta | Fallback |
|---|---|---|---|
| Foto de perfil | Etapa 5 | Hero y "Sobre mí" con placeholder | Monograma/ASCII duotono |
| Proyectos reales y capturas | Etapa 6 | Tarjetas de ejemplo | Placeholders generados |
| Institución y materias exactas | Etapa 7 | Texto genérico | Placeholder realista |
| Certificaciones de seguridad | Etapa 8 | Badges de ejemplo | Placeholder marcado |
| CV en PDF | Etapa 9 | No hay descarga real | PDF de ejemplo |
| Access key de Web3Forms | Etapa 9 | Formulario en modo demo | Maqueta + aviso |
| Email, LinkedIn, ubicación | Etapa 9 | Datos de contacto falsos | Placeholder marcado |
| Cuenta de Vercel | Etapa 11 | No se puede publicar | Deploy local |
| Acceso a settings de Pages | Etapa 11 | Redirect no verificable | Documentar pasos |

---

## 9. Definición de terminado (global)

Una etapa se considera terminada cuando:

- [ ] Cumple todos los ítems de su checklist.
- [ ] Pasa los controles de calidad de la sección 6.4.
- [ ] Se entregó el resumen de la etapa al usuario.
- [ ] Se creó automáticamente el commit correspondiente en `dev`.
- [ ] No quedaron archivos temporales ni `console.log` de debug.

El proyecto se considera terminado cuando:

- [ ] Todas las secciones tienen contenido real o placeholders marcados.
- [ ] El sitio está publicado en Vercel y `dev-pablosc.github.io` redirige.
- [ ] El formulario y el CV funcionan en producción.
- [ ] Lighthouse mobile cumple los umbrales de la Etapa 10.
- [ ] El `README.md` permite retomar el proyecto sin contexto previo.

---

## 10. Bitácora de aprobaciones

| Etapa | Fecha | Estado | Commit | Notas |
|---|---|---|---|---|
| 0 — Plan | 2026-11-30 | Aprobado | `docs: agregar plan de trabajo por etapas` | Plan aprobado por el usuario |
| 1 — Fundaciones | 2026-12-01 | Aprobado | `chore: inicializar Next.js con TypeScript y estructura base` | Push manual pendiente |
| 2 — Diseño | 2026-12-01 | Aprobado | `feat(design): crear sistema de diseño brutalista en tema oscuro` | Tema oscuro por defecto; push manual pendiente |
| 3 — Layout | 2026-12-01 | Listo | `feat(layout): navegación y shell global` | Commit automático; push manual pendiente |
| 4 — Hero | 2026-12-01 | Listo | `feat(hero): construir portada tipográfica` | Panel de señal, scroll del hero e hidratación corregida; push manual pendiente |
| 5 — Sobre mí + Stack | — | Pendiente | — | — |
| 6 — Proyectos | — | Pendiente | — | — |
| 7 — Docencia | — | Pendiente | — | — |
| 8 — Ciberseguridad | — | Pendiente | — | — |
| 9 — Contacto + CV | — | Pendiente | — | Requiere CV + key |
| 10 — QA | — | Pendiente | — | — |
| 11 — Go-live | — | Pendiente | — | Requiere Vercel |

---

## 11. Comandos útiles

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint
npm run build
npm run start        # requiere build previo
npx tsc --noEmit
```

---

## 12. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| Next.js no encaja con Pages "desde main" | Vercel como hosting principal + redirect estático en Pages. |
| El estilo brutalista sacrifica legibilidad | Escala tipográfica, contraste AA y pruebas en 320 px. |
| Scope creep por ideas nuevas | Backlog separado y aprobación obligatoria por etapa. |
| Placeholders olvidados en producción | Checklist de reemplazo en Etapa 10 + `TODO:` en `content/`. |
| Exposición de la access key de Web3Forms | Variable de entorno + restricción por dominio en el panel. |
| `index.html` raíz interfiere con el scaffold | Scaffold en carpeta temporal y preservar el archivo para Pages. |
| Cambios sin revisión visual | Aprobación por etapa con preview local y screenshots. |

---

## 13. Próximo paso

1. El agente commitea cada etapa terminada en `dev`, automáticamente y con mensaje breve.
2. Hacer el push manualmente cuando corresponda.
3. Revisar la Etapa 4 y, con visto bueno, continuar con la Etapa 5 — Sobre mí + Stack.
