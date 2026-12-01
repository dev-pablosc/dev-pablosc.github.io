import type { StackCategory } from "./types";

// TODO: revisar y ajustar las tecnologías reales antes de la Etapa 10.
export const stack: StackCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces accesibles, rápidas y con identidad visual propia.",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Astro"],
  },
  {
    id: "backend",
    title: "Backend",
    description: "APIs, lógica de negocio y servicios pensados para mantenerse.",
    items: ["Node.js", "Express", "APIs REST", "Python", "Autenticación"],
  },
  {
    id: "databases",
    title: "Bases de datos",
    description: "Modelado, consultas y persistencia con criterio.",
    items: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "SQL", "Normalización"],
  },
  {
    id: "teaching",
    title: "Docencia",
    description: "Materias y herramientas que uso para enseñar a programar.",
    items: [
      "Programación",
      "Desarrollo web",
      "Bases de datos",
      "Git y GitHub",
      "Aprendizaje basado en proyectos",
    ],
  },
  {
    id: "security",
    title: "Ciberseguridad",
    description: "Fundamentos y prácticas para construir software más seguro.",
    items: ["OWASP Top 10", "Kali Linux", "Wireshark", "Burp Suite", "Hardening"],
  },
  {
    id: "tools",
    title: "Herramientas",
    description: "El día a día del desarrollo, el aula y el laboratorio.",
    items: ["Git", "GitHub", "Docker", "Linux", "VS Code", "Figma", "Vercel"],
  },
];
