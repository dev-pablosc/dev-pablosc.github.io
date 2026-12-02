import type { Metadata } from "next";
import Link from "next/link";

import { Hero } from "@/components/sections";
import { site } from "@/content/site";

import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Secciones provisionales para probar anclas y estado activo de la navegación.
// Se reemplazan por las secciones definitivas entre las Etapas 5 y 9.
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
    <>
      <Hero />

      <div className={styles.stubs}>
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
    </>
  );
}
