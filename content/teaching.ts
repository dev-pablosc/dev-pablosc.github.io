import type { TeachingInfo } from "./types";

// TODO: completar institución, años y materias reales antes de la Etapa 10.
export const teaching: TeachingInfo = {
  institution: "Institución por definir",
  role: "Docente de programación, desarrollo web y bases de datos",
  since: "20XX",
  approach:
    "Enseño con un enfoque práctico: proyectos pequeños, iteración constante y explicación del porqué de cada decisión técnica.",
  subjects: [
    {
      id: "programacion",
      name: "Programación",
      level: "Inicial / intermedio",
      description:
        "Fundamentos de lógica, estructuras de control, funciones y resolución de problemas con código.",
      topics: ["Lógica", "Algoritmos", "Estructuras de control", "Funciones", "Buenas prácticas"],
    },
    {
      id: "desarrollo-web",
      name: "Desarrollo web",
      level: "Intermedio",
      description:
        "Construcción de interfaces y aplicaciones web, desde HTML y CSS hasta componentes y consumo de APIs.",
      topics: ["HTML semántico", "CSS", "JavaScript", "React", "APIs REST", "Accesibilidad"],
    },
    {
      id: "bases-de-datos",
      name: "Bases de datos",
      level: "Inicial / intermedio",
      description:
        "Modelado relacional, consultas SQL, normalización y criterios para elegir la persistencia adecuada.",
      topics: ["Modelo relacional", "SQL", "Normalización", "Transacciones", "Índices"],
    },
  ],
};
