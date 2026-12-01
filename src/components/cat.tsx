"use client";

import { useEffect, useRef, useState } from "react";
import { CAT, CAT_PALETTE, Pixels } from "./pixel";

// A little pixel cat that lives in the top-left corner and chases your cursor.
// It sits when it catches up and falls asleep if you stop moving.
// Turn it on/off with the cat button in the navbar (saved in localStorage).

const SIZE = 36; // rendered px width
const SPEED = 11; // px per tick
const TICK = 90; // ms

export const CAT_KEY = "cat-enabled";
export const CAT_EVENT = "cat-toggle";

export function catEnabled() {
  if (typeof window === "undefined") return true;
  return localStorage.getItem(CAT_KEY) !== "off";
}

export default function Cat() {
  const [on, setOn] = useState(false);
  const [pos, setPos] = useState({ x: 24, y: 14 });
  const [frame, setFrame] = useState<keyof typeof CAT>("sit");
  const [flip, setFlip] = useState(false);
  const target = useRef({ x: 24, y: 14 });
  const cur = useRef({ x: 24, y: 14 });
  const lastMove = useRef(0);
  const step = useRef(0);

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
    lastMove.current = Date.now();

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX - SIZE / 2, y: e.clientY - SIZE };
      lastMove.current = Date.now();
    };
    window.addEventListener("mousemove", onMove);

    const t = setInterval(() => {
      const c = cur.current;
      const dx = target.current.x - c.x;
      const dy = target.current.y - c.y;
      const dist = Math.hypot(dx, dy);

      if (reduce || dist < SPEED * 1.5) {
        setFrame(Date.now() - lastMove.current > 6000 ? "sleep" : "sit");
        return;
      }
      cur.current = { x: c.x + (dx / dist) * SPEED, y: c.y + (dy / dist) * SPEED };
      setPos(cur.current);
      if (Math.abs(dx) > 2) setFlip(dx < 0);
      step.current++;
      setFrame(step.current % 2 ? "run1" : "run2");
    }, TICK);

    return () => {
      window.removeEventListener("mousemove", onMove);
      clearInterval(t);
    };
  }, [on]);

  if (!on) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60]"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, width: SIZE }}
    >
      {frame === "sleep" && (
        <span className="absolute -top-3 right-0 font-mono text-[10px] font-bold text-muted animate-pulse">z z</span>
      )}
      <div style={{ transform: flip ? "scaleX(-1)" : undefined }}>
        <Pixels rows={CAT[frame]} palette={CAT_PALETTE} className="w-full drop-shadow-sm" />
      </div>
    </div>
  );
}
