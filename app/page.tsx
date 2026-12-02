import Link from "next/link";

import { projects } from "@/content/projects";
import { security } from "@/content/security";
import { site } from "@/content/site";
import { stack } from "@/content/stack";
import { teaching } from "@/content/teaching";

import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <p className={styles.stage}>Etapa 1 — Fundaciones técnicas</p>

      <h1 className={styles.title}>{site.name}</h1>
      <p className={styles.tagline}>{site.tagline}</p>

      <p className={styles.note}>
        Base lista: Next.js, TypeScript, ESLint, Prettier, CSS Modules y contenido centralizado. La
        portada definitiva se construye en la Etapa 4.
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

      <nav aria-label="Secciones previstas">
        <h2 className={styles.heading}>Secciones previstas</h2>
        <ul className={styles.list}>
          {site.nav.map((item) => (
            <li key={item.href}>{item.label}</li>
          ))}
        </ul>
      </nav>

      <p className={styles.footer}>
        Contenido editable en <code>content/</code>. Plan de trabajo en <code>PLAN.md</code>.
      </p>

      <Link className={styles.systemLink} href="/design-system">
        Ver sistema de diseño →
      </Link>
    </main>
  );
}
