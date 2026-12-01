import type { Project } from "./types";

// TODO: reemplazar por proyectos reales, capturas y links antes de la Etapa 10.
export const projects: Project[] = [
  {
    slug: "panel-gestion-academica",
    title: "Panel de gestión académica",
    summary:
      "Aplicación web para administrar cursos, estudiantes, calificaciones y reportes de seguimiento.",
    description:
      "Proyecto de ejemplo para mostrar una aplicación full stack con autenticación por roles, modelado de datos académicos y reportes exportables. Reemplazar por un proyecto real.",
    year: 2026,
    role: "Desarrollo full stack",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    status: "en-desarrollo",
    featured: true,
    repositoryUrl: "https://github.com/dev-pablosc",
    image: "/images/projects/placeholder-1.svg",
  },
  {
    slug: "api-de-reservas",
    title: "API de reservas",
    summary:
      "API REST para gestionar disponibilidad, reservas y usuarios con autenticación y permisos.",
    description:
      "Proyecto de ejemplo centrado en diseño de endpoints, validación de datos, manejo de errores y documentación. Reemplazar por un proyecto real.",
    year: 2025,
    role: "Backend",
    stack: ["Node.js", "Express", "PostgreSQL", "JWT"],
    status: "en-produccion",
    featured: false,
    repositoryUrl: "https://github.com/dev-pablosc",
    image: "/images/projects/placeholder-2.svg",
  },
  {
    slug: "laboratorio-seguridad-web",
    title: "Laboratorio de seguridad web",
    summary:
      "Entorno controlado para practicar vulnerabilidades comunes y documentar mitigaciones.",
    description:
      "Proyecto de ejemplo con escenarios de OWASP Top 10, análisis de tráfico y reportes de hallazgos. Reemplazar por un proyecto real.",
    year: 2026,
    role: "Seguridad y documentación",
    stack: ["Python", "Docker", "OWASP ZAP", "Linux"],
    status: "prototipo",
    featured: false,
    repositoryUrl: "https://github.com/dev-pablosc",
    image: "/images/projects/placeholder-3.svg",
  },
];
