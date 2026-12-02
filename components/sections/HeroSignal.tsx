"use client";

import { useEffect, useRef } from "react";

import styles from "./HeroSignal.module.css";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const pad = (value: number) => String(value).padStart(3, "0");

/**
 * Panel de señal del hero: un trazador técnico que se mueve con el scroll
 * y responde al puntero. Es decorativo; la información vive en el resto del hero.
 */
export function HeroSignal() {
  const panelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);
  const meterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const canvas = canvasRef.current;
    if (!panel || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;

    const computed = getComputedStyle(panel);
    const palette = {
      ink: computed.getPropertyValue("--ink").trim() || "#f1eadf",
      red: computed.getPropertyValue("--red").trim() || "#ff5a5f",
      blue: computed.getPropertyValue("--blue").trim() || "#7aa2ff",
    };

    const state = {
      width: 0,
      height: 0,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      time: 0,
      progress: 0,
      velocity: 0,
      lastScroll: window.scrollY,
      pointerX: 0.5,
      pointerY: 0.5,
      smoothX: 0.5,
      smoothY: 0.5,
      pointerStrength: 0,
      pointerActive: false,
      progressLabel: -1,
      coordsLabel: "",
    };

    let frame = 0;
    let reducedFrame = 0;
    let running = false;
    let visible = true;
    let last = performance.now();

    const hero = panel.closest("section");

    const paint = () => {
      const { width, height } = state;
      if (!width || !height) return;

      context.clearRect(0, 0, width, height);

      const rows = Math.max(14, Math.round(height / 14));
      const rowHeight = height / rows;
      const step = Math.max(4, width / 130);
      const redRow = 1 + state.progress * Math.max(1, rows - 3);

      for (let row = 0; row < rows; row += 1) {
        const rowNorm = rows === 1 ? 0.5 : row / (rows - 1);
        const baseY = (row + 0.5) * rowHeight;
        const edge = Math.sin(rowNorm * Math.PI);
        const isRed = Math.abs(row - redRow) < 0.5;
        const isBlue = !isRed && row % 5 === 2;

        context.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const xn = x / width;
          const amplitude =
            height * (0.0025 + edge * 0.009) * (1 + state.progress * 1.6 + state.velocity * 2.4);
          const wave =
            Math.sin(
              xn * Math.PI * 2 * (1.25 + state.progress * 1.9) + state.time * 0.6 + rowNorm * 4.4,
            ) +
            0.45 *
              Math.sin(
                xn * Math.PI * 2 * (3.2 - state.progress * 1.4) - state.time * 0.4 + rowNorm * 7.3,
              );
          const proximity =
            Math.exp(-((xn - state.smoothX) ** 2) / 0.02) *
            Math.exp(-((rowNorm - state.smoothY) ** 2) / 0.09) *
            state.pointerStrength;
          const bump =
            proximity * height * 0.085 * Math.sin(xn * 22 + state.time * 1.6 + rowNorm * 3);
          const y = baseY + wave * amplitude + bump;

          if (x === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }

        if (isRed) {
          context.strokeStyle = palette.red;
          context.globalAlpha = 0.9;
          context.lineWidth = 1.6;
        } else if (isBlue) {
          context.strokeStyle = palette.blue;
          context.globalAlpha = 0.32 + edge * 0.18;
          context.lineWidth = 1;
        } else {
          context.strokeStyle = palette.ink;
          context.globalAlpha = 0.08 + edge * 0.1;
          context.lineWidth = 1;
        }

        context.stroke();
      }

      if (state.pointerStrength > 0.02) {
        const cx = state.smoothX * width;
        const cy = state.smoothY * height;
        const arm = 9;

        context.save();
        context.strokeStyle = palette.red;
        context.lineWidth = 1;
        context.globalAlpha = 0.55 * state.pointerStrength;
        context.beginPath();
        context.moveTo(cx - arm - 6, cy);
        context.lineTo(cx - 6, cy);
        context.moveTo(cx + 6, cy);
        context.lineTo(cx + arm + 6, cy);
        context.moveTo(cx, cy - arm - 6);
        context.lineTo(cx, cy - 6);
        context.moveTo(cx, cy + 6);
        context.lineTo(cx, cy + arm + 6);
        context.stroke();

        context.globalAlpha = 0.9 * state.pointerStrength;
        context.fillStyle = palette.red;
        context.fillRect(cx - 1, cy - 1, 2, 2);
        context.restore();
      }

      context.globalAlpha = 1;

      const percent = Math.round(state.progress * 100);
      if (progressRef.current && percent !== state.progressLabel) {
        progressRef.current.textContent = pad(percent);
        state.progressLabel = percent;
      }

      if (meterRef.current) {
        meterRef.current.style.transform = `scaleX(${state.progress})`;
      }

      if (coordsRef.current && state.pointerActive && state.pointerStrength > 0.05) {
        const coords = `X ${pad(Math.round(state.smoothX * 100))} · Y ${pad(
          Math.round(state.smoothY * 100),
        )}`;

        if (coords !== state.coordsLabel) {
          coordsRef.current.textContent = coords;
          state.coordsLabel = coords;
        }
      }
    };

    const readProgress = () => {
      if (!hero) {
        state.progress = 0;
        return;
      }

      const rect = hero.getBoundingClientRect();
      const travel = Math.max(1, rect.height * 0.75);
      state.progress = clamp(-rect.top / travel, 0, 1);
    };

    const readScroll = () => {
      const y = window.scrollY;
      const delta = y - state.lastScroll;
      state.lastScroll = y;

      const target = clamp(Math.abs(delta) / 32, 0, 1);
      state.velocity += (target - state.velocity) * 0.25;
      readProgress();
    };

    const tick = (now: number) => {
      const delta = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!reduced) {
        state.time += delta;
        state.velocity *= 0.94;
        state.smoothX += (state.pointerX - state.smoothX) * 0.18;
        state.smoothY += (state.pointerY - state.smoothY) * 0.18;
        state.pointerStrength += ((state.pointerActive ? 1 : 0) - state.pointerStrength) * 0.12;
      }

      readScroll();
      paint();

      if (!reduced && visible && !document.hidden) {
        frame = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const start = () => {
      if (running || reduced || !visible) return;
      running = true;
      last = performance.now();
      frame = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frame);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      state.dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.width = Math.max(1, rect.width);
      state.height = Math.max(1, rect.height);
      canvas.width = Math.round(state.width * state.dpr);
      canvas.height = Math.round(state.height * state.dpr);
      context.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      paint();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      const rect = canvas.getBoundingClientRect();
      state.pointerX = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      state.pointerY = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      state.pointerActive = true;
    };

    const onPointerLeave = () => {
      state.pointerActive = false;

      if (coordsRef.current) {
        coordsRef.current.textContent = "X --- · Y ---";
        state.coordsLabel = "";
      }
    };

    const onReducedScroll = () => {
      if (!reduced) return;

      window.cancelAnimationFrame(reducedFrame);
      reducedFrame = window.requestAnimationFrame(() => {
        readProgress();
        paint();
      });
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionPreference = (event: MediaQueryListEvent) => {
      reduced = event.matches;

      if (reduced) {
        stop();
        readProgress();
        paint();
      } else if (visible) {
        start();
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 },
    );

    panel.addEventListener("pointermove", onPointerMove);
    panel.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onReducedScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionPreference);
    resizeObserver.observe(panel);
    intersectionObserver.observe(panel);

    resize();
    readProgress();
    paint();
    start();

    return () => {
      stop();
      window.cancelAnimationFrame(reducedFrame);
      panel.removeEventListener("pointermove", onPointerMove);
      panel.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onReducedScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionPreference);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <div className={styles.signal} ref={panelRef} aria-hidden="true">
      <canvas className={styles.canvas} ref={canvasRef} />

      <div className={styles.chrome}>
        <span className={styles.tag}>Señal / 01</span>
        <span className={styles.live}>
          <span className={styles.dot} />
          En vivo
        </span>
      </div>

      <div className={`${styles.chrome} ${styles.chromeBottom}`}>
        <span>
          Scroll{" "}
          <span className={styles.readout} ref={progressRef}>
            000
          </span>
        </span>
        <span className={styles.readout} ref={coordsRef}>
          X --- · Y ---
        </span>
      </div>

      <span className={styles.meter}>
        <span className={styles.meterFill} ref={meterRef} />
      </span>
    </div>
  );
}
