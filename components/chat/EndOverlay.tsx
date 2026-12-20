"use client";

import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { finalLine } from "@/data/chat";

const HEARTS = Array.from({ length: 14 }, (_, i) => ({
  emoji: i % 3 === 2 ? "✨" : "🤎",
  left: (i * 37 + 6) % 92,
  size: 18 + ((i * 7) % 5) * 5,
  drift: ((i * 53) % 70) - 35,
  delay: (i * 0.43) % 6,
}));

/** Floating hearts, the final line and Replay. The chat behind stays scrollable. */
export function EndOverlay({ onReplay }: { onReplay: () => void }) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      transition={{ duration: 0.9 }}
    >
      <div className="absolute inset-x-0 bottom-0 h-[calc(var(--nav-h)+300px)] bg-[linear-gradient(to_top,#24130d_0%,rgba(36,19,13,.9)_55%,transparent)] [mask-image:linear-gradient(to_top,transparent_0,transparent_calc(var(--nav-h)+60px),#000_calc(var(--nav-h)+90px))]" />

      <div aria-hidden>
        {HEARTS.map((h, i) => (
          <span
            key={i}
            className="float-heart absolute -bottom-2"
            style={{
              left: `${h.left}%`,
              fontSize: h.size,
              animationDelay: `${h.delay}s`,
              ["--drift" as string]: `${h.drift}px`,
            }}
          >
            {h.emoji}
          </span>
        ))}
      </div>

      <motion.div
        className="absolute inset-x-6 bottom-[calc(var(--nav-h)+84px)] flex flex-col items-center gap-5 text-center"
        initial={{ y: 24 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {finalLine && (
          <p role="status" className="whitespace-pre-line text-balance text-[22px] font-medium leading-[1.4] text-choco-100">
            {finalLine}
          </p>
        )}
        <button
          type="button"
          onClick={onReplay}
          className="pointer-events-auto flex h-11 items-center gap-2 rounded-full bg-choco-100 px-6 text-[15px] font-semibold text-choco-900 transition-transform active:scale-95"
        >
          <RotateCcw size={17} aria-hidden />
          Replay
        </button>
      </motion.div>
    </motion.div>
  );
}
