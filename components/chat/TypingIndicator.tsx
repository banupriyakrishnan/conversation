"use client";

import { motion } from "framer-motion";

export function TypingIndicator() {
  return (
    <motion.div
      aria-hidden
      className="mt-2.5 flex h-10 w-[66px] shrink-0 items-center justify-center gap-1.5 rounded-[18px] rounded-bl-[4px] bg-bubble"
      style={{ originX: 0, originY: 1 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.18 }}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="typing-dot h-[7px] w-[7px] rounded-full bg-[#b9b9b9]"
          style={{ animationDelay: `${i * 0.16}s` }}
        />
      ))}
    </motion.div>
  );
}
