import Link from "next/link";

import { projects } from "@/content/projects";
import { security } from "@/content/security";
import { site } from "@/content/site";
import { stack } from "@/content/stack";
import { teaching } from "@/content/teaching";

import styles from "./page.module.css";

// La portada definitiva se construye en la Etapa 4; estos bloques existen
// para probar anclas, scroll y el estado activo de la navegación (Etapa 3).
const stubStage: Record<string, string> = {
  "#sobre-mi": "Etapa 5",
  "#proyectos": "Etapa 6",
  "#docencia": "Etapa 7",
  "#ciberseguridad": "Etapa 8",
  "#stack": "Etapa 5",
  "#contacto": "Etapa 9",
};

export default function Home() {
  const stubs = site.nav.filter((item) => item.href !== "#inicio");

  return (
    <div className={styles.main}>
      <section className={styles.intro} id="inicio">
        <p className={styles.stage}>Etapa 3 — Shell global y navegación</p>

        <h1 className={styles.title}>{site.name}</h1>
        <p className={styles.tagline}>{site.tagline}</p>

        <p className={styles.note}>
          Shell listo: navegación sticky, skip link, pie con año dinámico y página 404. La portada
          definitiva se construye en la Etapa 4.
        </p>

        <dl className={styles.metrics}>
          <div>
            <dt>Proyectos de ejemplo</dt>
            <dd>{projects.length}</dd>
          </div>
          <div>
            <dt>Categorías de stack</dt>
            <dd>{stack.length}</dd>
          </div>
          <div>
            <dt>Materias</dt>
            <dd>{teaching.subjects.length}</dd>
          </div>
          <div>
            <dt>Áreas de seguridad</dt>
            <dd>{security.areas.length}</dd>
          </div>
        </dl>
      </section>

      {stubs.map((item) => (
        <section className={styles.stub} id={item.href.slice(1)} key={item.href}>
          <h2 className={styles.stubTitle}>{item.label}</h2>
          <p className={styles.stubNote}>Se construye en la {stubStage[item.href]}</p>
        </section>
      ))}

      <p className={styles.footer}>
        Contenido editable en <code>content/</code>. Plan de trabajo en <code>PLAN.md</code>.
      </p>

      <Link className={styles.systemLink} href="/design-system">
        Ver sistema de diseño →
      </Link>
    </div>
  );
}
