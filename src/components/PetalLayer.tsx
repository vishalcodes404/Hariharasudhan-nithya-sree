"use client";

import React, { useEffect, useState } from "react";

interface Petal {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  rotate: number;
  color: string;
  opacity: number;
}

const PETAL_COLORS = [
  "#E98DA4",
  "#F4BCCB",
  "#D65A7B",
  "#F7DF9C",
  "#FFF7EB",
];

// 14 GPU-composited CSS petals for zero main-thread JS overhead
const PETALS: Petal[] = Array.from({ length: 14 }).map((_, i) => ({
  id: i,
  left: (i * 7.1 + (i % 3) * 2.1) % 96,
  size: 11 + (i % 4) * 3,
  duration: 6.2 + (i % 4) * 1.3,
  delay: (i * 0.5) % 6.5,
  drift: (i % 2 === 0 ? 1 : -1) * (20 + (i % 3) * 12),
  rotate: (i * 45) % 360,
  color: PETAL_COLORS[i % PETAL_COLORS.length],
  opacity: i % 3 === 0 ? 0.58 : 0.78,
}));

export function PetalLayer({ active }: { active: boolean }) {
  const [flowing, setFlowing] = useState(false);

  useEffect(() => {
    if (!active) return;
    const startTimer = window.setTimeout(() => setFlowing(true), 0);
    const stopTimer = window.setTimeout(() => setFlowing(false), 15000);
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(stopTimer);
    };
  }, [active]);

  if (!flowing) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal) => (
        <div
          key={petal.id}
          className="petal-fall"
          style={
            {
              left: `${petal.left}%`,
              width: petal.size,
              height: petal.size * 1.25,
              animationDuration: `${petal.duration}s`,
              animationDelay: `${petal.delay}s`,
              "--petal-drift": `${petal.drift}px`,
              "--petal-rot": `${petal.rotate}deg`,
              "--petal-op": petal.opacity,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 24 30" className="w-full h-full">
            <path
              d="M12 2 C20 6, 22 18, 12 28 C2 18, 4 6, 12 2 Z"
              fill={petal.color}
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
