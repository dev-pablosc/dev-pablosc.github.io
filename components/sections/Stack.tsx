import { Container, SectionHeading, Tag } from "@/components/ui";
import { stack } from "@/content/stack";

import styles from "./Stack.module.css";

const total = stack.reduce((sum, category) => sum + category.items.length, 0);

export function Stack() {
  return (
    <section className={styles.section} id="stack" aria-labelledby="stack-title">
      <Container>
        <SectionHeading
          id="stack-title"
          title="Stack"
          description="Herramientas que uso para construir, enseñar y auditar. Sin logos: importa el criterio con el que se eligen."
          aside={
            <p>
              {stack.length} grupos · {total} herramientas
            </p>
          }
        />

        <ul className={styles.grid} role="list">
          {stack.map((category) => (
            <li className={styles.category} key={category.id}>
              <div className={styles.head}>
                <h3 className={styles.title}>{category.title}</h3>
                <span className={styles.count}>{category.items.length}</span>
              </div>
              <p className={styles.description}>{category.description}</p>
              <ul className={styles.tags} role="list">
                {category.items.map((item) => (
                  <li key={item}>
                    <Tag className={styles.tag} tone="blue">
                      {item}
                    </Tag>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
