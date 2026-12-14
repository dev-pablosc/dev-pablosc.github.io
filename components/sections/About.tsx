import { Container, SectionHeading } from "@/components/ui";
import { about } from "@/content/about";
import { site } from "@/content/site";

import styles from "./About.module.css";

const profileLinks = site.socials.filter((social) => social.label !== "Email");

export function About() {
  return (
    <section className={styles.section} id="sobre-mi" aria-labelledby="sobre-mi-title">
      <Container>
        <SectionHeading
          id="sobre-mi-title"
          title="Sobre mí"
          description={about.lead}
          aside={
            <p className={styles.aside}>
              Desarrollo web
              <br />
              Docencia
              <br />
              Ciberseguridad
            </p>
          }
        />

        <div className={styles.body}>
          <figure className={styles.portrait}>
            <div className={styles.frame} aria-hidden="true">
              <span className={styles.monogram}>PSC</span>
            </div>
            <figcaption className={styles.caption}>Monograma provisional</figcaption>
          </figure>

          <div className={styles.content}>
            <div className={styles.bio}>
              {about.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ol className={styles.timeline} role="list">
              {about.timeline.map((entry) => (
                <li className={styles.entry} key={entry.title}>
                  <span className={styles.period}>{entry.period}</span>
                  <h3 className={styles.entryTitle}>{entry.title}</h3>
                  <p className={styles.entryText}>{entry.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ul className={styles.links} role="list">
          {profileLinks.map((link) =>
            link.href === "#" ? (
              <li key={link.label}>
                <span className={styles.linkDisabled}>
                  {link.label}
                  <span className={styles.linkMeta}>{link.handle}</span>
                </span>
              </li>
            ) : (
              <li key={link.label}>
                <a className={styles.link} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                  <span className={styles.linkMeta}>{link.handle}</span>
                </a>
              </li>
            ),
          )}
          <li>
            {/* TODO: activar cuando exista el PDF real en public/cv/ (Etapa 9). */}
            <span className={styles.linkDisabled}>
              CV
              <span className={styles.linkMeta}>Próximamente</span>
            </span>
          </li>
        </ul>
      </Container>
    </section>
  );
}
