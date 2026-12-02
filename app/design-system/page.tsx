import type { Metadata } from "next";
import Link from "next/link";

import {
  Button,
  Container,
  Divider,
  Field,
  GridOverlay,
  LinkButton,
  Marquee,
  MotionDemo,
  SectionHeading,
  Tag,
} from "@/components/ui";

import styles from "./design-system.module.css";

export const metadata: Metadata = {
  title: "Sistema de diseño",
  description: "Tokens, tipografía, componentes y reglas visuales del portafolio.",
  robots: {
    index: false,
    follow: false,
  },
};

const palette = [
  {
    token: "--ink",
    name: "Tinta",
    hex: "#F1EADF",
    use: "Texto, bordes y superficies claras",
    contrast: "15.79:1 sobre papel",
  },
  {
    token: "--paper",
    name: "Papel",
    hex: "#121110",
    use: "Fondo principal del tema oscuro",
    contrast: "Base de contraste",
  },
  {
    token: "--paper-2",
    name: "Papel 2",
    hex: "#1A1815",
    use: "Secciones alternas y bloques",
    contrast: "Superficie secundaria",
  },
  {
    token: "--red",
    name: "Rojo corrección",
    hex: "#FF5A5F",
    use: "Acciones, enlaces y errores",
    contrast: "6.18:1 sobre papel",
  },
  {
    token: "--red-bright",
    name: "Rojo señal",
    hex: "#FF7A7A",
    use: "Marcas y textos de acento",
    contrast: "7.47:1 sobre papel",
  },
  {
    token: "--blue",
    name: "Azul medición",
    hex: "#7AA2FF",
    use: "Datos técnicos, stack y foco",
    contrast: "7.58:1 sobre papel",
  },
  {
    token: "--blue-bright",
    name: "Azul de máxima lectura",
    hex: "#A8C7FF",
    use: "Acento técnico y datos sobre papel",
    contrast: "11.03:1 sobre papel",
  },
  {
    token: "--muted",
    name: "Apagado",
    hex: "#A79F92",
    use: "Texto secundario",
    contrast: "7.20:1 sobre papel",
  },
];

const typeScale = [
  {
    token: "--text-display",
    size: "clamp(3rem, 8vw, 6rem)",
    use: "Portada e hitos",
    sample: "Construir",
    kind: "display",
  },
  {
    token: "--text-4xl",
    size: "clamp(2.5rem, 6vw, 4rem)",
    use: "Títulos de sección",
    sample: "Enseñar también es construir",
    kind: "display",
  },
  {
    token: "--text-2xl",
    size: "clamp(1.6rem, 3vw, 2.1rem)",
    use: "Títulos de bloque",
    sample: "Proyectos con criterio",
    kind: "display",
  },
  {
    token: "--text-base",
    size: "1rem",
    use: "Texto corrido",
    sample:
      "Desarrollo productos web, dicto materias de programación y bases de datos, y aplico criterio de seguridad desde el primer commit.",
    kind: "body",
  },
  {
    token: "--text-xs",
    size: "0.75rem",
    use: "Metadata y datos",
    sample: "next build · 0 errores · 0 advertencias",
    kind: "mono",
  },
];

const spacing = [
  "--space-1",
  "--space-2",
  "--space-3",
  "--space-4",
  "--space-6",
  "--space-8",
  "--space-12",
  "--space-16",
];

const skills = ["TypeScript", "Next.js", "PostgreSQL", "Node.js", "Seguridad", "Docencia"];

export default function DesignSystemPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <GridOverlay />
        <Container>
          <div className={styles.topbar}>
            <Link className={styles.back} href="/">
              ← Volver al inicio
            </Link>
            <p className={styles.version}>Sistema de diseño · v1 · 2026</p>
          </div>

          <div className={styles.headerGrid}>
            <h1 className={styles.title}>
              Sistema
              <br />
              de <span className={styles.titleAccent}>diseño</span>
            </h1>

            <div className={styles.headerAside}>
              <p className={styles.lede}>
                Papel oscuro, tinta cálida, rojo de corrección y azul de medición. Una hoja
                editorial nocturna convertida en interfaz: bordes duros, grilla visible y tipografía
                como estructura.
              </p>

              <dl className={styles.specs}>
                <div>
                  <dt>Display</dt>
                  <dd>Bricolage Grotesque</dd>
                </div>
                <div>
                  <dt>Texto</dt>
                  <dd>Public Sans</dd>
                </div>
                <div>
                  <dt>Datos</dt>
                  <dd>JetBrains Mono</dd>
                </div>
                <div>
                  <dt>Grilla</dt>
                  <dd>12 / 4 columnas</dd>
                </div>
                <div>
                  <dt>Tema</dt>
                  <dd>Oscuro por defecto</dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </header>

      <div className={styles.body}>
        <Container>
          <section className={styles.section} aria-labelledby="color">
            <SectionHeading
              id="color"
              title="Color"
              description="El rojo señala acción y corrección. El azul señala dato técnico y medición. Nunca compiten en la misma superficie."
              aside="Tinta sobre papel 15.79:1 · Rojo 6.18:1 · Azul 7.58:1"
            />

            <div className={styles.swatches}>
              {palette.map((color) => (
                <article className={styles.swatch} key={color.token}>
                  <div className={styles.chip} style={{ background: `var(${color.token})` }} />
                  <div className={styles.swatchBody}>
                    <div className={styles.swatchHead}>
                      <h3 className={styles.swatchName}>{color.name}</h3>
                      <code className={styles.swatchHex}>{color.hex}</code>
                    </div>
                    <p className={styles.swatchUse}>{color.use}</p>
                    <p className={styles.swatchContrast}>{color.contrast}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="tipografia">
            <SectionHeading
              id="tipografia"
              title="Tipografía"
              description="La display estructura, la de texto explica y la mono mide. El mono nunca se usa como disfraz técnico."
              aside="Display max 6rem · Medida 68ch · Tracking -0.03em"
            />

            <div className={styles.typeList}>
              {typeScale.map((row) => (
                <div className={styles.typeRow} key={row.token}>
                  <div className={styles.typeMeta}>
                    <code>{row.token}</code>
                    <span>{row.size}</span>
                    <span>{row.use}</span>
                  </div>
                  <p
                    className={[
                      styles.specimen,
                      row.kind === "body" ? styles.specimenBody : null,
                      row.kind === "mono" ? styles.specimenMono : null,
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    style={{ fontSize: `var(${row.token})` }}
                  >
                    {row.sample}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="espaciado">
            <SectionHeading
              id="espaciado"
              title="Espaciado y grilla"
              description="Base de 4 px. Más aire arriba de un título que abajo. La grilla se muestra solo en la portada y en esta página, no como textura decorativa."
              aside="Gutter clamp(1rem, 4vw, 4rem) · Sección clamp(4rem, 10vw, 8rem)"
            />

            <div className={styles.spaceScale}>
              {spacing.map((token) => (
                <div className={styles.spaceRow} key={token}>
                  <code>{token}</code>
                  <span className={styles.spaceBar} style={{ width: `var(${token})` }} />
                  <span className={styles.spaceValue}>{token.replace("--space-", "")} × 4 px</span>
                </div>
              ))}
            </div>

            <div className={styles.gridDemo}>
              <GridOverlay />
              <div className={styles.gridCaption}>
                <Tag tone="blue">12 columnas</Tag>
                <p>
                  Composición asimétrica: siete columnas para el titular, cuatro para el dato y una
                  de aire.
                </p>
              </div>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="componentes">
            <SectionHeading
              id="componentes"
              title="Componentes"
              description="Rectángulos, bordes de 2 px y estados por inversión. Sin radios, sin sombras difusas y sin iconos decorativos."
              aside="Foco azul de 3 px · Contraste AA en todos los estados"
            />

            <div className={styles.componentBlock}>
              <h3 className={styles.componentTitle}>Botones</h3>
              <div className={styles.buttonRow}>
                <Button>Ver proyectos</Button>
                <Button variant="secondary">Descargar CV</Button>
                <Button variant="ghost">Contacto</Button>
                <Button variant="secondary" disabled>
                  No disponible
                </Button>
                <LinkButton href="#componentes" variant="primary" size="lg">
                  Hablemos
                </LinkButton>
              </div>
            </div>

            <div className={styles.componentBlock}>
              <h3 className={styles.componentTitle}>Etiquetas</h3>
              <div className={styles.tagRow}>
                <Tag>TypeScript</Tag>
                <Tag>Next.js</Tag>
                <Tag>PostgreSQL</Tag>
                <Tag tone="blue">Seguridad</Tag>
                <Tag tone="red">Docencia</Tag>
              </div>
            </div>

            <div className={styles.componentBlock}>
              <h3 className={styles.componentTitle}>Separadores</h3>
              <Divider />
              <Divider label="Desfase de impresión" className={styles.dividerSpaced} />
            </div>

            <div className={styles.componentBlock}>
              <h3 className={styles.componentTitle}>Campos</h3>
              <div className={styles.fields}>
                <Field
                  id="demo-name"
                  name="name"
                  label="Nombre"
                  placeholder="Tu nombre"
                  required
                  autoComplete="name"
                />
                <Field
                  id="demo-email"
                  name="email"
                  type="email"
                  label="Email"
                  placeholder="tu@email.com"
                  hint="Respondo en un plazo de 48 horas."
                  autoComplete="email"
                />
                <Field
                  id="demo-message"
                  name="message"
                  label="Mensaje"
                  placeholder="Contame qué necesitás."
                  multiline
                  rows={4}
                  required
                />
                <Field
                  id="demo-error"
                  name="demo-error"
                  type="email"
                  label="Email con error"
                  defaultValue="pablo@"
                  error="Ingresá un email válido."
                  hint="El error se anuncia con aria-describedby."
                />
              </div>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="movimiento">
            <SectionHeading
              id="movimiento"
              title="Movimiento"
              description="Un solo gesto memorable: el desfase de registro del titular. El resto es respuesta a acciones, no decoración."
              aside="750 ms · ease-out · se detiene con prefers-reduced-motion"
            />
            <MotionDemo />

            <div className={styles.motionRules}>
              <p>
                <strong>Entrada:</strong> rojo y azul convergen desde fuera de registro; la tinta
                aparece al final.
              </p>
              <p>
                <strong>Hover y press:</strong> 120–220 ms, inversión de superficie, sin escala.
              </p>
              <p>
                <strong>Sin:</strong> parallax, scroll-jacking, reveals repetidos ni animaciones en
                cada sección.
              </p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="reglas">
            <SectionHeading
              id="reglas"
              title="Reglas"
              description="Lo que sostiene la identidad y lo que la convierte en una plantilla más."
              aside="Ocho principios rectores"
            />

            <div className={styles.rulesGrid}>
              <div className={styles.ruleColumn}>
                <h3 className={styles.componentTitle}>Sí</h3>
                <ul className={styles.ruleList}>
                  <li>Tipografía de gran escala que ordena la lectura.</li>
                  <li>Un único gesto de desfase rojo/azul.</li>
                  <li>Bordes de 2 px, superficies planas y grilla visible.</li>
                  <li>Rojo para acción, azul para dato técnico.</li>
                  <li>Contraste y foco visibles desde el primer componente.</li>
                </ul>
              </div>
              <div className={styles.ruleColumn} data-tone="no">
                <h3 className={styles.componentTitle}>No</h3>
                <ul className={styles.ruleList}>
                  <li>Kickers o etiquetas en mayúsculas sobre los títulos.</li>
                  <li>Tarjetas idénticas con icono, título y párrafo.</li>
                  <li>Gradientes, glassmorphism o sombras difusas.</li>
                  <li>Numeración 01/02/03 sin secuencia real.</li>
                  <li>Rojo brillante en texto pequeño o mono decorativo.</li>
                </ul>
              </div>
            </div>
          </section>
        </Container>

        <div className={styles.marqueeWrap}>
          <Marquee items={skills} />
        </div>

        <Container>
          <footer className={styles.footer}>
            <p>
              Los componentes viven en <code>components/ui/</code>. Los tokens, en{" "}
              <code>styles/tokens.css</code>.
            </p>
            <Link className={styles.back} href="/">
              ← Volver al inicio
            </Link>
          </footer>
        </Container>
      </div>
    </main>
  );
}
