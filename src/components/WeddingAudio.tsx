"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface AudioContextValue {
  isPlaying: boolean;
  startMusic: () => void;
  toggleMusic: () => void;
}

const WeddingAudioContext = createContext<AudioContextValue>({
  isPlaying: false,
  startMusic: () => {},
  toggleMusic: () => {},
});

export function useWeddingAudio() {
  return useContext(WeddingAudioContext);
}

export function WeddingAudioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.85;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setIsPlaying(true);
    }
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      startMusic();
    }
  }, [startMusic]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  return (
    <WeddingAudioContext.Provider value={{ isPlaying, startMusic, toggleMusic }}>
      <audio
        ref={audioRef}
        src="/audio/wedding-song.mp3"
        loop
        preload="metadata"
        playsInline
      />
      {children}
    </WeddingAudioContext.Provider>
  );
}
