"use client";

import { memo, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Ban, CheckCheck, Play } from "lucide-react";
import { contact, me, type Msg } from "@/data/chat";
import { heartVideo, timing } from "@/data/settings";

/** Double ticks: grey at first, warm tan once "read". */
function Ticks() {
  const [read, setRead] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setRead(true), timing.readReceipt);
    return () => clearTimeout(timer);
  }, []);
  return (
    <CheckCheck
      size={16}
      aria-hidden
      className={`transition-colors duration-300 ${read ? "text-[#e0a283]" : "text-[#a8a29e]"}`}
    />
  );
}

const currentTime = () => new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

type Props = {
  msg: Msg;
  firstOfGroup: boolean; // first in a run from the same person: gets the tail
  onHeart: () => void; // SK's brown heart was tapped
};

export const ChatBubble = memo(function ChatBubble({ msg, firstOfGroup, onHeart }: Props) {
  // No time in the data file: stamp the moment the message appears.
  const [time] = useState(() => msg.time || currentTime());
  const mine = msg.from === "bobby";
  const deleted = msg.type === "deleted";

  const meta = (
    <span className="flex items-center gap-1 whitespace-nowrap text-[12px] leading-4 text-[#c6b9b1]">
      {time}
      {mine && !deleted && <Ticks />}
    </span>
  );

  return (
    <motion.div
      className={`flex shrink-0 ${mine ? "justify-end" : "justify-start"} ${firstOfGroup ? "mt-3" : "mt-[3px]"}`}
      style={{ originX: mine ? 1 : 0, originY: 1 }}
      initial={mine ? { opacity: 0, x: 60 } : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
    >
      <span className="sr-only">{mine ? me.name : contact.name}:</span>

      {msg.type === "emoji" ? (
        <div className={`flex flex-col ${mine ? "items-end" : "items-start"}`}>
          {!mine && msg.text.trim() === heartVideo.heart ? (
            <button type="button" aria-label="Brown heart. Play a video" onClick={onHeart} className="relative rounded-2xl text-[52px] leading-[1.2]">
              {msg.text}
              <span className="absolute -right-1 bottom-1 grid h-6 w-6 place-items-center rounded-full bg-choco-100 text-choco-900">
                <Play size={12} fill="currentColor" />
              </span>
            </button>
          ) : (
            <p className="text-[52px] leading-[1.2]">{msg.text}</p>
          )}
          <span className={`rounded-full px-2 py-0.5 ${mine ? "bg-choco-700" : "bg-bubble"}`}>{meta}</span>
        </div>
      ) : (
        <div
          className={`relative max-w-[86%] rounded-[18px] px-3 py-[9px] text-[16px] leading-[1.4] tracking-[-.01em] shadow-[0_1px_2px_rgba(0,0,0,.35)] ${
            mine ? "bg-choco-700" : "bg-bubble"
          } ${firstOfGroup ? (mine ? "rounded-tr-none" : "rounded-tl-none") : ""}`}
        >
          {firstOfGroup && (
            <svg
              aria-hidden
              width="9"
              height="13"
              viewBox="0 0 9 13"
              className={`absolute top-0 ${mine ? "-right-2 text-choco-700" : "-left-2 -scale-x-100 text-bubble"}`}
            >
              <path d="M0 0H7.5Q9 .4 8.2 2L0 12Z" fill="currentColor" />
            </svg>
          )}
          {/* The time moves to its own line only when the text needs the room */}
          <div className="flex flex-wrap items-end justify-end gap-x-2">
            {deleted ? (
              <p className="flex flex-auto items-center gap-1.5 italic text-[#c6b3a8]">
                <Ban size={16} aria-hidden className="shrink-0" />
                {msg.text || (mine ? "You deleted this message" : "This message was deleted")}
              </p>
            ) : (
              <p className="min-w-0 flex-auto whitespace-pre-wrap [overflow-wrap:anywhere]">{msg.text}</p>
            )}
            <span className="-mb-0.5">{meta}</span>
          </div>
        </div>
      )}
    </motion.div>
  );
});
