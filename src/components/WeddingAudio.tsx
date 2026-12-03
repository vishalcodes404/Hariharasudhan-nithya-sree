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

// Traditional auspicious South Indian Kalyani / Hamsadhwani-inspired pentatonic frequencies (Hz)
const MELODY_NOTES = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 493.88, 440.0];

export function WeddingAudioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const noteTimerRef = useRef<number | null>(null);
  const stepIndexRef = useRef(0);

  const stopSynth = useCallback(() => {
    if (noteTimerRef.current !== null) {
      window.clearInterval(noteTimerRef.current);
      noteTimerRef.current = null;
    }
    if (masterGainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.25);
    }
    setIsPlaying(false);
  }, []);

  const startMusic = useCallback(() => {
    if (typeof window === "undefined") return;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;

        const lowPass = ctx.createBiquadFilter();
        lowPass.type = "lowpass";
        lowPass.frequency.value = 1350;

        master.connect(lowPass);
        lowPass.connect(ctx.destination);

        // Warm tanpura-inspired fifths drone (D3 + A3 + D4)
        const droneFreqs = [146.83, 220.0, 293.66];
        droneFreqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const droneGain = ctx.createGain();
          osc.type = idx === 0 ? "triangle" : "sine";
          osc.frequency.value = freq;
          droneGain.gain.value = idx === 0 ? 0.16 : 0.07;
          osc.connect(droneGain);
          droneGain.connect(master);
          osc.start();
        });

        audioCtxRef.current = ctx;
        masterGainRef.current = master;
      }

      const ctx = audioCtxRef.current;
      const master = masterGainRef.current;
      if (!ctx || !master) return;

      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0.2, now, 0.7);

      if (noteTimerRef.current === null) {
        const triggerChime = () => {
          if (!audioCtxRef.current || !masterGainRef.current) return;
          const ac = audioCtxRef.current;
          const note =
            MELODY_NOTES[stepIndexRef.current % MELODY_NOTES.length];
          stepIndexRef.current += 1;

          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(note, ac.currentTime);

          gain.gain.setValueAtTime(0.0001, ac.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.09, ac.currentTime + 0.15);
          gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 2.8);

          osc.connect(gain);
          gain.connect(masterGainRef.current);
          osc.start(ac.currentTime);
          osc.stop(ac.currentTime + 2.9);
        };

        triggerChime();
        noteTimerRef.current = window.setInterval(triggerChime, 2400);
      }

      setIsPlaying(true);
    } catch {
      // Ignore Web Audio restrictions cleanly
    }
  }, []);

  const toggleMusic = useCallback(() => {
    if (isPlaying) {
      stopSynth();
    } else {
      startMusic();
    }
  }, [isPlaying, startMusic, stopSynth]);

  useEffect(() => {
    return () => {
      if (noteTimerRef.current !== null) {
        window.clearInterval(noteTimerRef.current);
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <WeddingAudioContext.Provider value={{ isPlaying, startMusic, toggleMusic }}>
      {children}
    </WeddingAudioContext.Provider>
  );
}
