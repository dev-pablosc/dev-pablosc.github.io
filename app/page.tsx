import type { Metadata } from "next";
import Link from "next/link";

import { About, Hero, Stack } from "@/components/sections";
import { site } from "@/content/site";

import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Secciones provisionales hasta las Etapas 6–9.
const stubStage: Record<string, string> = {
  "#proyectos": "Etapa 6",
  "#docencia": "Etapa 7",
  "#ciberseguridad": "Etapa 8",
  "#contacto": "Etapa 9",
};

const stubs = site.nav.filter((item) => item.href in stubStage);
const stubsBeforeStack = stubs.filter((item) => item.href !== "#contacto");
const stubsAfterStack = stubs.filter((item) => item.href === "#contacto");

function Stub({ label, href, stage }: { label: string; href: string; stage: string }) {
  return (
    <section className={styles.stub} id={href.slice(1)}>
      <h2 className={styles.stubTitle}>{label}</h2>
      <p className={styles.stubNote}>Se construye en la {stage}</p>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />

      <div className={styles.stubs}>
        {stubsBeforeStack.map((item) => (
          <Stub key={item.href} href={item.href} label={item.label} stage={stubStage[item.href]} />
        ))}
      </div>

      <Stack />

      <div className={`${styles.stubs} ${styles.stubsTail}`}>
        {stubsAfterStack.map((item) => (
          <Stub key={item.href} href={item.href} label={item.label} stage={stubStage[item.href]} />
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
