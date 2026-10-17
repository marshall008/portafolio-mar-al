"use client";

import { useEffect, useRef } from "react";

/**
 * Moves its content slightly against the scroll direction so neighbouring
 * items drift at different speeds. Desktop only, off for reduced motion.
 */
export default function ParallaxItem({
  children,
  speed,
  className = "",
}: {
  children: React.ReactNode;
  speed: number;
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (speed === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const box = outer.current;
      const content = inner.current;
      if (!box || !content) return;

      if (window.innerWidth < 768) {
        content.style.transform = "";
        return;
      }
      const rect = box.getBoundingClientRect();
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
      content.style.transform = `translate3d(0, ${(-offset * speed).toFixed(1)}px, 0)`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed]);

  return (
    <div ref={outer} className={className}>
      <div ref={inner} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
