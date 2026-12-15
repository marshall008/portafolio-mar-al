"use client";

import { useEffect, useRef } from "react";
import LogoMark from "./LogoMark";

/**
 * The monogram, large and glowing, that tilts in 3D toward the pointer
 * (and floats gently on touch devices, where there is no pointer).
 */
export default function HeroLogo({ className = "" }: { className?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const t0 = performance.now();

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });

    const loop = (now: number) => {
      if (!fine) {
        const t = (now - t0) / 1000;
        tx = Math.sin(t * 0.6) * 0.6;
        ty = Math.cos(t * 0.5) * 0.4;
      }
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      el.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 16}deg) translateZ(0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={stage} className={className} style={{ perspective: "900px" }} aria-hidden="true">
      <div
        ref={card}
        className="will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <LogoMark
          variant="color"
          className="block h-full w-full drop-shadow-[0_0_50px_rgba(238,124,127,0.5)]"
        />
      </div>
    </div>
  );
}
