import styles from "./Marquee.module.css";

type MarqueeProps = {
  items: string[];
  speed?: "slow" | "normal";
  className?: string;
};

function Group({ items }: { items: string[] }) {
  return (
    <div className={styles.group}>
      {items.map((item, index) => (
        <span className={styles.item} key={`${item}-${index}`}>
          {item}
          <span className={styles.separator} aria-hidden="true">
            /
          </span>
        </span>
      ))}
    </div>
  );
}

export function Marquee({ items, speed = "normal", className }: MarqueeProps) {
  return (
    <div className={[styles.marquee, className].filter(Boolean).join(" ")} data-speed={speed}>
      <div className={styles.track} aria-hidden="true">
        <Group items={items} />
        <Group items={items} />
      </div>
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
