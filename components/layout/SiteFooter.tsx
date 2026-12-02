import Link from "next/link";

import { Container } from "@/components/ui";
import { site } from "@/content/site";

import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div className={styles.brand}>
            <p className={styles.name}>{site.name}</p>
            <p className={styles.role}>{site.role}</p>
            <p className={styles.availability}>
              <span className={styles.mark} aria-hidden="true" />
              {site.availability}
            </p>
          </div>

          <nav aria-label="Secciones del sitio">
            <p className={styles.heading}>Secciones</p>
            <ul className={styles.list}>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href.startsWith("#") ? `/${item.href}` : item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={styles.heading}>Enlaces</p>
            <ul className={styles.list}>
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href}>
                    <span>{social.label}</span>
                    <span className={styles.handle}>{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {site.name}
          </p>
          <p>Next.js · TypeScript · CSS Modules</p>
        </div>
      </Container>
    </footer>
  );
}
