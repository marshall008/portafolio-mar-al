"use client";

import { useEffect, useState } from "react";

export default function PillarRotator({ lead, words }: { lead: string; words: string[] }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (words.length < 2) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setVisible(true);
      }, 350);
    }, 2400);

    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <p className="font-display font-black uppercase text-[length:clamp(2rem,6vw,5.5rem)] leading-[0.95]">
      <span className="block">{lead}</span>
      <span
        className={`block text-primary transition-all duration-300 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
        aria-live="polite"
      >
        {words[index]}
      </span>
    </p>
  );
}
