"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { WEDDING_CONFIG } from "@/config/wedding";
import { FloralSectionDivider } from "@/components/Ornaments";

interface PortraitCardProps {
  roleLabel: string;
  name: string;
  qualification: string;
  bio: string;
  imageSrc: string;
  imageAlt: string;
  delay?: number;
}

function OrnamentalPortraitCard({
  roleLabel,
  name,
  qualification,
  bio,
  imageSrc,
  imageAlt,
  delay = 0,
}: PortraitCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col items-center text-center"
    >
      {/* Cusped Indian Arch Ornamental Frame */}
      <div className="relative w-full max-w-[330px] aspect-[3/4] p-3">
        {/* Outer Gold Filigree Arch Border */}
        <div className="relative h-full w-full overflow-hidden rounded-t-[150px] rounded-b-2xl border-2 border-[#C99E46] bg-[#EFE3CE] p-2 shadow-[0_20px_50px_rgba(74,14,23,0.16)]">
          <div className="relative h-full w-full overflow-hidden rounded-t-[140px] rounded-b-xl border border-[#4A0E17]/25 bg-[radial-gradient(circle_at_50%_38%,#FFFDF8_0%,#F6EAD4_65%,#E9D3B0_100%)]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 768px) 90vw, 330px"
              className="object-contain object-bottom pt-6 pb-2 px-4 transition-transform duration-700 ease-out group-hover:scale-105 drop-shadow-[0_14px_18px_rgba(74,14,23,0.22)]"
            />
          </div>
        </div>

        {/* Ornamental Floral Top Crown Badge */}
        <div className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 rounded-full border border-[#C99E46] bg-[#FAF4E8] px-4 py-1 shadow-md">
          <span className="font-display text-[10px] tracking-[0.28em] uppercase text-[#6E1A27] font-semibold">
            {roleLabel}
          </span>
        </div>
      </div>

      {/* Identity Details */}
      <div className="mt-5 max-w-xs space-y-1.5">
        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[0.06em] text-[#4A0E17]">
          {name}
        </h3>
        <p className="font-serif text-base sm:text-lg font-semibold tracking-wide text-[#946D22]">
          {qualification}
        </p>
        <p className="pt-1 font-serif italic text-base leading-relaxed text-[#5F3D40]">
          {bio}
        </p>
      </div>
    </motion.article>
  );
}

export function CoupleSection() {
  const { couple } = WEDDING_CONFIG;

  return (
    <section id="couple" className="relative py-10 sm:py-14 px-4">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="text-center mb-8 sm:mb-10"
        >
          <span className="font-display text-xs tracking-[0.3em] uppercase text-[#946D22]">
            Two Souls, One Sacred Bond
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-[0.08em] text-[#4A0E17]">
            Meet the Couple
          </h2>
          <FloralSectionDivider variant="gold" />
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-10 lg:gap-16 relative">
          <OrnamentalPortraitCard
            roleLabel="The Groom"
            name={couple.groomName}
            qualification={couple.groomQualification}
            bio={couple.groomBio}
            imageSrc={couple.groomPhoto}
            imageAlt={`Portrait of ${couple.groomName}`}
            delay={0.1}
          />

          {/* Center Ornamental Ampersand on Desktop */}
          <div className="hidden md:flex pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 z-10 h-16 w-16 items-center justify-center rounded-full border border-[#C99E46] bg-[#FAF4E8] shadow-lg">
            <span className="font-script text-4xl text-[#6E1A27]">&amp;</span>
          </div>

          <OrnamentalPortraitCard
            roleLabel="The Bride"
            name={couple.brideName}
            qualification={couple.brideQualification}
            bio={couple.brideBio}
            imageSrc={couple.bridePhoto}
            imageAlt={`Portrait of ${couple.brideName}`}
            delay={0.25}
          />
        </div>
      </div>
    </section>
  );
}
