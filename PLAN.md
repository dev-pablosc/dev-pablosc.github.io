# PLAN.md — Portafolio personal de Pablo Sánchez Calvimontes

> **Estado:** aprobado — Etapa 0 completada
> **Repositorio:** `dev-pablosc/dev-pablosc.github.io`
> **Rama de trabajo:** `dev` (nunca se commitea directo en `main`)
> **Hosting:** Vercel (principal) + redirect en GitHub Pages
> **Idioma del sitio:** español
> **Fecha:** 2026-11-30

---

## 1. Resumen

Sitio personal y portafolio profesional para presentar el perfil de **Pablo Sánchez Calvimontes** como desarrollador web, docente de programación / desarrollo web / bases de datos, y diplomado en ciberseguridad.

La prioridad declarada es la **calidad estética**: el sitio debe verse intencional, con personalidad y a la altura de un portafolio profesional, no como una plantilla genérica. La dirección elegida es **brutalista / tipográfica**: tipografía de gran escala, grilla visible, bordes duros, alto contraste, composición asimétrica y movimiento medido.

El trabajo se organiza en **etapas con aprobación obligatoria**. Ninguna etapa avanza sin un "aprobado" explícito. Al cerrar cada etapa se entrega un **mensaje de commit sugerido**; el usuario ejecuta `git add`, `git commit` y `git push` manualmente.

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
- **Textura sutil.** Ruido, halftone o tramas CSS; nada de imágenes de stock genéricas.
- **Movimiento medido.** Reveals, marquesinas y hovers; sin parallax gratuito ni animaciones que distraigan.
- **Mobile first real.** Probado de 320 px a 1440 px; sin scroll horizontal.
- **Accesibilidad desde el inicio.** Foco visible, navegación por teclado, `prefers-reduced-motion`, HTML semántico.
- **Cero placeholders olvidados.** Todo dato de ejemplo vive en `content/` y está marcado para reemplazo.

### Paleta (pendiente de definir)

El usuario enviará la combinación de colores antes de la Etapa 2. Mientras tanto, tokens **provisionales solo para maquetar**:

| Token | Valor provisional |
|---|---|
| `--ink` | `#0B0B0B` |
| `--paper` | `#F2EFE6` |
| `--accent` | `#C6FF00` |
| `--alert` | `#FF3B30` |
| `--muted` | `#6B6B6B` |

> Estos valores no son definitivos y no deben quedar hardcodeados en componentes.

---

## 6. Reglas de trabajo

### 6.1 Rama, commits y push

- Todo el trabajo se hace en **`dev`**.
- **Nunca** se modifica `main` ni se hace merge automático.
- **El agente no ejecuta `git add`, `git commit` ni `git push`.** Al cerrar cada etapa entrega el mensaje de commit y el usuario lo registra manualmente.
- El agente tampoco crea ramas, tags ni reescribe historial.
- No se usan `--force` ni rebases destructivos sin pedido explícito.

### 6.2 Aprobación por etapa

Al terminar una etapa se entrega:

1. Resumen de lo hecho.
2. Checklist de la etapa con ítems tildados.
3. Cómo probarlo (`npm run dev`, rutas, viewports).
4. Riesgos, deudas o decisiones pendientes.
5. Mensaje de commit sugerido (título, cuerpo y archivos que debería incluir).

El trabajo **se detiene** hasta recibir una de estas respuestas:

- `aprobado` → se entrega el mensaje de commit definitivo y se pasa a la etapa siguiente. El usuario lo registra cuando quiera.
- `cambios: ...` → se itera dentro de la misma etapa, sin mensaje de commit ni avance.

Sin respuesta no se avanza. La aprobación es explícita, no implícita.

### 6.3 Commits (manuales)

- **Un commit por etapa aprobada**, en `dev`, ejecutado por el usuario.
- Formato: **Conventional Commits en español**.
- El cuerpo del commit resume el checklist de la etapa.
- El agente **solo propone el mensaje**; no ejecuta `git add` ni `git commit`.
- Al final de cada etapa se entrega el mensaje listo para copiar, con título y cuerpo.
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

**Mensaje de commit sugerido:** `docs: agregar plan de trabajo por etapas`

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
- [ ] Mensaje de commit sugerido entregado.

**Criterio de aceptación:** el proyecto levanta en local, compila sin errores y el contenido editable está centralizado.

**Mensaje de commit sugerido:** `chore: inicializar Next.js con TypeScript y estructura base`

---

### Etapa 2 — Sistema de diseño brutalista

**Objetivo:** definir la identidad visual y los componentes base antes de armar secciones.

**Gate de entrada:** paleta aprobada por el usuario + skills de diseño disponibles (o decisión explícita de avanzar sin ellas).

- [ ] Moodboard corto: 3–5 referencias y 2 anti-referencias.
- [ ] Paleta definitiva con roles (`ink`, `paper`, `accent`, `alert`, `muted`, `line`).
- [ ] Tipografías definitivas (display, body, mono) y escala tipográfica fluida.
- [ ] Tokens: espaciado, grilla, bordes, sombras duras, radios, duraciones y easings.
- [ ] Reset y estilos globales + textura/fondo.
- [ ] Componentes base: `Button`, `LinkButton`, `Tag`, `SectionHeading`, `Container`, `Divider`, `Marquee`, `Field`.
- [ ] Página interna `/design-system` con todos los tokens y estados (noindex).
- [ ] Primitivas de animación con Motion y fallback `prefers-reduced-motion`.
- [ ] Revisión de contraste AA y foco visible.
- [ ] Mensaje de commit sugerido entregado.

**Criterio de aceptación:** la página `/design-system` se ve coherente, no parece una plantilla y todos los componentes tienen estados hover/focus/disabled documentados.

**Mensaje de commit sugerido:** `feat(design): crear sistema de diseño brutalista`

---

### Etapa 3 — Shell global y navegación

**Objetivo:** armar el esqueleto de todas las páginas.

- [ ] `layout.tsx` con metadata base, fuentes y fondo global.
- [ ] `Nav` brutalista: logo/monograma, links, estado activo, versión mobile accesible.
- [ ] `Footer` con links, año dinámico y crédito.
- [ ] `SkipLink` y landmarks (`header`, `main`, `footer`, `nav`).
- [ ] Página `not-found` con estética del sitio.
- [ ] Comportamiento de scroll y anclas entre secciones.
- [ ] Prueba responsive 320 / 768 / 1024 / 1440.
- [ ] Mensaje de commit sugerido entregado.

**Criterio de aceptación:** se puede navegar todo el sitio con teclado y el menú mobile funciona sin trampas de foco.

**Mensaje de commit sugerido:** `feat(layout): implementar navegación y shell global`

---

### Etapa 4 — Hero / portada

**Objetivo:** causar impacto en los primeros segundos y explicar quién sos.

- [ ] Titular tipográfico de gran escala con nombre y apellido.
- [ ] Rol y propuesta de valor en una o dos líneas.
- [ ] Badge de disponibilidad/estado.
- [ ] CTAs: "Ver proyectos" y "Contacto".
- [ ] Marquee con stack o palabras clave.
- [ ] Retrato placeholder (monograma/ASCII/duotono) preparado para foto real.
- [ ] Indicador de scroll y animación de entrada escalonada.
- [ ] Metadata y OG básicos.
- [ ] Mensaje de commit sugerido entregado.

**Criterio de aceptación:** el hero se ve contundente en mobile y desktop, sin texto que se corte ni animaciones molestas.

**Mensaje de commit sugerido:** `feat(hero): construir portada tipográfica`

---

### Etapa 5 — Sobre mí + Stack

**Objetivo:** contar el perfil dev/docente/ciberseguridad y mostrar tecnologías.

- [ ] Bio breve con enfoque profesional y docente.
- [ ] Trayectoria o timeline (dev, docencia, diplomado).
- [ ] Foto o placeholder con tratamiento visual coherente.
- [ ] Stack agrupado: Frontend, Backend, Bases de datos, Docencia, Ciberseguridad, Herramientas.
- [ ] Chips/tags con hover y accesibilidad.
- [ ] Enlaces a GitHub/LinkedIn/CV desde esta sección.
- [ ] Mensaje de commit sugerido entregado.

**Criterio de aceptación:** la sección no repite el hero y el stack se lee rápido sin parecer una nube de logos.

**Mensaje de commit sugerido:** `feat(about): agregar biografía, trayectoria y stack`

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
- [ ] Mensaje de commit sugerido entregado.

**Criterio de aceptación:** se puede recorrer la grilla, filtrar y abrir un proyecto; las tarjetas mantienen la jerarquía visual.

**Mensaje de commit sugerido:** `feat(projects): crear grilla y páginas de proyecto`

---

### Etapa 7 — Docencia

**Objetivo:** mostrar la faceta docente con seriedad y claridad.

- [ ] Materias: Programación, Desarrollo Web, Bases de Datos.
- [ ] Institución, niveles y modalidad (placeholder hasta tener datos reales).
- [ ] Enfoque pedagógico y metodología.
- [ ] Materiales o recursos destacados (opcional).
- [ ] Timeline o cards coherentes con el sistema de diseño.
- [ ] CTA a contacto para consultas docentes.
- [ ] Mensaje de commit sugerido entregado.

**Criterio de aceptación:** la sección se diferencia de "Sobre mí" y explica qué enseñás y cómo.

**Mensaje de commit sugerido:** `feat(teaching): documentar materias y enfoque docente`

---

### Etapa 8 — Ciberseguridad

**Objetivo:** dar peso al diplomado y al perfil de seguridad.

- [ ] Bloque de diplomado en ciberseguridad.
- [ ] Áreas de interés: pentesting, hardening, OWASP, redes, análisis de vulnerabilidades.
- [ ] Laboratorios/CTF o proyectos de seguridad (placeholder si no hay).
- [ ] Badges o certificaciones (placeholder).
- [ ] Nota de ética y responsabilidad.
- [ ] Tratamiento visual diferenciado (bloque de acento).
- [ ] Mensaje de commit sugerido entregado.

**Criterio de aceptación:** la sección aporta valor real al perfil y no parece un listado de buzzwords.

**Mensaje de commit sugerido:** `feat(security): agregar sección de ciberseguridad`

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
- [ ] Mensaje de commit sugerido entregado.

**Criterio de aceptación:** el formulario envía y muestra confirmación; el CV descarga correctamente; todo funciona con teclado.

**Mensaje de commit sugerido:** `feat(contact): integrar formulario Web3Forms y descarga de CV`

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
- [ ] Mensaje de commit sugerido entregado.

**Criterio de aceptación:** se cumplen los umbrales de Lighthouse y no quedan placeholders sin marcar.

**Mensaje de commit sugerido:** `chore(qa): optimizar SEO, accesibilidad y rendimiento`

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
- [ ] Mensaje de commit sugerido entregado.

**Criterio de aceptación:** la URL de Vercel funciona, Pages redirige y el formulario envía en producción.

**Mensaje de commit sugerido:** `chore(deploy): publicar en Vercel y configurar redirect de Pages`

---

## 8. Inputs pendientes del usuario

| Input | Se necesita en | Impacto si falta | Fallback |
|---|---|---|---|
| Paleta de colores | Etapa 2 | Bloquea tokens definitivos | Paleta provisional de la sección 5 |
| Skills de diseño | Etapa 2 | Menor acabado visual | Criterio propio + revisión en Etapa 10 |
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
- [ ] El usuario dio aprobación explícita.
- [ ] Se entregó el mensaje de commit correspondiente; el commit lo registra el usuario.
- [ ] No quedaron archivos temporales ni `console.log` de debug.

El proyecto se considera terminado cuando:

- [ ] Todas las secciones tienen contenido real o placeholders marcados.
- [ ] El sitio está publicado en Vercel y `dev-pablosc.github.io` redirige.
- [ ] El formulario y el CV funcionan en producción.
- [ ] Lighthouse mobile cumple los umbrales de la Etapa 10.
- [ ] El `README.md` permite retomar el proyecto sin contexto previo.

---

## 10. Bitácora de aprobaciones

| Etapa | Fecha | Estado | Mensaje de commit | Notas |
|---|---|---|---|---|
| 0 — Plan | 2026-11-30 | Aprobado | `docs: agregar plan de trabajo por etapas` | Registrado antes del cambio a commits manuales |
| 1 — Fundaciones | — | Pendiente | — | — |
| 2 — Diseño | — | Pendiente | — | Requiere paleta + skills |
| 3 — Layout | — | Pendiente | — | — |
| 4 — Hero | — | Pendiente | — | — |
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

1. Aprobar cada etapa para recibir su mensaje de commit.
2. Registrar el commit manualmente en `dev` con `git add` + `git commit`.
3. Enviar la paleta de colores y las skills de diseño antes de la Etapa 2.
