import type { ReactNode } from "react";

import styles from "./Tag.module.css";

type TagProps = {
  children: ReactNode;
  tone?: "ink" | "blue" | "red";
  className?: string;
};

export function Tag({ children, tone = "ink", className }: TagProps) {
  return (
    <span className={[styles.tag, styles[tone], className].filter(Boolean).join(" ")}>
      {children}
    </span>
  );
}
