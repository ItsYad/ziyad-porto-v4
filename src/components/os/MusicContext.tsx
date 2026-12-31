"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  category: string;
  youtubeUrl: string;
  durationSec: number;
  bpm: number;
  chords: number[][];
  melody: number[];
}

export const TRACK_LIST: TrackItem[] = [
  {
    id: "lofi-study",
    title: "Late Night Lo-Fi Chill",
    artist: "Lo-Fi Radio · Study Mix",
    category: "Lo-Fi",
    youtubeUrl: "https://www.youtube.com/watch?v=UJs6__K7gSY",
    durationSec: 240,
    bpm: 78,
    chords: [
      [174.61, 207.65, 261.63, 311.13], // Fm7
      [233.08, 293.66, 349.23, 415.3],  // Bb7
      [155.56, 196.0, 233.08, 293.66],  // Ebmaj7
      [130.81, 155.56, 196.0, 233.08],  // Cm7
    ],
    melody: [523.25, 466.16, 392.0, 466.16, 523.25, 622.25, 587.33, 466.16],
  },
  {
    id: "sal-priadi",
    title: "Sal Priadi — Pilihan Nostalgia",
    artist: "Sal Priadi · Warm Piano",
    category: "Indie ID",
    youtubeUrl: "https://www.youtube.com/watch?v=MbZfhBjflqE",
    durationSec: 265,
    bpm: 72,
    chords: [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 349.23], // G7
    ],
    melody: [659.25, 587.33, 523.25, 493.88, 523.25, 587.33, 659.25, 783.99],
  },
  {
    id: "nike-ardilla",
    title: "Sandiwara Cinta (90s Tape)",
    artist: "Nike Ardilla · Kaset Pita",
    category: "90s ID",
    youtubeUrl: "https://www.youtube.com/watch?v=UJs6__K7gSY",
    durationSec: 290,
    bpm: 84,
    chords: [
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [146.83, 174.61, 220.0, 261.63], // Dm7
      [196.0, 246.94, 293.66, 349.23], // G7
      [164.81, 196.0, 246.94, 293.66], // Em7
    ],
    melody: [440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 493.88, 440.0],
  },
];

interface MusicContextValue {
  trackIndex: number;
  currentTrack: TrackItem;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  selectTrack: (index: number) => void;
  setVolume: (v: number) => void;
  seekTo: (sec: number) => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(65);
  const [currentTime, setCurrentTime] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const currentTrack = TRACK_LIST[trackIndex];

  const ensureAudio = useCallback(() => {
    if (typeof window === "undefined") return;
    if (!audioCtxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const gain = ctx.createGain();
      gain.gain.value = (volume / 100) * 0.45;
      gain.connect(ctx.destination);
      audioCtxRef.current = ctx;
      masterGainRef.current = gain;
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
  }, [volume]);

  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        (volume / 100) * 0.45,
        audioCtxRef.current.currentTime,
        0.04
      );
    }
  }, [volume]);

  // Guaranteed warm Web Audio synthesizer loop (Chords + Melody + Soft Kick)
  useEffect(() => {
    if (!isPlaying) return;
    ensureAudio();

    const playStep = (stepIndex: number) => {
      const ctx = audioCtxRef.current;
      const master = masterGainRef.current;
      if (!ctx || !master) return;

      const now = ctx.currentTime;
      const beatSec = 60 / currentTrack.bpm;

      // Every 2 beats play warm Rhodes chord
      if (stepIndex % 2 === 0) {
        const chordIdx = Math.floor(stepIndex / 2) % currentTrack.chords.length;
        const freqs = currentTrack.chords[chordIdx];
        freqs.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          const filter = ctx.createBiquadFilter();

          osc.type = i === 0 ? "triangle" : "sine";
          osc.frequency.setValueAtTime(freq, now);

          filter.type = "lowpass";
          filter.frequency.setValueAtTime(1250, now);

          g.gain.setValueAtTime(0.001, now);
          g.gain.linearRampToValueAtTime(0.11, now + 0.06);
          g.gain.exponentialRampToValueAtTime(0.001, now + beatSec * 1.9);

          osc.connect(filter);
          filter.connect(g);
          g.connect(master);

          osc.start(now + i * 0.02);
          osc.stop(now + beatSec * 1.95);
        });
      }

      // Soft lo-fi melody note on each beat
      const melFreq = currentTrack.melody[stepIndex % currentTrack.melody.length];
      const melOsc = ctx.createOscillator();
      const melGain = ctx.createGain();
      melOsc.type = "sine";
      melOsc.frequency.setValueAtTime(melFreq, now);
      melGain.gain.setValueAtTime(0.001, now);
      melGain.gain.linearRampToValueAtTime(0.06, now + 0.03);
      melGain.gain.exponentialRampToValueAtTime(0.001, now + beatSec * 0.85);
      melOsc.connect(melGain);
      melGain.connect(master);
      melOsc.start(now);
      melOsc.stop(now + beatSec * 0.9);
    };

    const beatMs = (60 / currentTrack.bpm) * 1000;
    let step = Math.floor(currentTime);
    playStep(step);

    const musicTimer = setInterval(() => {
      step += 1;
      playStep(step);
    }, beatMs);

    const clockTimer = setInterval(() => {
      setCurrentTime((t) =>
        t + 1 >= currentTrack.durationSec ? 0 : t + 1
      );
    }, 1000);

    return () => {
      clearInterval(musicTimer);
      clearInterval(clockTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, trackIndex]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const togglePlay = useCallback(() => {
    ensureAudio();
    setIsPlaying((p) => !p);
  }, [ensureAudio]);

  const nextTrack = useCallback(() => {
    ensureAudio();
    setTrackIndex((i) => (i + 1) % TRACK_LIST.length);
    setCurrentTime(0);
    setIsPlaying(true);
  }, [ensureAudio]);

  const prevTrack = useCallback(() => {
    ensureAudio();
    setTrackIndex((i) => (i - 1 + TRACK_LIST.length) % TRACK_LIST.length);
    setCurrentTime(0);
    setIsPlaying(true);
  }, [ensureAudio]);

  const selectTrack = useCallback(
    (index: number) => {
      ensureAudio();
      setTrackIndex(index);
      setCurrentTime(0);
      setIsPlaying(true);
    },
    [ensureAudio]
  );

  const setVolume = useCallback((v: number) => {
    setVolumeState(Math.max(0, Math.min(100, v)));
  }, []);

  const seekTo = useCallback(
    (sec: number) => {
      const clamped = Math.max(0, Math.min(currentTrack.durationSec, sec));
      setCurrentTime(clamped);
    },
    [currentTrack.durationSec]
  );

  return (
    <MusicContext.Provider
      value={{
        trackIndex,
        currentTrack,
        isPlaying,
        volume,
        currentTime,
        duration: currentTrack.durationSec,
        togglePlay,
        nextTrack,
        prevTrack,
        selectTrack,
        setVolume,
        seekTo,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used inside MusicProvider");
  return ctx;
}
