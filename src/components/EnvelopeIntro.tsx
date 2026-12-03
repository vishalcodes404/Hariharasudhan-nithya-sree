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
      {isOpen && <EnvelopeVideoStage key="envelope-video-stage" onComplete={onComplete} />}
    </AnimatePresence>
  );
}

function EnvelopeVideoStage({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<IntroStage>("idle");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);
  const { startMusic } = useWeddingAudio();

  const triggerWhiteFade = useCallback(() => {
    setStage((prev) => (prev === "fading-white" ? prev : "fading-white"));
  }, []);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    if (stage === "idle" && video.currentTime === 0) {
      video.currentTime = 0.01;
    }
  };

  const handleTapToOpen = async () => {
    if (stage !== "idle") return;
    startMusic();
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
    }, 750);
    return () => window.clearTimeout(timer);
  }, [stage, onComplete]);

  return (
    <motion.div
      key="envelope-intro-overlay"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="maroon-velvet fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
    >
      {/* True edge-to-edge full-screen on mobile; full-height 9:16 portrait on desktop */}
      <div className="relative h-full w-full sm:h-[100dvh] sm:w-auto sm:aspect-[9/16] sm:max-w-full overflow-hidden sm:shadow-[0_0_80px_rgba(0,0,0,0.85)]">
        <video
          ref={videoRef}
          src="/videos/intro-envelope.mp4"
          preload="auto"
          playsInline
          muted
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
          onEnded={triggerWhiteFade}
          className="h-full w-full object-cover"
        />

        {/* Interactive Tap Overlay (clean words only, lower down) */}
        <AnimatePresence>
          {stage === "idle" && (
            <motion.button
              type="button"
              onClick={handleTapToOpen}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.35 } }}
              aria-label="Tap to Open Wedding Invitation"
              className="group absolute inset-0 z-20 flex flex-col items-center justify-end pb-14 sm:pb-16 cursor-pointer focus:outline-none"
            >
              <motion.span
                animate={{ opacity: [0.75, 1, 0.75] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="font-display text-xs sm:text-sm tracking-[0.28em] uppercase text-[#FAF0D7] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-105"
              >
                {WEDDING_CONFIG.intro.tapPrompt}
              </motion.span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Luminous White Fade-In Transition */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === "fading-white" ? 1 : 0 }}
        transition={{ duration: 0.75, ease: "easeInOut" }}
        className="pointer-events-none fixed inset-0 z-50 bg-white"
        aria-hidden="true"
      />
    </motion.div>
  );
}
