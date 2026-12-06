"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING_CONFIG } from "@/config/wedding";
import { AuspiciousEmblem, FloralSectionDivider } from "@/components/Ornaments";

export function ClosingSection() {
  const { closing } = WEDDING_CONFIG;

  return (
    <footer className="relative mt-8 overflow-hidden bg-[#3B0911] px-5 pt-16 pb-[max(4rem,calc(env(safe-area-inset-bottom)+3rem))] text-center text-[#FAF4E8]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C99E46] to-transparent"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.48 }}
        className="relative z-10 mx-auto flex flex-col items-center"
      >
        <AuspiciousEmblem className="h-16 w-16 mb-5" />

        <p className="font-serif italic text-2xl leading-relaxed text-[#FAF4E8]">
          &ldquo;{closing.quote}&rdquo;
        </p>

        <FloralSectionDivider variant="gold" className="my-7" />

        <p className="font-script text-3xl text-[#E7CB83]">
          {closing.signOff}
        </p>

        <h2 className="mt-2 font-display text-xl sm:text-2xl font-semibold tracking-[0.09em] text-[#FAF4E8]">
          {closing.coupleNames}
        </h2>

        <p className="mt-6 font-serif text-base tracking-wide text-[#EBD9BD]">
          {closing.compliments}
        </p>

        <p className="mt-8 font-sans text-[11px] tracking-[0.2em] uppercase text-[#EBD9BD]/55">
          14 December 2026 · Coimbatore, India
        </p>
      </motion.div>
    </footer>
  );
}
