"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WEDDING_CONFIG } from "@/config/wedding";
import { FloralSectionDivider } from "@/components/Ornaments";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function getTimeRemaining(targetIso: string): TimeRemaining {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, completed: false };
}

function CountdownPlaque({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-[#C99E46]/55 bg-[#FAF4E8]/95 px-3 py-4 sm:px-4 sm:py-5 shadow-[0_14px_34px_rgba(20,3,6,0.22)]">
      <div className="relative h-11 sm:h-12 w-full flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
            className="font-display text-3xl sm:text-4xl font-semibold tracking-wider text-[#4A0E17] tabular-nums"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="my-2 h-[1px] w-8 bg-[#C99E46]/60" />
      <span className="font-display text-[10px] tracking-[0.22em] uppercase text-[#946D22] font-semibold">
        {label}
      </span>
    </div>
  );
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining | null>(null);
  const [doorsOpen, setDoorsOpen] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setTimeLeft(getTimeRemaining(WEDDING_CONFIG.muhurthamIso));
    });
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeRemaining(WEDDING_CONFIG.muhurthamIso));
    }, 1000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(timer);
    };
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section id="countdown" className="relative py-12 sm:py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="maroon-velvet relative mx-auto w-full overflow-hidden rounded-2xl border-2 border-[#C99E46] px-5 py-10 text-center shadow-[0_24px_60px_rgba(52,8,15,0.28)]"
        style={{ perspective: "1400px" }}
      >
        {/* Underlying Countdown Content */}
        <motion.div
          animate={doorsOpen ? { opacity: 1, scale: 1 } : { opacity: 0.15, scale: 0.96 }}
          transition={{ duration: 1.4, delay: doorsOpen ? 0.25 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <div
            className="pointer-events-none absolute -inset-2 rounded-xl border border-[#E7CB83]/25"
            aria-hidden="true"
          />

          <span className="font-display text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#E7CB83]">
            Counting Down to the Subha Muhurtham
          </span>
          <h2 className="mt-2 font-display text-xl sm:text-2xl font-semibold tracking-[0.08em] text-[#FAF4E8]">
            14 December 2026 · 6:30 AM IST
          </h2>
          <FloralSectionDivider variant="gold" className="my-5" />

          {timeLeft?.completed ? (
            <div className="py-5">
              <p className="font-script text-3xl sm:text-4xl text-[#E7CB83]">
                The Auspicious Celebration Has Begun!
              </p>
            </div>
          ) : (
            <div className="mx-auto mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3.5">
              <CountdownPlaque value={timeLeft ? pad(timeLeft.days) : "--"} label="Days" />
              <CountdownPlaque value={timeLeft ? pad(timeLeft.hours) : "--"} label="Hours" />
              <CountdownPlaque value={timeLeft ? pad(timeLeft.minutes) : "--"} label="Minutes" />
              <CountdownPlaque value={timeLeft ? pad(timeLeft.seconds) : "--"} label="Seconds" />
            </div>
          )}
        </motion.div>

        {/* Closed Double Doors Overlay (Reference Photo) */}
        <AnimatePresence>
          {!doorsOpen && (
            <div className="absolute inset-0 z-20 flex overflow-hidden rounded-2xl">
              {/* Left Maroon Door Panel */}
              <motion.div
                initial={{ rotateY: 0, x: "0%" }}
                exit={{ rotateY: -105, x: "-100%", opacity: 0 }}
                transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left center" }}
                className="relative h-full w-1/2 border-r-[1.5px] border-[#C99E46] bg-gradient-to-br from-[#5B131D] via-[#4A0E17] to-[#34080F] p-3 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]"
              >
                <div className="h-full w-full rounded-xl border border-[#C99E46]/45" />
              </motion.div>

              {/* Right Maroon Door Panel */}
              <motion.div
                initial={{ rotateY: 0, x: "0%" }}
                exit={{ rotateY: 105, x: "100%", opacity: 0 }}
                transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "right center" }}
                className="relative h-full w-1/2 border-l-[1.5px] border-[#C99E46] bg-gradient-to-bl from-[#5B131D] via-[#4A0E17] to-[#34080F] p-3 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]"
              >
                <div className="h-full w-full rounded-xl border border-[#C99E46]/45" />
              </motion.div>

              {/* Center Om / OPEN Medallion Button */}
              <motion.button
                type="button"
                onClick={() => setDoorsOpen(true)}
                initial={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.78, opacity: 0 }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                aria-label="Open wedding countdown"
                className="absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 flex h-36 w-36 items-center justify-center rounded-full bg-[#C99E46]/45 shadow-[0_0_45px_rgba(231,203,131,0.45)] cursor-pointer focus:outline-none"
              >
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[#E7CB83] bg-[radial-gradient(circle_at_35%_30%,#FFFDF7_0%,#F6EBD5_100%)] shadow-inner">
                  <span className="text-3xl leading-none text-[#7E1F2A] font-serif">
                    ॐ
                  </span>
                  <span className="mt-1.5 font-display text-xs font-bold tracking-[0.24em] uppercase text-[#7E1F2A]">
                    OPEN
                  </span>
                </div>
              </motion.button>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
