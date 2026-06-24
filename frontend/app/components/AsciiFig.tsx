"use client";

import { useEffect, useRef } from "react";

/**
 * AsciiFig — a rotating 3D ASCII render in a technical-editorial figure frame.
 * Drag to rotate (mouse or touch); release to keep the spin, settling to idle.
 *
 * Uses the project's existing Geist Mono (--font-geist-mono) and theme tokens
 * (--color-primary-*, --color-beige-*), so no extra fonts or config are needed.
 * Self-contained: styles inject once; no external CSS file required.
 */

type AsciiFigProps = {
  fig?: string;
  label?: string;
  caption?: string;
};

const STYLE_ID = "ascii-fig-styles";
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap');
.af-fig{
  --af-paper:#F6F5F2;
  --af-ink:#1E1E1E;
  --af-muted:#6E6E6B;
  --af-grid:#D7D5CF;
  --af-mono:"Space Mono","Courier New",monospace;
  width:min(540px,100%);
  border:1px solid var(--af-ink);
  background:var(--af-paper);
  font-family:var(--af-mono);
  color:var(--af-ink);
}
.af-bar{
  display:flex;align-items:center;justify-content:space-between;
  padding:8px 12px;border-bottom:1px solid var(--af-ink);
  font-size:11px;letter-spacing:.08em;
}
.af-glyph{
  border:1px solid var(--af-ink);width:20px;height:18px;
  display:flex;align-items:center;justify-content:center;font-size:10px;
}
.af-title{color:var(--af-muted)}
.af-ctrl{display:flex;gap:3px;align-items:center}
.af-ctrl i{display:block;width:14px;height:1px;background:var(--af-ink);position:relative}
.af-ctrl i::after{content:"";position:absolute;width:4px;height:4px;border:1px solid var(--af-ink);background:var(--af-paper);top:-2px}
.af-ctrl i:nth-child(1)::after{left:2px}
.af-ctrl i:nth-child(2)::after{left:7px}
.af-ctrl i:nth-child(3)::after{left:4px}
.af-stage{
  position:relative;background-color:var(--af-paper);
  background-image:radial-gradient(var(--af-grid) 1px,transparent 1px);
  background-size:18px 18px;background-position:9px 9px;
  padding:18px 0;overflow:hidden;cursor:grab;touch-action:none;
}
.af-stage:active{cursor:grabbing}
.af-screen{
  font-family:var(--af-mono);font-size:11px;line-height:1em;letter-spacing:0;
  color:var(--af-ink);text-align:center;white-space:pre;user-select:none;margin:0 auto;
}
.af-cap{
  display:flex;align-items:center;justify-content:space-between;
  padding:9px 12px;border-top:1px solid var(--af-ink);
  font-size:11px;letter-spacing:.08em;
}
.af-cap .af-left{display:flex;align-items:center;gap:8px}
.af-sq{width:8px;height:8px;background:var(--af-ink);display:inline-block}
.af-tag{border:1px dashed var(--af-ink);padding:2px 7px;color:var(--af-muted)}
@media (prefers-reduced-motion: reduce){ .af-stage{cursor:default} }
`;

// render grid + torus constants
const COLS = 76, ROWS = 30;
const RAMP = " .,-~:;=!*#$@";
const R1 = 1, R2 = 2, K2 = 5, K1 = 38, YS = 0.6;

export default function AsciiFig({
  fig = "01",
  label = "ASCII / TORUS",
  caption = "DRAG TO ROTATE",
}: AsciiFigProps) {
  const screenRef = useRef<HTMLPreElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!document.getElementById(STYLE_ID)) {
      const el = document.createElement("style");
      el.id = STYLE_ID;
      el.textContent = CSS;
      document.head.appendChild(el);
    }

    const screen = screenRef.current;
    const stage = stageRef.current;
    if (!screen || !stage) return;

    const cx = COLS / 2, cy = ROWS / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let A = 0.9, B = 0.4;
    const spinA = 0.028, spinB = 0.017;
    let momA = 0, momB = 0;
    let dragging = false, lastX = 0, lastY = 0;
    let raf = 0;

    function render() {
      const out: string[] = new Array(COLS * ROWS).fill(" ");
      const zbuf: number[] = new Array(COLS * ROWS).fill(0);
      const cosA = Math.cos(A), sinA = Math.sin(A);
      const cosB = Math.cos(B), sinB = Math.sin(B);

      for (let t = 0; t < 6.283; t += 0.07) {
        const ct = Math.cos(t), st = Math.sin(t);
        for (let p = 0; p < 6.283; p += 0.02) {
          const cp = Math.cos(p), sp = Math.sin(p);
          const circleX = R2 + R1 * ct;
          const circleY = R1 * st;
          const x = circleX * (cosB * cp + sinA * sinB * sp) - circleY * cosA * sinB;
          const y = circleX * (sinB * cp - sinA * cosB * sp) + circleY * cosA * cosB;
          const z = K2 + cosA * circleX * sp + circleY * sinA;
          const ooz = 1 / z;
          const xp = Math.round(cx + K1 * ooz * x);
          const yp = Math.round(cy - K1 * YS * ooz * y);
          if (xp < 0 || xp >= COLS || yp < 0 || yp >= ROWS) continue;
          const L = cp * ct * sinB - cosA * ct * sp - sinA * st
                  + cosB * (cosA * st - ct * sinA * sp);
          if (L > 0) {
            const idx = xp + yp * COLS;
            if (ooz > zbuf[idx]) {
              zbuf[idx] = ooz;
              let li = Math.floor(L * 8);
              if (li < 0) li = 0;
              if (li > RAMP.length - 1) li = RAMP.length - 1;
              out[idx] = RAMP[li];
            }
          }
        }
      }

      let s = "";
      for (let r = 0; r < ROWS; r++) s += out.slice(r * COLS, r * COLS + COLS).join("") + "\n";
      if (screen) screen.textContent = s;
    }

    function frame() {
      if (!dragging) {
        A += spinA + momA;
        B += spinB + momB;
        momA *= 0.92; momB *= 0.92;
      }
      render();
      raf = requestAnimationFrame(frame);
    }

    const onDown = (e: PointerEvent) => {
      dragging = true; lastX = e.clientX; lastY = e.clientY;
      stage.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      B += dx * 0.01; A += dy * 0.01;
      momB = dx * 0.01; momA = dy * 0.01;
      lastX = e.clientX; lastY = e.clientY;
    };
    const onUp = () => { dragging = false; };

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    render();
    if (!reduce) raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <figure className="af-fig" aria-label="Rotating ASCII render, drag to rotate">
      <div className="af-bar">
        <span className="af-glyph">&gt;_</span>
        <span className="af-title">[ FIG. {fig} ]</span>
        <span className="af-ctrl"><i /><i /><i /></span>
      </div>
      <div className="af-stage" ref={stageRef}>
        <pre className="af-screen" ref={screenRef} />
      </div>
      <figcaption className="af-cap">
        <span className="af-left"><span className="af-sq" /> {caption}</span>
        <span className="af-tag">{label}</span>
      </figcaption>
    </figure>
  );
}
