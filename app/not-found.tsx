import Link from "next/link";
import type { Metadata } from "next";

import { Container } from "@/components/ui";

import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Página no encontrada",
  description: "La página que buscas no existe o cambió de dirección.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <Container className={styles.wrap}>
      <h1 className={styles.title}>
        <span className={styles.code}>404</span>
        Esta página no existe
      </h1>

      <p className={styles.note}>
        Puede que el enlace esté roto o que la dirección tenga un error. El sitio se está
        reconstruyendo sección por sección.
      </p>

      <div className={styles.actions}>
        <Link className={styles.home} href="/">
          Volver al inicio
        </Link>
        <Link className={styles.system} href="/design-system">
          Ver sistema de diseño →
        </Link>
      </div>
    </Container>
  );
}
