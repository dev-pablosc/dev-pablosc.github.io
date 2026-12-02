import type { ReactNode } from "react";

import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  title: string;
  description?: string;
  id?: string;
  aside?: ReactNode;
  level?: 2 | 3;
};

export function SectionHeading({ title, description, id, aside, level = 2 }: SectionHeadingProps) {
  const Heading = level === 2 ? "h2" : "h3";

  return (
    <div className={styles.root}>
      <div className={styles.titleBlock}>
        <Heading className={styles.title} id={id}>
          {title}
        </Heading>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      {aside ? <div className={styles.aside}>{aside}</div> : null}
    </div>
  );
}
