"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cursor that trails the pointer with a little inertia and inverts the colors
 * underneath it. Grows over links/buttons, and turns into a solid accent bubble
 * with a label over elements that declare `data-cursor="Label"`. Only mounts for fine pointers (mouse).
 */
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState<"idle" | "link" | "label">("idle");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    let x = -100;
    let y = -100;
    let cx = x;
    let cy = y;
    let frame = 0;

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as Element | null)?.closest<HTMLElement>(
        "[data-cursor], a, button, input, select, textarea, label"
      );
      const text = target?.dataset.cursor;
      if (text) {
        setLabel(text);
        setMode("label");
      } else if (target) {
        setLabel("");
        setMode("link");
      } else {
        setLabel("");
        setMode("idle");
      }
    };

    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", move);
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  const size = mode === "label" ? 92 : mode === "link" ? 44 : 14;

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[9999] ${
        mode === "label" ? "" : "mix-blend-difference"
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-full transition-[width,height,background-color] duration-300 ease-out ${
          mode === "label" ? "bg-primary text-on-primary" : "bg-white text-black"
        }`}
        style={{ width: size, height: size }}
      >
        {mode === "label" && (
          <span className="font-label text-[11px] font-bold uppercase tracking-wider">{label}</span>
        )}
      </div>
    </div>
  );
}
