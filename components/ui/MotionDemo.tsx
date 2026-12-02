"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { Button } from "./Button";
import styles from "./MotionDemo.module.css";

type MotionDemoProps = {
  text?: string;
};

export function MotionDemo({ text = "Pablo" }: MotionDemoProps) {
  const reduceMotion = useReducedMotion();
  const [run, setRun] = useState(0);

  return (
    <div className={styles.root}>
      <div className={styles.stage} key={run}>
        <motion.span
          aria-hidden="true"
          className={`${styles.layer} ${styles.red}`}
          initial={reduceMotion ? false : { x: -26, y: 14, opacity: 0.4 }}
          animate={{ x: -4, y: 3, opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          {text}
        </motion.span>
        <motion.span
          aria-hidden="true"
          className={`${styles.layer} ${styles.blue}`}
          initial={reduceMotion ? false : { x: 26, y: -14, opacity: 0.4 }}
          animate={{ x: 4, y: -3, opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          {text}
        </motion.span>
        <motion.span
          className={`${styles.layer} ${styles.ink}`}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: reduceMotion ? 0 : 0.2 }}
        >
          {text}
        </motion.span>
      </div>

      <div className={styles.controls}>
        <Button variant="secondary" size="md" onClick={() => setRun((value) => value + 1)}>
          Repetir registro
        </Button>
        <p className={styles.note}>
          {reduceMotion
            ? "Movimiento reducido: el desfase aparece ya registrado."
            : "Rojo y azul se aproximan hasta quedar fuera de registro. 750 ms, ease-out."}
        </p>
      </div>
    </div>
  );
}
