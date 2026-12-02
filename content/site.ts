import type { NavItem, SiteConfig, SocialLink } from "./types";

const nav: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Docencia", href: "#docencia" },
  { label: "Ciberseguridad", href: "#ciberseguridad" },
  { label: "Stack", href: "#stack" },
  { label: "Contacto", href: "#contacto" },
];

const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/dev-pablosc",
    handle: "@dev-pablosc",
  },
  {
    // TODO: reemplazar por el perfil real de LinkedIn.
    label: "LinkedIn",
    href: "#",
    handle: "Perfil por definir",
  },
  {
    // TODO: reemplazar por el email real de contacto.
    label: "Email",
    href: "mailto:contacto@example.com",
    handle: "contacto@example.com",
  },
];

export const site: SiteConfig = {
  name: "Pablo Sánchez Calvimontes",
  shortName: "Pablo Sánchez",
  role: "Desarrollador web & docente",
  tagline: "Construyo productos web y enseño a programar.",
  description:
    "Portafolio de Pablo Sánchez Calvimontes: desarrollo web, docencia en programación, desarrollo web y bases de datos, y diplomado en ciberseguridad.",
  keywords: [
    "Desarrollo web",
    "Docencia",
    "Bases de datos",
    "Ciberseguridad",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "OWASP",
  ],
  // TODO: confirmar ubicación real.
  location: "Ubicación por definir",
  // TODO: reemplazar por el email real de contacto.
  email: "contacto@example.com",
  // TODO: ajustar el estado de disponibilidad.
  availability: "Disponible para proyectos y colaboraciones",
  // TODO: confirmar la URL final de producción en Vercel.
  url: "https://dev-pablosc.vercel.app",
  github: "https://github.com/dev-pablosc",
  // TODO: reemplazar por el perfil real de LinkedIn.
  linkedin: "#",
  // TODO: agregar el PDF real en public/cv/ antes de la Etapa 9.
  cvPath: "/cv/cv-pablo-sanchez-calvimontes.pdf",
  nav,
  socials,
};
