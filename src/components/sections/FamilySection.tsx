"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING_CONFIG } from "@/config/wedding";
import {
  AuspiciousEmblem,
  CornerFiligree,
  FloralSectionDivider,
} from "@/components/Ornaments";

export function FamilySection() {
  const { groomParents, brideParents, invitationText } = WEDDING_CONFIG.families;

  return (
    <section id="families" className="relative py-16 sm:py-24 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-4xl rounded-2xl border border-[#C99E46]/55 bg-[#FFFDF8]/90 p-7 sm:p-12 md:p-16 shadow-[0_24px_60px_rgba(74,14,23,0.08)]"
      >
        {/* Inner Double Ornamental Border */}
        <div
          className="pointer-events-none absolute inset-3 rounded-xl border border-[#C99E46]/30"
          aria-hidden="true"
        />
        <CornerFiligree position="top-left" className="absolute left-3 top-3" />
        <CornerFiligree position="top-right" className="absolute right-3 top-3" />
        <CornerFiligree position="bottom-left" className="absolute bottom-3 left-3" />
        <CornerFiligree position="bottom-right" className="absolute bottom-3 right-3" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <AuspiciousEmblem className="h-14 w-14 mb-3" />
          <span className="font-display text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#946D22]">
            Family Invitation
          </span>
          <h2 className="mt-2 font-script text-3xl sm:text-4xl text-[#4A0E17]">
            With the Blessings of Our Elders
          </h2>

          <FloralSectionDivider variant="maroon" className="my-6" />

          <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 mt-2">
            {/* Groom's Parents */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="flex flex-col items-center rounded-xl border border-[#C99E46]/30 bg-[#FAF4E8]/75 px-6 py-7"
            >
              <span className="font-display text-[11px] tracking-[0.24em] uppercase text-[#946D22] font-semibold">
                {groomParents.label}
              </span>
              <div className="mt-3 space-y-1.5 font-serif text-xl sm:text-2xl font-medium text-[#4A0E17]">
                <p>{groomParents.father}</p>
                <p className="font-script text-2xl text-[#C99E46] leading-none">&amp;</p>
                <p>{groomParents.mother}</p>
              </div>
              <p className="mt-3 font-serif italic text-sm text-[#6F4B4F]">
                Proudly welcoming you for their son {WEDDING_CONFIG.couple.groomShort}
              </p>
            </motion.div>

            {/* Bride's Parents */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="flex flex-col items-center rounded-xl border border-[#C99E46]/30 bg-[#FAF4E8]/75 px-6 py-7"
            >
              <span className="font-display text-[11px] tracking-[0.24em] uppercase text-[#946D22] font-semibold">
                {brideParents.label}
              </span>
              <div className="mt-3 space-y-1.5 font-serif text-xl sm:text-2xl font-medium text-[#4A0E17]">
                <p>{brideParents.father}</p>
                <p className="font-script text-2xl text-[#C99E46] leading-none">&amp;</p>
                <p>{brideParents.mother}</p>
              </div>
              <p className="mt-3 font-serif italic text-sm text-[#6F4B4F]">
                Proudly welcoming you for their daughter {WEDDING_CONFIG.couple.brideShort}
              </p>
            </motion.div>
          </div>

          <FloralSectionDivider variant="gold" className="my-7" />

          <p className="max-w-2xl font-serif italic text-xl sm:text-2xl leading-relaxed text-[#4A0E17]">
            &ldquo;{invitationText}&rdquo;
          </p>
        </div>
      </motion.div>
    </section>
  );
}
