"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { timing } from "@/data/settings";

/** Shared by this card and the chat background, so one grows into the other. */
export const SURFACE_ID = "chat-surface";

type Props = {
  dropIn: boolean; // false when the chat shrinks back into the card
  onOpen: () => void;
  onDismiss: () => void;
};

/** Green rounded tile with a phone inside a speech bubble. */
function ChatAppIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 48 48" className="shrink-0 rounded-[8px]">
      <rect width="48" height="48" fill="#1fc45a" />
      <path d="M9 39L11.4 30.6A15.3 15.3 0 1 1 17.3 36.6Z" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      <path d="M18.5 16.5c1-.9 2-.9 2.5.2l1.2 2.7c.3.8-.3 1.5-1 2.4 1.4 2.5 2.9 3.8 5.4 4.9.9-1.2 1.5-1.9 2.4-1.5l2.7 1.3c1 .6.8 1.6.2 2.7-1.4 2.2-3.9 2.4-6.5 1.4-4.2-1.6-7-4.5-8.5-8.2-.8-2.2-.4-4.5 1.6-5.9Z" fill="#fff" />
    </svg>
  );
}

/** AnimatePresence passes `custom`: true = opening the chat, false = dismissed. */
const card = {
  hidden: { y: -132 }, // the card rests 12px from the top, so this is y: -120
  shown: { y: 0, transition: { type: "spring", stiffness: 260, damping: 22 } },
  exit: (opening: boolean) =>
    opening
      ? { opacity: 0, transition: { duration: 0.15 } }
      : { y: -190, transition: { duration: 0.22, ease: "easeIn" } },
};

export function Notification({ dropIn, onOpen, onDismiss }: Props) {
  const nudge = useAnimationControls();
  const dragged = useRef(false);

  useEffect(() => {
    // Browsers only allow vibration once the viewer has touched the page.
    if (dropIn && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(80);

    const timer = setTimeout(() => {
      void nudge.start({ y: [0, 14, -5, 0], transition: { duration: 0.7, ease: "easeInOut" } });
    }, timing.notificationNudge);
    return () => clearTimeout(timer);
  }, [dropIn, nudge]);

  return (
    <motion.div
      className="absolute inset-x-3 top-[calc(12px+var(--safe-top))] z-40"
      variants={card}
      initial={dropIn ? "hidden" : false}
      animate="shown"
      exit="exit"
    >
      <motion.button
        type="button"
        aria-label="WhatsApp, 1 new message. Open chat"
        className="relative block w-full touch-none select-none rounded-[20px] p-4 text-left"
        animate={nudge}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 1, bottom: 0.12 }}
        onPointerDown={() => {
          dragged.current = false;
        }}
        onDragStart={() => {
          dragged.current = true;
        }}
        onDragEnd={(_, info) => {
          if (info.offset.y < -36 || info.velocity.y < -350) onDismiss();
        }}
        onClick={() => {
          if (!dragged.current) onOpen();
        }}
        onKeyDown={(e) => {
          dragged.current = false;
          if (e.key === "Escape") onDismiss();
        }}
      >
        <span aria-hidden className="glow-pulse absolute inset-0 rounded-[20px] shadow-[0_0_26px_6px_rgba(243,210,122,.6)]" />
        <motion.span
          aria-hidden
          layoutId={SURFACE_ID}
          className="absolute inset-0 bg-[#111] shadow-2xl"
          style={{ borderRadius: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
        />
        <motion.span
          className="relative flex gap-3.5"
          initial={dropIn ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.2 }}
        >
          <ChatAppIcon />
          <span className="block">
            <span className="block text-[14px] leading-[30px] text-[#b4b4b4]">WhatsApp&ensp;•&ensp;now</span>
            <span className="mt-1.5 block text-[17px] font-semibold text-white">WhatsApp</span>
            <span className="mt-0.5 block text-[15px] text-[#d6d6d6]">1 new message</span>
          </span>
        </motion.span>
      </motion.button>
    </motion.div>
  );
}
