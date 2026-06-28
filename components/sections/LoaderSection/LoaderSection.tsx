"use client";

import { useEffect, useState } from "react";

const LOADER_CHARS = ["T", "A", "N", "D", "E", "M", " ", "C", "A", "R"] as const;
const RED_INDICES = new Set([5, 6, 7]);

export const LoaderSection = () => {
  const [percent, setPercent] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let pct = 0;
    const interval = setInterval(() => {
      pct += Math.random() * 15;
      if (pct > 100) pct = 100;
      setPercent(Math.floor(pct));
      if (pct === 100) {
        clearInterval(interval);
        setTimeout(() => setHidden(true), 400);
      }
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9997] flex flex-col items-center justify-center gap-5 bg-black transition-all duration-700 ${
        hidden ? "pointer-events-none invisible opacity-0" : "opacity-100"
      }`}
      aria-hidden={hidden}
    >
      <div className="overflow-hidden font-head text-5xl font-black uppercase tracking-widest">
        {LOADER_CHARS.map((char, i) => (
          <span
            key={`${char}-${i}`}
            className={`inline-block animate-loader-char ${RED_INDICES.has(i) ? "text-red" : "text-white"}`}
            style={{ animationDelay: `${0.05 + i * 0.05}s` }}
          >
            {char}
          </span>
        ))}
      </div>
      <div className="h-px w-[200px] overflow-hidden bg-white/10">
        <div className="h-full animate-load-bar bg-red" />
      </div>
      <div className="font-head text-xs font-semibold tracking-[0.2em] text-white">
        {percent}%
      </div>
    </div>
  );
};
