"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WEDDING_CONFIG } from "@/config/wedding";
import { useWeddingAudio } from "./WeddingAudio";

type IntroStage = "idle" | "playing" | "fading-white";

interface EnvelopeIntroProps {
  isOpen: boolean;
  onComplete: () => void;
}

export function EnvelopeIntro({ isOpen, onComplete }: EnvelopeIntroProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <EnvelopeVideoStage key="envelope-video-stage" onComplete={onComplete} />
      )}
    </AnimatePresence>
  );
}

function EnvelopeVideoStage({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<IntroStage>("idle");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);
  const { unlockMusic } = useWeddingAudio();

  const triggerWhiteFade = useCallback(() => {
    setStage((prev) => (prev === "fading-white" ? prev : "fading-white"));
  }, []);

  const handleTapToOpen = async () => {
    if (stage !== "idle") return;
    unlockMusic();
    setStage("playing");

    const video = videoRef.current;
    if (!video) {
      triggerWhiteFade();
      return;
    }

    try {
      video.currentTime = 0;
      await video.play();
    } catch {
      window.setTimeout(triggerWhiteFade, 400);
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || stage !== "playing") return;
    if (video.duration && video.currentTime >= video.duration - 0.75) {
      triggerWhiteFade();
    }
  };

  useEffect(() => {
    if (stage !== "fading-white" || completedRef.current) return;
    const timer = window.setTimeout(() => {
      completedRef.current = true;
      onComplete();
    }, 650);
    return () => window.clearTimeout(timer);
  }, [stage, onComplete]);

  return (
    <motion.div
      key="envelope-intro-overlay"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="safari-full-bleed z-50 flex items-center justify-center overflow-hidden bg-[#EFE7D8] touch-none select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
    >
      {/* Edge-to-edge full-viewport on mobile; crisp 9:16 portrait on desktop */}
      <div className="relative h-full w-full sm:h-[100dvh] sm:w-auto sm:aspect-[9/16] sm:max-w-full overflow-hidden sm:shadow-[0_0_80px_rgba(74,14,23,0.18)]">
        {/* Instant 0ms poster image underneath so mobile & Safari never flash blank */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/intro-poster.jpg"
          alt="Ivory pearl wedding invitation envelope with gold wax seal"
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <video
          ref={videoRef}
          src="/videos/intro-envelope.mp4"
          poster="/images/intro-poster.jpg"
          preload="auto"
          playsInline
          muted
          onTimeUpdate={handleTimeUpdate}
          onEnded={triggerWhiteFade}
          className={`relative z-10 h-full w-full object-cover transition-opacity duration-150 ${
            stage === "idle" ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Interactive Tap Overlay */}
        <AnimatePresence>
          {stage === "idle" && (
            <motion.button
              type="button"
              onClick={handleTapToOpen}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              aria-label="Tap to Open Wedding Invitation"
              className="group absolute inset-0 z-20 flex flex-col items-center justify-end pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+3.75rem))] sm:pb-12 cursor-pointer focus:outline-none"
            >
              <span className="rounded-full border border-[#C99E46]/55 bg-[#FAF4E8]/82 px-5 py-2 font-display text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#4A0E17] shadow-[0_6px_24px_rgba(74,14,23,0.14)] backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 animate-pulse">
                {WEDDING_CONFIG.intro.tapPrompt}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Luminous White Fade-In Transition */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === "fading-white" ? 1 : 0 }}
        transition={{ duration: 0.65, ease: "easeInOut" }}
        className="pointer-events-none fixed inset-0 z-50 bg-white"
        aria-hidden="true"
      />
    </motion.div>
  );
}
