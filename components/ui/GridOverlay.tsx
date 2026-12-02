import styles from "./GridOverlay.module.css";

export function GridOverlay() {
  return (
    <div className={styles.overlay} aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => (
        <span className={styles.column} key={index} />
      ))}
    </div>
  );
}
