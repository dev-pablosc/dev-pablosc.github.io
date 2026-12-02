"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Container } from "@/components/ui";
import { site } from "@/content/site";

import styles from "./SiteHeader.module.css";

function sectionId(href: string) {
  return href.startsWith("#") ? href.slice(1) : null;
}

function navHref(href: string) {
  return href.startsWith("#") ? `/${href}` : href;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => sectionId(site.nav[0]?.href ?? "") ?? "");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Estado activo: sigue la sección visible en el scroll y el hash de la URL.
  useEffect(() => {
    const ids = site.nav
      .map((item) => sectionId(item.href))
      .filter((id): id is string => id !== null);

    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const next = visible[0]?.target.id;
        if (next) setActive(next);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    targets.forEach((target) => observer.observe(target));

    const onHashChange = () => {
      const id = sectionId(window.location.hash);
      if (id && ids.includes(id)) setActive(id);
    };
    window.addEventListener("hashchange", onHashChange);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  // Escape cierra el menú mobile y devuelve el foco al botón.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Al abrir, el foco pasa al primer enlace del panel.
  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector("a")?.focus();
  }, [open]);

  // Al volver a desktop se cierra el panel para no dejar aria-expanded huérfano.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 901px)");
    const onChange = () => {
      if (query.matches) setOpen(false);
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const isCurrent = (href: string) => (sectionId(href) === active ? "location" : undefined);

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.bar}>
          <Link className={styles.brand} href="/">
            <span className={styles.monogram} aria-hidden="true">
              PSC
            </span>
            <span className={styles.brandName}>{site.shortName}</span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Navegación principal">
            <ul className={styles.navList}>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    className={styles.navLink}
                    href={navHref(item.href)}
                    aria-current={isCurrent(item.href)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Cerrar" : "Menú"}
          </button>
        </div>

        {open ? (
          <div className={styles.panel} id="menu-movil" ref={panelRef}>
            <nav aria-label="Navegación móvil">
              <ul className={styles.panelList}>
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      className={styles.panelLink}
                      href={navHref(item.href)}
                      aria-current={isCurrent(item.href)}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
