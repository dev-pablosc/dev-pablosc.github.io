import type { SecurityInfo } from "./types";

// TODO: completar institución, año y certificaciones reales antes de la Etapa 10.
export const security: SecurityInfo = {
  credential: "Diplomado en Ciberseguridad",
  institution: "Institución por definir",
  year: "20XX",
  summary:
    "Formación orientada a entender cómo se atacan los sistemas para construir software y entornos más seguros.",
  areas: [
    {
      id: "pentesting-web",
      title: "Pentesting web",
      description:
        "Reconocimiento, análisis de superficie de ataque y validación de vulnerabilidades comunes.",
      tools: ["Burp Suite", "OWASP ZAP", "Nmap"],
    },
    {
      id: "hardening",
      title: "Hardening de sistemas",
      description:
        "Configuración segura de servidores, permisos, servicios y prácticas de mínimo privilegio.",
      tools: ["Linux", "SSH", "Firewalls"],
    },
    {
      id: "redes",
      title: "Redes y tráfico",
      description:
        "Lectura de tráfico, protocolos y detección de comportamientos anómalos en la red.",
      tools: ["Wireshark", "TCP/IP", "DNS"],
    },
    {
      id: "desarrollo-seguro",
      title: "Desarrollo seguro",
      description:
        "Aplicación de controles desde el diseño: validación, autenticación, manejo de secretos y dependencias.",
      tools: ["OWASP Top 10", "SAST", "Revisión de código"],
    },
  ],
  ethics:
    "Todo el contenido de seguridad es educativo y se practica en entornos controlados o con autorización explícita.",
};
