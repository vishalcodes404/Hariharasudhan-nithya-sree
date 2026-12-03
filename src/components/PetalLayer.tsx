"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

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

// 16 GPU-friendly petals for smooth 60fps flow on mobile and desktop
const PETALS: Petal[] = Array.from({ length: 16 }).map((_, i) => ({
  id: i,
  left: (i * 6.3 + (i % 3) * 2.1) % 96,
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

  return (
    <AnimatePresence>
      {flowing && (
        <motion.div
          key="flower-flow-15s"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
          aria-hidden="true"
        >
          {PETALS.map((petal) => (
            <motion.div
              key={petal.id}
              initial={{
                y: -40,
                x: 0,
                rotate: petal.rotate,
                opacity: 0,
              }}
              animate={{
                y: ["0vh", "105vh"],
                x: [0, petal.drift, -petal.drift * 0.5, petal.drift * 0.3],
                rotate: [petal.rotate, petal.rotate + 200, petal.rotate + 380],
                opacity: [0, petal.opacity, petal.opacity, 0],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                position: "absolute",
                left: `${petal.left}%`,
                width: petal.size,
                height: petal.size * 1.25,
                willChange: "transform, opacity",
              }}
            >
              <svg viewBox="0 0 24 30" className="w-full h-full">
                <path
                  d="M12 2 C20 6, 22 18, 12 28 C2 18, 4 6, 12 2 Z"
                  fill={petal.color}
                />
              </svg>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
