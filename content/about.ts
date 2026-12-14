import type { AboutInfo } from "./types";

// TODO: revisar la redacción y completar años reales antes de la Etapa 10.
export const about: AboutInfo = {
  lead: "Construyo interfaces y aplicaciones web, y enseño a programar con el mismo criterio: entender el problema antes de escribir la primera línea.",
  bio: [
    "Trabajo en el cruce entre producto, código y aula. Me interesa que una interfaz se entienda rápido, que el código se pueda mantener y que cada decisión técnica tenga una razón que se pueda explicar.",
    "Doy clases de programación, desarrollo web y bases de datos. Complemento la práctica con un diplomado en ciberseguridad: entender cómo se rompe un sistema también ayuda a construir uno mejor.",
  ],
  timeline: [
    {
      period: "Desarrollo",
      title: "Productos web de punta a punta",
      description:
        "Interfaces accesibles, APIs y modelado de datos con Next.js, React, TypeScript y PostgreSQL.",
    },
    {
      period: "Docencia",
      title: "Programación, web y bases de datos",
      description:
        "Clases prácticas con proyectos pequeños, iteración constante y explicación del porqué de cada decisión.",
    },
    {
      period: "Formación",
      title: "Diplomado en ciberseguridad",
      description:
        "Pentesting web, hardening, redes y desarrollo seguro aplicados en entornos controlados.",
    },
  ],
};
