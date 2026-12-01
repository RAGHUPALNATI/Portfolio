"use client";

import { useEffect, useRef, useState } from "react";
import { Pixels } from "./pixel";
import { CAT, CAT_PALETTE, CAT_W, CAT_H, RUN_FRAMES, type CatFrame } from "./cat-sprites";

// A pixel cat that lives in the top-left corner and chases your cursor.
//  • moves every animation frame (smooth), speeding up and slowing down
//  • legs follow distance travelled, so the gallop matches its speed
//  • when it catches up it sits beside the cursor, blinks and flicks its tail
//  • notices you with a "!" before running, curls up to sleep when you stop
// Toggle with the cat button in the navbar (saved in localStorage).

const SCALE = 2;
const WIDTH = CAT_W * SCALE; // 48px
const HEIGHT = CAT_H * SCALE; // 28px
const MAX_SPEED = 420; // px/s
const ACCEL = 1400; // px/s²
const STOP_DIST = 44; // sit this far from the cursor
const STRIDE = 14; // px travelled per leg frame
const SLEEP_AFTER = 7000; // ms idle before sleeping
const ALERT_MS = 320;

export const CAT_KEY = "cat-enabled";
export const CAT_EVENT = "cat-toggle";

export function catEnabled() {
  if (typeof window === "undefined") return true;
  return localStorage.getItem(CAT_KEY) !== "off";
}

type Mode = "idle" | "alert" | "run" | "sleep";

export default function Cat() {
  const [on, setOn] = useState(false);
  const [frame, setFrame] = useState<CatFrame>("sit");
  const [mode, setMode] = useState<Mode>("idle");
  const el = useRef<HTMLDivElement>(null);
  const flipEl = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const update = () => setOn(fine && catEnabled());
    update();
    window.addEventListener(CAT_EVENT, update);
    return () => window.removeEventListener(CAT_EVENT, update);
  }, []);

  useEffect(() => {
    if (!on) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // cat position = centre of its feet
    const pos = { x: 40, y: 38 };
    const mouse = { x: pos.x, y: pos.y };
    let speed = 0;
    let travelled = 0;
    let facingLeft = false;
    let state: Mode = "idle";
    let stateSince = performance.now();
    let lastMouse = performance.now();
    let lastFrame: CatFrame = "sit";
    let raf = 0;
    let prev = performance.now();

    const show = (f: CatFrame) => {
      if (f !== lastFrame) {
        lastFrame = f;
        setFrame(f);
      }
    };
    const go = (m: Mode, now: number) => {
      if (m !== state) {
        state = m;
        stateSince = now;
        setMode(m);
      }
    };
    const place = () => {
      if (el.current)
        el.current.style.transform = `translate3d(${Math.round(pos.x - WIDTH / 2)}px, ${Math.round(pos.y - HEIGHT)}px, 0)`;
      if (flipEl.current) flipEl.current.style.transform = facingLeft ? "scaleX(-1)" : "";
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY + 14; // feet just below the pointer
      lastMouse = performance.now();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const dx = mouse.x - pos.x;
      const dy = mouse.y - pos.y;
      const dist = Math.hypot(dx, dy);
      const far = dist > STOP_DIST;

      if (state === "idle" || state === "sleep") {
        if (far && !reduce) {
          go("alert", now);
        } else if (state === "idle" && now - lastMouse > SLEEP_AFTER) {
          go("sleep", now);
        }
      }

      if (state === "alert") {
        show("sit");
        if (now - stateSince > ALERT_MS) go("run", now);
      } else if (state === "run") {
        if (!far) {
          speed = Math.max(0, speed - ACCEL * 2 * dt);
          if (speed === 0) {
            travelled = 0;
            go("idle", now);
          }
        } else {
          // ease in, and slow down as it gets close
          const want = Math.min(MAX_SPEED, (dist - STOP_DIST) * 6 + 60);
          speed = speed < want ? Math.min(want, speed + ACCEL * dt) : want;
        }
        if (dist > 0.5 && speed > 0) {
          const step = Math.min(speed * dt, dist);
          pos.x += (dx / dist) * step;
          pos.y += (dy / dist) * step;
          travelled += step;
          if (Math.abs(dx) > 6) facingLeft = dx < 0;
        }
        show(RUN_FRAMES[Math.floor(travelled / STRIDE) % RUN_FRAMES.length]);
      } else if (state === "idle") {
        // blink for 150ms every ~3.5s, flick tail now and then
        const t = (now - stateSince) % 3500;
        const f = (now - stateSince) % 5200;
        show(t > 3350 ? "blink" : f > 4700 ? "sitFlick" : "sit");
      } else if (state === "sleep") {
        show("sleep");
      }

      place();
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    place();
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [on]);

  if (!on) return null;

  return (
    <div
      ref={el}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] will-change-transform"
      style={{ width: WIDTH, height: HEIGHT }}
    >
      {mode === "alert" && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded bg-fg px-1 font-mono text-[10px] font-bold leading-tight text-bg">
          !
        </span>
      )}
      {mode === "sleep" && (
        <span className="cat-z absolute -top-3 right-0 font-mono text-[10px] font-bold text-muted">z</span>
      )}
      <div ref={flipEl} className={mode === "sleep" ? "cat-breathe" : undefined}>
        <Pixels
          rows={CAT[frame]}
          palette={CAT_PALETTE}
          className="block h-auto w-full [filter:drop-shadow(0_1px_0_rgba(0,0,0,0.15))]"
        />
      </div>
    </div>
  );
}
