import styles from "./Divider.module.css";

type DividerProps = {
  label?: string;
  className?: string;
};

export function Divider({ label, className }: DividerProps) {
  if (!label) {
    return <hr className={[styles.line, className].filter(Boolean).join(" ")} />;
  }

  return (
    <div className={[styles.labelled, className].filter(Boolean).join(" ")} role="separator">
      <span className={styles.label}>{label}</span>
      <span className={styles.rule} aria-hidden="true" />
    </div>
  );
}
