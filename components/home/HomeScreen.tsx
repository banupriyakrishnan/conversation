"use client";

import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { useClock } from "@/hooks/useClock";
import { Dock } from "./Dock";
import { VelWallpaper } from "./VelWallpaper";

type Props = {
  intro: boolean; // play the entrance animation?
  showHint: boolean;
  soundOn: boolean;
  onToggleSound: () => void;
  onBegin: () => void;
};

function SearchPill() {
  return (
    <div aria-hidden className="mx-[7.4%] flex h-[51px] items-center rounded-full bg-[#dfe3e5] pl-3 pr-4 text-[#1b1d1e]">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" strokeWidth="4.2">
        <path d="M18.9 5.6A9 9 0 0 0 4.4 7.2" stroke="#ff3b30" />
        <path d="M4.4 7.2a9 9 0 0 0 0 9.6" stroke="#ffbf00" />
        <path d="M4.4 16.800a9 9 0 0 0 13.4 2" stroke="#12a84f" />
        <path d="M17.8 18.800A9 9 0 0 0 21 12H12.5" stroke="#2483ff" />
      </svg>
      <span className="flex-1" />
      <span className="flex items-center gap-[27px]">
        {/* AI search, microphone, lens */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M12 4.500A6.5 6.5 0 1 0 15 14.500M14 14.500L20 20.5" />
          <path d="M18 1.500L19.4 5.600L23.5 7L19.4 8.400L18 12.500L16.6 8.400L12.5 7L16.6 5.600Z" fill="currentColor" stroke="none" />
        </svg>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <rect x="8.5" y="2" width="7" height="12.5" rx="3.5" fill="currentColor" stroke="none" />
          <path d="M5 11.500a7 7 0 0 0 14 0M12 18.500V22.5" />
        </svg>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M3 10V8a3 3 0 0 1 3-3h2l1.5-2h5L16 5h2a3 3 0 0 1 3 3v3M3 14v3a3 3 0 0 0 3 3h7" />
          <circle cx="12" cy="12.5" r="3.4" fill="currentColor" stroke="none" />
          <circle cx="19" cy="18" r="1.9" fill="currentColor" stroke="none" />
        </svg>
      </span>
    </div>
  );
}

function ChromeIcon() {
  return (
    <svg width="47" height="47" viewBox="0 0 48 48" className="rounded-[12px]">
      <rect width="48" height="48" fill="#ffc107" />
      <path d="M0 0H48V12H24L14 30Z" fill="#f5251c" />
      <path d="M0 6L14 30L24 36L34 30L24 48H0Z" fill="#0f9d3f" />
      <circle cx="24" cy="24" r="12.4" fill="#fff" />
      <circle cx="24" cy="24" r="9.9" fill="#0a7cff" />
    </svg>
  );
}

export function HomeScreen({ intro, showHint, soundOn, onToggleSound, onBegin }: Props) {
  const clock = useClock();

  return (
    <motion.section
      aria-label="Phone home screen"
      className="absolute inset-0 z-0 select-none"
      initial={false}
      exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.25 } }}
      onClick={onBegin}
    >
      <VelWallpaper intro={intro} />

      {/* Positions are percentages of the screen, taken from the real phone */}
      <motion.div
        className="absolute inset-0"
        initial={intro ? { opacity: 0, y: 14 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8, ease: "easeOut" }}
      >
        <div className="absolute inset-x-0 top-[max(10.7%,calc(var(--status-h)+6px))]">
          <SearchPill />
        </div>
        <div className="absolute inset-x-0 top-[20.8%] text-center">
          {/* Fixed line heights keep the space reserved until the time is known */}
          <p className="h-[1em] text-[clamp(38px,4.9dvh,46px)] font-light leading-none tabular-nums">{clock?.time}</p>
          <p className="mt-1 h-4 text-[11px] uppercase leading-4 tracking-[2px]">{clock?.date}</p>
        </div>

        <button
          type="button"
          aria-label="Temple bell sound"
          aria-pressed={soundOn}
          onClick={(e) => {
            e.stopPropagation(); // don't also open the notification
            onToggleSound();
          }}
          className="absolute right-[7.4%] top-[21%] grid h-11 w-11 place-items-center rounded-full bg-black/25 text-vel-gold-light"
        >
          {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      </motion.div>

      <div aria-hidden className="absolute left-[7.6%] top-[68%] flex w-12 flex-col items-center gap-1.5">
        <ChromeIcon />
        <span className="text-[13px] [text-shadow:0_1px_3px_rgba(0,0,0,.8)]">Chrome</span>
      </div>

      <div className="absolute inset-x-0 bottom-[calc(var(--nav-h)+20px)]">
        <div className="mb-[clamp(36px,9dvh,86px)] flex h-9 justify-center">
          {showHint && (
            <motion.button
              type="button"
              className="rounded-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: intro ? 2.3 : 0.4, duration: 0.6 }}
            >
              <span className="hint-pulse block rounded-full bg-black/45 px-4 py-2 text-[13px] leading-5 tracking-wide">
                tap to begin
              </span>
            </motion.button>
          )}
        </div>
        <Dock />
      </div>
    </motion.section>
  );
}
