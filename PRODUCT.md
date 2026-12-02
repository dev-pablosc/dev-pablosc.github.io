# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router) + TypeScript + CSS Modules + Motion. Deploy principal en Vercel; GitHub Pages redirige a Vercel.

## Users

- Reclutadores técnicos y líderes de equipo que evalúan el perfil en pocos minutos.
- Potenciales clientes que buscan desarrollo web, docencia o una revisión básica de seguridad.
- Estudiantes y colegas docentes que buscan referencia de materias, enfoque y materiales.

## Product Purpose

Presentar el perfil profesional de Pablo Sánchez Calvimontes como desarrollador web, docente de programación, desarrollo web y bases de datos, y diplomado en ciberseguridad.

El sitio debe lograr tres cosas: que el perfil se entienda en la primera pantalla, que los proyectos y la docencia den evidencia concreta, y que exista un camino claro para contactar o descargar el CV.

## Positioning

Un perfil poco común que combina construcción de producto, enseñanza y seguridad. No es solo un portafolio de proyectos: es la muestra de alguien que puede construir, explicar y auditar.

## Operating Context

- Se consulta desde desktop y mobile, muchas veces en una primera pasada rápida.
- El contenido está en español y se edita a mano en `content/*.ts`.
- El formulario de contacto se resuelve con Web3Forms, sin backend propio.
- El CV se descarga como PDF estático.
- El deploy productivo vive en Vercel; la URL histórica de GitHub Pages redirige.

## Capabilities and Constraints

- Secciones: Hero, Sobre mí, Stack, Proyectos, Docencia, Ciberseguridad, Contacto + CV.
- Proyectos con página de detalle y filtros.
- Formulario de contacto con validación y estados de envío.
- Sin blog, i18n, CMS, analytics ni autenticación.
- Contenido placeholder centralizado y marcado con `TODO:`.
- Pendientes de contenido real: foto, CV, proyectos, LinkedIn, institución docente, certificaciones y datos de contacto.
- Requisito de accesibilidad: WCAG AA, navegación por teclado, foco visible y `prefers-reduced-motion`.

## Brand Commitments

- Nombre: Pablo Sánchez Calvimontes.
- Dirección visual aprobada: brutalista / tipográfica.
- Paleta aprobada: tema oscuro por defecto; papel `#121110`, tinta `#F1EADF`, rojo `#FF5A5F`, azul técnico `#7AA2FF`.
- Tono de escritura: directo, técnico, sin hype ni grandilocuencia.
- El sitio no debe parecer una plantilla ni un tema de portafolio genérico.

## Evidence on Hand

- Repositorio y plan de trabajo por etapas.
- Contenido placeholder tipado en `content/`.
- Perfil de GitHub real: `dev-pablosc`.
- Ausencias que no deben inventarse: proyectos reales, capturas, CV, foto, certificaciones, métricas y testimonios.

## Product Principles

1. La evidencia gana: proyectos, materias y formación antes que adjetivos.
2. Enseñar también es construir: la docencia se muestra como práctica, no como relleno.
3. La seguridad es criterio de diseño, no un badge decorativo.
4. Cada pantalla debe poder explicarse en una frase.
5. El contenido real manda; el placeholder es una deuda visible, nunca una invención.

## Accessibility & Inclusion

- Contraste AA en texto y controles.
- Navegación completa por teclado y foco visible.
- Movimiento reducido cuando el sistema lo pide.
- Responsive de 320 px a 1440 px sin scroll horizontal.
