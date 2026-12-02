"use client";

import { motion, useReducedMotion } from "motion/react";

import { Container, LinkButton, Marquee } from "@/components/ui";
import { projects } from "@/content/projects";
import { security } from "@/content/security";
import { site } from "@/content/site";
import { stack } from "@/content/stack";
import { teaching } from "@/content/teaching";

import styles from "./Hero.module.css";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const facts = [
  { label: "Proyectos", value: projects.length },
  { label: "Stack", value: stack.length },
  { label: "Materias", value: teaching.subjects.length },
  { label: "Seguridad", value: security.areas.length },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  const enter = (delay: number, y = 18) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease },
        };

  return (
    <section className={styles.hero} id="inicio">
      <Container>
        <div className={styles.grid}>
          <div className={styles.lines} aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} />
            ))}
          </div>

          <motion.h1 className={styles.name} {...enter(0, 20)}>
            <span className={styles.line}>Pablo Sánchez</span>
            <span className={styles.line}>
              <span className={styles.register}>
                <span aria-hidden="true" className={`${styles.layer} ${styles.ghostRed}`}>
                  Calvimontes
                </span>
                <span aria-hidden="true" className={`${styles.layer} ${styles.ghostBlue}`}>
                  Calvimontes
                </span>
                <span className={`${styles.layer} ${styles.layerBase}`}>Calvimontes</span>
              </span>
            </span>
          </motion.h1>

          <motion.aside className={styles.aside} {...enter(0.12)}>
            <figure className={styles.portrait}>
              {/* TODO: reemplazar por la foto real antes de la Etapa 10. */}
              <div className={styles.portraitFrame} aria-hidden="true">
                <span className={styles.portraitMonogram}>PSC</span>
              </div>
              <figcaption className={styles.portraitCaption}>Retrato por definir</figcaption>
            </figure>

            <div className={styles.intro}>
              <p className={styles.role}>{site.role}</p>
              <p className={styles.proposal}>{site.tagline}</p>
              <p className={styles.status}>
                <span className={styles.statusMark} aria-hidden="true" />
                {site.availability}
              </p>
            </div>
          </motion.aside>

          <motion.dl className={styles.data} {...enter(0.24)}>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div className={styles.actions} {...enter(0.3)}>
            <LinkButton href="/#proyectos" variant="primary" size="lg">
              Ver proyectos
            </LinkButton>
            <LinkButton href="/#contacto" variant="secondary" size="lg">
              Contacto
            </LinkButton>
          </motion.div>

          <motion.p className={styles.scroll} aria-hidden="true" {...enter(0.36)}>
            <span>Scroll</span>
            <svg
              className={styles.scrollArrow}
              width="10"
              height="16"
              viewBox="0 0 10 16"
              fill="none"
            >
              <path
                d="M5 0v14M1 10l4 4 4-4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
              />
            </svg>
          </motion.p>
        </div>
      </Container>

      <Marquee items={site.keywords} />
    </section>
  );
}
