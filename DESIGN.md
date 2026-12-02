# Design

## Direction contract

**THESIS:** El portafolio se comporta como una hoja de corrección editorial: tipografía grande, bordes duros, anotaciones en rojo y datos técnicos en azul. Rechaza el hero centrado con tarjetas idénticas y el look de plantilla SaaS.

**OWN-WORLD:** Papel oscuro `#121110`, tinta cálida `#F1EADF`, rojo de corrección `#FF5A5F` y azul de medición `#7AA2FF`. Sin radios, sin gradientes, sin glass. Bordes de 2 px, grilla visible, marcas de registro y tipografía como estructura. El tema oscuro es el único tema y el valor por defecto.

**STORY:** El visitante entiende en la primera pantalla que Pablo construye, enseña y audita. Después recorre proyectos, materias y formación en seguridad, y termina con un camino claro a contacto o CV.

**FIRST VIEWPORT:** Nombre a gran escala en la columna izquierda, rol y propuesta en la columna derecha, una marca de registro roja/azul sobre el titular, un panel de señal que reacciona al scroll, una fila de datos técnicos y dos acciones: ver proyectos y contacto.

**FORM:** Dirección fijada por el usuario: "brutalista / tipográfico", con paleta "rojo principal + azul técnico". No se ejecuta roll de dirección.

**SEED:** none (pinned) — "Brutalista / tipográfico", "#121110", "#F1EADF", "rojo principal + azul técnico", "tema oscuro por defecto".

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Principios

1. La tipografía estructura la página; no es decoración.
2. Un solo gesto memorable: el desfase de impresión rojo/azul. Se usa una vez, no en cada sección.
3. El rojo señala acción y corrección. El azul señala dato técnico y medición. No compiten.
4. Bordes y superficies, no sombras. La profundidad se resuelve con contraste y escala.
5. El mono se reserva para código, datos y medidas; nunca como disfraz de "técnico".
6. Nada de kickers ni etiquetas sobre los títulos. El título habla solo.
7. Sin numeración de secciones salvo que la secuencia sea información real.
8. Movimiento con motivo: una entrada orquestada, una lectura ligada al scroll en el hero y respuestas a acciones. Nada de reveals en cada bloque.

## Tokens

### Color

Tema oscuro por defecto. En esta inversión, `--ink` es la tinta clara y `--paper` es el papel oscuro; los nombres se mantienen para conservar la metáfora editorial.

| Token           | Valor                       | Rol                                   |
| --------------- | --------------------------- | ------------------------------------- |
| `--ink`         | `#F1EADF`                   | Texto, bordes y superficies claras    |
| `--ink-2`       | `#E4DCCD`                   | Tinta secundaria                      |
| `--paper`       | `#121110`                   | Fondo principal                       |
| `--paper-2`     | `#1A1815`                   | Secciones alternas                    |
| `--paper-3`     | `#221F1B`                   | Superficie elevada y campos           |
| `--red`         | `#FF5A5F`                   | Acción, enlaces, errores y corrección |
| `--red-bright`  | `#FF7A7A`                   | Marcas y acentos de alta visibilidad  |
| `--blue`        | `#7AA2FF`                   | Datos técnicos, stack y foco          |
| `--blue-bright` | `#A8C7FF`                   | Acento azul de máxima legibilidad     |
| `--muted`       | `#A79F92`                   | Texto secundario                      |
| `--line-soft`   | `rgba(241, 234, 223, 0.16)` | Grilla y separadores suaves           |

Contrastes clave: tinta sobre papel 15.79:1; rojo sobre papel 6.18:1; rojo brillante 7.47:1; azul sobre papel 7.58:1; muted sobre papel 7.20:1; papel oscuro sobre rojo 6.18:1.

### Tipografía

- Display: **Bricolage Grotesque**, pesos 600–800, tracking entre `-0.02em` y `-0.03em`.
- Texto: **Public Sans**, 400–600, línea de 1.6–1.7, medida de 65–75 caracteres.
- Datos: **JetBrains Mono**, 400–600, solo para código, cifras, tokens y metadata.

Escala fluida:

| Token            | Tamaño                          | Uso                |
| ---------------- | ------------------------------- | ------------------ |
| `--text-xs`      | `0.75rem`                       | Metadata mínima    |
| `--text-sm`      | `0.875rem`                      | Datos y notas      |
| `--text-base`    | `1rem`                          | Texto corrido      |
| `--text-lg`      | `clamp(1.05rem, 1.6vw, 1.2rem)` | Introducciones     |
| `--text-xl`      | `clamp(1.25rem, 2vw, 1.5rem)`   | Subtítulos         |
| `--text-2xl`     | `clamp(1.6rem, 3vw, 2.1rem)`    | Títulos de bloque  |
| `--text-3xl`     | `clamp(2rem, 4vw, 2.75rem)`     | Títulos de sección |
| `--text-4xl`     | `clamp(2.5rem, 6vw, 4rem)`      | Títulos grandes    |
| `--text-display` | `clamp(3rem, 8vw, 6rem)`        | Portada y hitos    |

### Espaciado y grilla

Base de 4 px. Escala: `0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8` rem.

- Contenedor: `min(100% - 2 * var(--page-gutter), 72rem)`.
- Griffa: 12 columnas en desktop, 4 en mobile.
- `--page-gutter`: `clamp(1rem, 4vw, 4rem)`.
- `--section-space`: `clamp(4rem, 10vw, 8rem)`.
- `--measure`: `68ch`.

### Bordes y radios

- `--border: 2px solid var(--ink)`.
- `--border-thin: 1px solid var(--line-soft)`.
- `--radius: 0`. Sin excepciones decorativas.

### Movimiento

- Un momento de entrada: el desfase rojo/azul del titular se registra en 700–900 ms.
- Un único gesto ligado al scroll, solo en el hero: el panel de señal avanza su lectura y la separación de registros del titular crece. Sin scroll-jacking.
- Hover y press: 120–220 ms, ease-out exponencial.
- Marquee: 24–32 s, se pausa con hover/focus y se detiene con `prefers-reduced-motion`.
- Sin parallax de secciones, sin reveals repetidos. La deriva del titular del hero no supera 64 px.
- Con `prefers-reduced-motion`, la entrada se resuelve al instante y el panel se actualiza solo con el scroll, sin animación continua.

## Layout

- Composición editorial asimétrica: titular en 7 columnas, dato o descripción en 4, espacio negativo entre ambos.
- Cada sección respira con `--section-space`; más aire arriba del título que abajo.
- Las superficies alternan papel, papel-2 y papel-3. Un corte de tinta clara se reserva para un solo gesto de inversión, no para todo el sitio.
- El borde y la grilla son información: marcan límites, no decoran.

## Componentes

- `Container`, `SectionHeading`, `Button`, `LinkButton`, `Tag`, `Divider`, `Field`, `Marquee`, `GridOverlay`, `MotionDemo`.
- `HeroSignal`: panel de señal en canvas del hero. Traza líneas técnicas, avanza con el scroll y responde al puntero. Es decorativo, no sustituye contenido.
- Botones: rectangulares, borde de 2 px, sin sombra. Primario rojo con texto papel oscuro; secundario con borde tinta; ghost con subrayado.
- Campos: borde de 2 px, fondo papel-3, foco azul, error rojo con texto asociado.
- Etiquetas: borde de 1 px y mono; nunca pills redondeadas.
- Separadores: línea de 2 px con etiqueta opcional en mono.
- Grilla: 12 columnas visibles con marcas de registro en rojo; solo en el hero y en la página de sistema.

## Accesibilidad

- Contraste AA en todo texto y control.
- Foco visible azul de 3 px con offset.
- `prefers-reduced-motion` detiene marquee y entrada.
- Navegación por teclado, `skip link` en el layout final.
- HTML semántico y estados de formulario asociados con `aria-describedby`.

## Anti-patrones

- Kickers o etiquetas en mayúsculas sobre los títulos.
- Tarjetas idénticas con icono, título y texto.
- Gradientes, glassmorphism, sombras difusas.
- Numeración 01/02/03 sin secuencia real.
- Mono usado como decoración.
- Rojo usado como decoración sin función.
- Animaciones en cada sección.
