"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MailOpen, Volume2, VolumeX } from "lucide-react";
import { useWeddingAudio } from "./WeddingAudio";

const NAV_ITEMS = [
  { label: "Families", href: "#families" },
  { label: "Couple", href: "#couple" },
  { label: "Countdown", href: "#countdown" },
  { label: "Events", href: "#events" },
  { label: "Venue", href: "#venue" },
  { label: "Gallery", href: "#gallery" },
  { label: "RSVP", href: "#rsvp" },
];

export function FloatingNav({
  onReplayIntro,
  introVisible,
}: {
  onReplayIntro: () => void;
  introVisible: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const { isPlaying, toggleMusic } = useWeddingAudio();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (introVisible) return null;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3 sm:pt-4 pointer-events-none"
    >
      <nav
        aria-label="Wedding sections navigation"
        className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-5 rounded-full border px-3 sm:px-5 py-2 transition-all duration-300 max-w-4xl w-full ${
          scrolled
            ? "border-[#C99E46]/45 bg-[#FAF4E8]/92 shadow-[0_10px_30px_rgba(74,14,23,0.12)] backdrop-blur-md"
            : "border-[#C99E46]/30 bg-[#FAF4E8]/80 shadow-sm backdrop-blur-sm"
        }`}
      >
        <a
          href="#hero"
          className="font-script text-xl sm:text-2xl text-[#4A0E17] px-1 shrink-0"
          title="Back to top"
        >
          H <span className="text-[#C99E46]">&amp;</span> N
        </a>

        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display text-[11px] tracking-[0.18em] uppercase text-[#4A0E17]/85 hover:text-[#946D22] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Compact mobile quick jump */}
        <div className="flex md:hidden items-center gap-3 overflow-x-auto no-scrollbar px-1">
          {["#couple", "#events", "#venue", "#gallery", "#rsvp"].map((href) => (
            <a
              key={href}
              href={href}
              className="font-display text-[10px] tracking-[0.14em] uppercase text-[#4A0E17]/85 whitespace-nowrap"
            >
              {href.replace("#", "")}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isPlaying ? "Mute wedding music" : "Play wedding music"}
            title={isPlaying ? "Mute ambiance" : "Play traditional ambiance"}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
              isPlaying
                ? "border-[#C99E46] bg-[#4A0E17] text-[#F4E6CA]"
                : "border-[#C99E46]/45 bg-[#FAF4E8] text-[#4A0E17] hover:bg-[#F2E6D0]"
            }`}
          >
            {isPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            aria-label="Replay envelope intro"
            title="Replay Envelope Invitation"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#C99E46]/45 bg-[#FAF4E8] px-2.5 text-[#4A0E17] transition hover:border-[#C99E46] hover:bg-[#F2E6D0]"
          >
            <MailOpen className="h-3.5 w-3.5 text-[#946D22]" />
            <span className="hidden sm:inline font-display text-[10px] tracking-[0.15em] uppercase">
              Envelope
            </span>
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
