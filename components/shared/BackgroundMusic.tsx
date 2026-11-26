"use client";

import { useEffect, useRef, useState } from "react";

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.35;
    audio.loop = true;

    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("پخش موسیقی ناموفق بود:", error);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/core-music.mp3" loop preload="auto" />

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={playing ? "توقف موسیقی" : "پخش موسیقی"}
        title={playing ? "توقف موسیقی" : "پخش موسیقی"}
        className="
          fixed left-4 top-4 z-100
          flex h-11 w-11 items-center justify-center
          rounded-xl border border-cyan-400/20
          bg-slate-950/80 text-cyan-300
          shadow-lg shadow-cyan-950/20
          backdrop-blur-xl
          transition-all duration-300
          hover:border-cyan-400/50
          hover:bg-cyan-400/10
          active:scale-95
        "
      >
        {playing ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="6 3 20 12 6 21 6 3" />
          </svg>
        )}
      </button>
    </>
  );
}
