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
      className={`fixed bottom-[max(1.25rem,calc(env(safe-area-inset-bottom)+0.75rem))] right-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition ${
        isPlaying
          ? "border-[#C99E46] bg-[#4A0E17]/90 text-[#F4E6CA]"
          : "border-[#C99E46]/55 bg-[#FAF4E8]/90 text-[#4A0E17] hover:bg-[#F2E6D0]"
      }`}
    >
      {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
    </button>
  );
}

function WeddingInvitationContent() {
  const [introOpen, setIntroOpen] = useState(true);
  const { startMusic } = useWeddingAudio();

  // Keep Safari top/bottom chrome & document background pure black during intro, ivory on main page
  useEffect(() => {
    const bgColor = introOpen ? "#000000" : "#FAF4E8";
    document.documentElement.style.backgroundColor = bgColor;
    document.body.style.backgroundColor = bgColor;

    let themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!themeMeta) {
      themeMeta = document.createElement("meta");
      themeMeta.name = "theme-color";
      document.head.appendChild(themeMeta);
    }
    themeMeta.content = bgColor;
  }, [introOpen]);

  const handleIntroComplete = useCallback(() => {
    setIntroOpen(false);
    startMusic();
  }, [startMusic]);

  return (
    <>
      <EnvelopeIntro
        isOpen={introOpen}
        onComplete={handleIntroComplete}
      />

      <FloatingAudioButton hidden={introOpen} />

      <PetalLayer active={!introOpen} />

      <div
        className={
          introOpen
            ? "fixed inset-0 overflow-hidden bg-black flex justify-center"
            : "safari-app-min-h w-full bg-[#EADBC2] flex justify-center overflow-x-clip"
        }
        aria-hidden={introOpen}
      >
        <div className="paper-texture relative safari-app-min-h w-full sm:max-w-[460px] sm:shadow-[0_0_80px_rgba(74,14,23,0.18)] overflow-x-clip">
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
    </>
  );
}

export function WeddingInvitationApp() {
  return (
    <MotionConfig reducedMotion="user">
      <WeddingAudioProvider>
        <WeddingInvitationContent />
      </WeddingAudioProvider>
    </MotionConfig>
  );
}
