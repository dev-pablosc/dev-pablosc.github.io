"use client";

import { useEffect, useRef } from "react";
import { useScroll } from "motion/react";

import { Container, LinkButton, Marquee } from "@/components/ui";
import { projects } from "@/content/projects";
import { security } from "@/content/security";
import { site } from "@/content/site";
import { stack } from "@/content/stack";
import { teaching } from "@/content/teaching";

import { HeroSignal } from "./HeroSignal";
import styles from "./Hero.module.css";

const facts = [
  { label: "Proyectos", value: projects.length },
  { label: "Stack", value: stack.length },
  { label: "Materias", value: teaching.subjects.length },
  { label: "Seguridad", value: security.areas.length },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = query.matches;

    const apply = (progress: number) => {
      const value = Math.min(1, Math.max(0, progress));

      hero.style.setProperty("--drift", reduced ? "0" : String(value * 10));
      hero.style.setProperty("--title-y", reduced ? "0px" : `${-64 * value}px`);
      hero.style.setProperty(
        "--title-opacity",
        String(1 - (reduced ? 0 : 0.65) * Math.min(1, value / 0.8)),
      );
      hero.style.setProperty(
        "--grid-opacity",
        String(0.7 * (1 - (reduced ? 0 : 1) * Math.min(1, value / 0.6))),
      );
    };

    apply(scrollYProgress.get());
    const unsubscribe = scrollYProgress.on("change", apply);

    const onPreferenceChange = (event: MediaQueryListEvent) => {
      reduced = event.matches;
      apply(scrollYProgress.get());
    };

    query.addEventListener("change", onPreferenceChange);

    return () => {
      unsubscribe();
      query.removeEventListener("change", onPreferenceChange);
    };
  }, [scrollYProgress]);

  return (
    <section className={styles.hero} id="inicio" ref={heroRef}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.lines} aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} />
            ))}
          </div>

          <div className={styles.titleWrap}>
            <h1 className={`${styles.name} ${styles.enter} ${styles.enterName}`}>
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
            </h1>
          </div>

          <aside className={`${styles.aside} ${styles.enter} ${styles.enterAside}`}>
            <figure className={styles.portrait}>
              {/* TODO: cuando exista la foto real, decidir si reemplaza este panel o lo acompaña. */}
              <HeroSignal />
              <figcaption className={styles.portraitCaption}>
                Registro de señal · responde al scroll
              </figcaption>
            </figure>

            <div className={styles.intro}>
              <p className={styles.role}>{site.role}</p>
              <p className={styles.proposal}>{site.tagline}</p>
              <p className={styles.status}>
                <span className={styles.statusMark} aria-hidden="true" />
                {site.availability}
              </p>
            </div>
          </aside>

          <dl className={`${styles.data} ${styles.enter} ${styles.enterData}`}>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className={`${styles.actions} ${styles.enter} ${styles.enterActions}`}>
            <LinkButton href="/#proyectos" variant="primary" size="lg">
              Ver proyectos
            </LinkButton>
            <LinkButton href="/#contacto" variant="secondary" size="lg">
              Contacto
            </LinkButton>
          </div>

          <p
            className={`${styles.scroll} ${styles.enter} ${styles.enterScroll}`}
            aria-hidden="true"
          >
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
          </p>
        </div>
      </Container>

      <Marquee items={site.keywords} />
    </section>
  );
}
