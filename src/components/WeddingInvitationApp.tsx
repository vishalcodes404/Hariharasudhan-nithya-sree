"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MotionConfig } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { EnvelopeIntro } from "@/components/EnvelopeIntro";
import { PetalLayer } from "@/components/PetalLayer";
import { useWeddingAudio, WeddingAudioProvider } from "@/components/WeddingAudio";
import { HeroSection } from "@/components/sections/HeroSection";
import { CoupleSection } from "@/components/sections/CoupleSection";

const CountdownSection = dynamic(
  () => import("@/components/sections/CountdownSection").then((m) => m.CountdownSection),
  { ssr: true }
);
const EventsSection = dynamic(
  () => import("@/components/sections/EventsSection").then((m) => m.EventsSection),
  { ssr: true }
);
const VenueSection = dynamic(
  () => import("@/components/sections/VenueSection").then((m) => m.VenueSection),
  { ssr: true }
);
const ClosingSection = dynamic(
  () => import("@/components/sections/ClosingSection").then((m) => m.ClosingSection),
  { ssr: true }
);

function FloatingAudioButton({ hidden }: { hidden: boolean }) {
  const { isPlaying, toggleMusic } = useWeddingAudio();
  if (hidden) return null;

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={isPlaying ? "Mute wedding music" : "Play wedding music"}
      title={isPlaying ? "Mute wedding song" : "Play wedding song"}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition ${
        isPlaying
          ? "border-[#C99E46] bg-[#4A0E17]/90 text-[#F4E6CA]"
          : "border-[#C99E46]/55 bg-[#FAF4E8]/90 text-[#4A0E17] hover:bg-[#F2E6D0]"
      }`}
    >
      {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
    </button>
  );
}

export function WeddingInvitationApp() {
  const [introOpen, setIntroOpen] = useState(true);

  useEffect(() => {
    document.body.style.overflow = introOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [introOpen]);

  const handleIntroComplete = useCallback(() => {
    setIntroOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <WeddingAudioProvider>
        {/* Full-screen on mobile; mobile-proportioned invitation frame on laptop/desktop */}
        <div className="min-h-[100dvh] w-full bg-[#EADBC2] flex justify-center overflow-x-hidden">
          <div className="paper-texture relative min-h-[100dvh] w-full sm:max-w-[460px] sm:shadow-[0_0_80px_rgba(74,14,23,0.18)] overflow-x-hidden">
            <EnvelopeIntro
              isOpen={introOpen}
              onComplete={handleIntroComplete}
            />

            <FloatingAudioButton hidden={introOpen} />

            <PetalLayer active={!introOpen} />

            <main className="relative z-20">
              <HeroSection />
              <CoupleSection />
              <CountdownSection />
              <EventsSection />
              <VenueSection />
              <ClosingSection />
            </main>
          </div>
        </div>
      </WeddingAudioProvider>
    </MotionConfig>
  );
}
