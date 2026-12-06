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

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative safari-hero-min-h w-full flex flex-col items-center justify-center overflow-hidden bg-[#FAF4E8] pt-[max(2.5rem,env(safe-area-inset-top))] pb-[max(2.5rem,env(safe-area-inset-bottom))]"
    >
      {/* Parallax Traditional Mandap Courtyard Artwork (Video 1 Aesthetic) */}
      <motion.div
        style={{ y: bgY, willChange: "transform" }}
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
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(250,244,232,0.92)_0%,rgba(250,244,232,0.72)_38%,rgba(250,244,232,0.18)_75%,rgba(74,14,23,0.18)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF4E8] via-[#FAF4E8]/60 to-transparent" />
      </motion.div>

      {/* Swaying Hanging Floral Garlands */}
      <HangingFloralGarlands />

      {/* Hero Invitation Typography — immediately painted at opacity: 1 for fast LCP */}
      <motion.div
        style={{ y: textY, willChange: "transform" }}
        className="relative z-20 mx-auto flex max-w-3xl flex-col items-center px-5 text-center"
      >
        <div className="mb-3 rounded-full bg-[#FAF4E8]/80 p-2 shadow-sm ring-1 ring-[#C99E46]/35">
          <AuspiciousEmblem className="h-14 w-14 sm:h-16 sm:w-16" />
        </div>

        <p className="font-display text-xs sm:text-sm tracking-[0.32em] uppercase text-[#6E1A27] font-semibold">
          THE WEDDING CELEBRATION
        </p>

        <div className="my-3.5 h-[1px] w-32 bg-gradient-to-r from-transparent via-[#C99E46] to-transparent" />

        <h1 className="flex flex-col items-center gap-1 sm:gap-2">
          <span className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.07em] text-[#4A0E17] drop-shadow-[0_2px_10px_rgba(250,244,232,0.9)]">
            {WEDDING_CONFIG.couple.groomName}
          </span>
          <span className="font-script text-4xl text-[#C99E46] leading-none my-1">
            &amp;
          </span>
          <span className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.07em] text-[#4A0E17] drop-shadow-[0_2px_10px_rgba(250,244,232,0.9)]">
            {WEDDING_CONFIG.couple.brideName}
          </span>
        </h1>

        <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#C99E46]/60 bg-[#FAF4E8]/92 px-6 py-2.5 shadow-[0_6px_22px_rgba(74,14,23,0.1)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D65A7B]" />
          <span className="font-display text-sm tracking-[0.22em] font-semibold text-[#4A0E17]">
            {WEDDING_CONFIG.dateDisplay}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#D65A7B]" />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-display tracking-[0.16em] uppercase text-[#4A0E17]">
          <span className="rounded-full border border-[#C99E46]/45 bg-[#FAF4E8]/85 px-3.5 py-1">
            {WEDDING_CONFIG.receptionSummary}
          </span>
          <span className="rounded-full border border-[#C99E46]/45 bg-[#FAF4E8]/85 px-3.5 py-1">
            {WEDDING_CONFIG.weddingSummary}
          </span>
        </div>

        <p className="mt-4 font-serif italic text-base sm:text-lg text-[#5F3D40]">
          Aarav Wedding Hall · Coimbatore, Tamil Nadu
        </p>
      </motion.div>

      {/* Scroll Down Prompt */}
      <motion.a
        href="#couple"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-20 mt-8 inline-flex flex-col items-center gap-1 text-[#4A0E17]/80 hover:text-[#4A0E17] transition"
      >
        <span className="font-display text-[10px] tracking-[0.25em] uppercase">
          Scroll to Read Invitation
        </span>
        <ChevronDown className="h-4 w-4 text-[#946D22]" />
      </motion.a>
    </section>
  );
}
