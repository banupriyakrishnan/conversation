"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { contact, messages, type Msg } from "@/data/chat";
import { animations, heartVideo, timing } from "@/data/settings";
import { typingTime, useChatPlayback } from "@/hooks/useChatPlayback";
import { askSk, backupReply, exactReply } from "@/lib/autoReply";
import { playPop, playWhoosh } from "@/lib/sound";
import { SURFACE_ID } from "@/components/Notification";
import { ChatBubble } from "./ChatBubble";
import { ChatHeader } from "./ChatHeader";
import { ChatInput } from "./ChatInput";
import { EndOverlay } from "./EndOverlay";
import { HeartPattern } from "./HeartPattern";
import { HeartVideo } from "./HeartVideo";
import { TypingIndicator } from "./TypingIndicator";

/** Only emoji? Then show it large, like a real chat. */
const EMOJI_ONLY = /^(?:\p{Extended_Pictographic}|\p{Emoji_Modifier}|\u200d|\ufe0f|\s)+$/u;

const LONG_PRESS = 450; // ms

type Press = { x: number; y: number; held: boolean; timer?: ReturnType<typeof setTimeout> };
type Props = {
  ended: boolean;
  onEnd: () => void;
  onReplay: () => void;
  onBack: () => void;
};

export function ChatScreen({ ended, onEnd, onReplay, onBack }: Props) {
  const { shown, typing: scriptTyping, run, paused, done, setPaused, skip, restart } = useChatPlayback(messages, onEnd);
  // Messages the viewer types. They are not saved. Those the AI answers go to /api/sk.
  const [typed, setTyped] = useState<Msg[]>([]);
  const [replying, setReplying] = useState(0); // automatic replies on their way
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const request = useRef<AbortController | null>(null);
  const [thinking, setThinking] = useState(false); // waiting for the AI
  const typing = scriptTyping || replying > 0 || thinking;
  const [chatting, setChatting] = useState(false); // typing hides the ending
  const ready = shown >= messages.length;
  const showEnding = ended && !chatting;
  const visible = [...messages.slice(0, shown), ...typed];
  const reduced = useReducedMotion();
  const list = useRef<HTMLDivElement>(null);
  const following = useRef(true); // false while the viewer is reading back
  const press = useRef<Press | null>(null);

  // Keyboard users land on the conversation: Space = next, P = pause.
  useEffect(() => list.current?.focus({ preventScroll: true }), []);

  // Sound for each new message.
  useEffect(() => {
    if (shown === 0) return;
    if (messages[shown - 1].from === "bobby") playWhoosh();
    else playPop();
  }, [shown]);

  // Keep the newest message in view.
  useEffect(() => {
    if (!following.current) return;
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: reduced || !animations ? "auto" : "smooth" });
  }, [shown, typing, typed.length, showEnding, reduced]);

  // Stay at the newest message when the keyboard or emoji panel opens.
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const watcher = new ResizeObserver(() => {
      if (following.current) el.scrollTop = el.scrollHeight;
    });
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  // The song has to start inside the tap itself, or phones block it.
  const [song, setSong] = useState<HTMLAudioElement | null>(null);
  const openHeart = useCallback(() => {
    const audio = new Audio(heartVideo.song);
    void audio.play().catch(() => {});
    setSong(audio);
  }, []);

  /** Show SK's messages one by one, each after a short "typing…". */
  const say = (answers: string[], firstIsReady = false) => {
    const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));
    let at = 0;
    answers.forEach((answer, i) => {
      const reply: Msg = { from: "sk", type: EMOJI_ONLY.test(answer) ? "emoji" : "text", text: answer };
      const instant = firstIsReady && i === 0; // "typing…" was already shown while the AI wrote it
      at += instant ? 0 : timing.gap;
      later(() => setReplying((n) => n + 1), at);
      at += instant ? 0 : typingTime(reply);
      later(() => {
        setReplying((n) => n - 1);
        setTyped((t) => [...t, reply]);
        playPop();
      }, at);
    });
  };

  const send = async (text: string) => {
    following.current = true;
    const mine: Msg = { from: "bobby", type: EMOJI_ONLY.test(text) ? "emoji" : "text", text };
    setTyped((t) => [...t, mine]);
    playWhoosh();

    const exact = exactReply(text);
    if (exact) return say(exact);

    // A newer message replaces a reply that is still being written.
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setThinking(true);
    const lines = [...typed, mine].slice(-20).map(({ from, text }) => ({ from, text }));
    let answers: string[] | null = null;
    try {
      answers = await askSk(lines, controller.signal);
    } catch {
      // No key, no internet or limit reached: use a ready-made line below.
    }
    if (controller.signal.aborted) return;
    setThinking(false);
    if (answers) say(answers, true);
    else say(backupReply(text));
  };

  const cancelReplies = () => {
    request.current?.abort();
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setReplying(0);
    setThinking(false);
  };
  useEffect(
    () => () => {
      request.current?.abort();
      timers.current.forEach(clearTimeout);
    },
    [],
  );

  const next = () => {
    following.current = true;
    skip();
  };

  /* Tap = next message. Hold = pause until released. Drag = scroll. */
  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 || done) return;
    const p: Press = { x: e.clientX, y: e.clientY, held: false };
    p.timer = setTimeout(() => {
      p.held = true;
      setPaused(true);
    }, LONG_PRESS);
    press.current = p;
  };
  const endPress = (isTap: boolean) => {
    const p = press.current;
    if (!p) return;
    clearTimeout(p.timer);
    press.current = null;
    if (p.held) setPaused(false);
    else if (isTap) next();
  };
  const onPointerMove = (e: PointerEvent) => {
    const p = press.current;
    if (p && !p.held && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 10) endPress(false);
  };
  useEffect(() => () => clearTimeout(press.current?.timer), []);

  const stopFollowing = () => {
    following.current = false;
  };
  const onScroll = () => {
    const el = list.current;
    if (el && el.scrollHeight - el.scrollTop - el.clientHeight < 24) following.current = true;
  };

  return (
    <motion.section
      aria-label={`Chat with ${contact.name}`}
      className="absolute inset-0 z-10"
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
    >
      {/* Grows out of the notification card. It is kept separate from the
          content so nothing looks stretched while it scales. */}
      <motion.div
        aria-hidden
        layoutId={SURFACE_ID}
        className="absolute inset-0 bg-[#111]"
        style={{ borderRadius: 0 }}
        transition={{ type: "spring", stiffness: 230, damping: 28 }}
      />

      <motion.div
        className="absolute inset-0 flex flex-col"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.28, duration: 0.3 }}
      >
        <HeartPattern />
        <ChatHeader typing={typing} onBack={onBack} />

        <div
          className="relative flex min-h-0 flex-1 select-none flex-col"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={() => endPress(true)}
          onPointerCancel={() => endPress(false)}
          onPointerLeave={() => endPress(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            ref={list}
            role="log"
            aria-label="Messages. Press Space for the next message, P to pause."
            tabIndex={0}
            className="min-h-0 flex-1 touch-pan-y overflow-y-auto overflow-x-hidden overscroll-contain [scrollbar-width:none] focus-visible:outline-offset-[-3px] [&::-webkit-scrollbar]:hidden"
            onWheel={stopFollowing}
            onTouchMove={stopFollowing}
            onScroll={onScroll}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "ArrowRight") {
                e.preventDefault();
                next();
              } else if (e.key.toLowerCase() === "p") {
                setPaused((p) => !p);
              }
            }}
          >
            <div className="flex min-h-full flex-col justify-end px-4 pb-2 pt-4">
              {messages.length === 0 && process.env.NODE_ENV === "development" && (
                <p className="m-auto rounded-2xl bg-bubble px-4 py-3 text-center text-[15px]">
                  No messages yet.
                  <br />
                  Add them in <b>data/chat.ts</b>
                </p>
              )}
              {visible.map((msg, i) => (
                <ChatBubble
                  key={`${run}-${i}`}
                  msg={msg}
                  onHeart={openHeart}
                  firstOfGroup={i === 0 || visible[i - 1].from !== msg.from}
                />
              ))}
              {typing && <TypingIndicator />}
              {/* Lifts the last messages clear of the final line */}
              {showEnding && <div className="h-64 shrink-0" />}
            </div>
          </div>

          {paused && (
            <p role="status" className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-black/80 px-4 py-1.5 text-[13px]">
              Paused
            </p>
          )}
          <ChatInput ready={ready} pulse={showEnding} onFocus={() => setChatting(true)} onSend={send} />
        </div>

        {song && <HeartVideo song={song} onClose={() => setSong(null)} />}

        <AnimatePresence>
          {showEnding && (
            <EndOverlay
              onReplay={() => {
                following.current = true;
                cancelReplies();
                setTyped([]);
                restart();
                onReplay();
              }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
