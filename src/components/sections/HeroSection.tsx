"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { AuspiciousEmblem, HangingFloralGarlands } from "@/components/Ornaments";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#FAF4E8] pt-10 pb-10"
    >
      {/* Parallax Traditional Mandap Courtyard Artwork (Video 1 Aesthetic) */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Image
          src="/images/mandap-hero.jpg"
          alt="Traditional South Indian floral wedding mandap courtyard"
          fill
          priority
          sizes="(max-width: 640px) 100vw, 460px"
          className="object-cover object-center opacity-95"
        />
        {/* Soft ivory luminous veil in the upper-middle sky space for regal legibility */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(250,244,232,0.92)_0%,rgba(250,244,232,0.72)_38%,rgba(250,244,232,0.18)_75%,rgba(74,14,23,0.18)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FAF4E8] via-[#FAF4E8]/60 to-transparent" />
      </motion.div>

      {/* Swaying Hanging Floral Garlands */}
      <HangingFloralGarlands />

      {/* Hero Invitation Typography */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 mx-auto flex max-w-3xl flex-col items-center px-5 text-center"
      >
        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 rounded-full bg-[#FAF4E8]/80 p-2 shadow-sm ring-1 ring-[#C99E46]/35 backdrop-blur-xs"
        >
          <AuspiciousEmblem className="h-14 w-14 sm:h-16 sm:w-16" />
        </motion.div>

        <motion.p
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="font-display text-xs sm:text-sm tracking-[0.34em] uppercase text-[#6E1A27] font-semibold"
        >
          THE WEDDING CELEBRATION
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="my-4 h-[1px] w-32 bg-gradient-to-r from-transparent via-[#C99E46] to-transparent"
        />

        <motion.h1
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-1 sm:gap-2"
        >
          <span className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[0.07em] text-[#4A0E17] drop-shadow-[0_2px_10px_rgba(250,244,232,0.9)]">
            {WEDDING_CONFIG.couple.groomName}
          </span>
          <span className="font-script text-4xl sm:text-5xl text-[#C99E46] leading-none my-1">
            &amp;
          </span>
          <span className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[0.07em] text-[#4A0E17] drop-shadow-[0_2px_10px_rgba(250,244,232,0.9)]">
            {WEDDING_CONFIG.couple.brideName}
          </span>
        </motion.h1>

        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#C99E46]/60 bg-[#FAF4E8]/90 px-6 py-2.5 shadow-[0_6px_22px_rgba(74,14,23,0.1)] backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#D65A7B]" />
          <span className="font-display text-sm sm:text-base tracking-[0.26em] font-semibold text-[#4A0E17]">
            {WEDDING_CONFIG.dateDisplay}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#D65A7B]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-4 font-serif italic text-base sm:text-lg text-[#5F3D40]"
        >
          Aarav Wedding Hall · Coimbatore, Tamil Nadu
        </motion.p>
      </motion.div>

      {/* Scroll Down Prompt */}
      <motion.a
        href="#families"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 1.1, duration: 0.7 },
          y: { delay: 1.2, duration: 2.2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative z-20 mt-10 inline-flex flex-col items-center gap-1 text-[#4A0E17]/80 hover:text-[#4A0E17] transition"
      >
        <span className="font-display text-[10px] tracking-[0.25em] uppercase">
          Scroll to Read Invitation
        </span>
        <ChevronDown className="h-4 w-4 text-[#946D22]" />
      </motion.a>
    </section>
  );
}
