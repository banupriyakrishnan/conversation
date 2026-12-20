"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Msg } from "@/data/chat";
import { timing } from "@/data/settings";

type Step = { shown: number; typing: boolean; run: number };
const START: Step = { shown: 0, typing: false, run: 0 };

const reveal = (s: Step): Step => ({ ...s, shown: s.shown + 1, typing: false });

export function typingTime(msg: Msg) {
  const ms = 350 + msg.text.length * timing.typingPerChar;
  return Math.min(timing.typingMax, Math.max(timing.typingMin, ms));
}

/** Pause before a message starts: long enough to read the previous one. */
function gapBefore(messages: Msg[], index: number) {
  const extra = messages[index].delay ?? 0;
  if (index === 0) return timing.chatStart + extra;
  const read = messages[index - 1].text.length * timing.readPerChar;
  return timing.gap + Math.min(timing.readMax, read) + extra;
}

/**
 * Plays the conversation one step at a time:
 *   wait → (SK only) typing → show message → wait → …
 * Exactly one timer is ever running, so skip and pause stay simple.
 */
export function useChatPlayback(messages: Msg[], onDone: () => void) {
  const [step, setStep] = useState<Step>(START);
  const [paused, setPaused] = useState(false);
  const [done, setDone] = useState(false);

  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (done) onDoneRef.current();
  }, [done]);

  useEffect(() => {
    if (paused || done) return;

    let wait: number;
    let next: () => void;

    if (step.shown >= messages.length) {
      wait = timing.endDelay;
      next = () => setDone(true);
    } else {
      const msg = messages[step.shown];
      if (step.typing) {
        wait = typingTime(msg);
        next = () => setStep(reveal);
      } else {
        wait = gapBefore(messages, step.shown);
        next =
          msg.from === "sk"
            ? () => setStep((s) => ({ ...s, typing: true }))
            : () => setStep(reveal);
      }
    }

    const timer = setTimeout(next, wait);
    return () => clearTimeout(timer);
  }, [messages, step, paused, done]);

  /** Tap: show the next message now (or jump to the ending). */
  const skip = useCallback(() => {
    if (done) return;
    if (step.shown >= messages.length) setDone(true);
    else setStep(reveal);
  }, [done, step.shown, messages.length]);

  const restart = useCallback(() => {
    setDone(false);
    setPaused(false);
    setStep((s) => ({ ...START, run: s.run + 1 }));
  }, []);

  return { ...step, paused, done, setPaused, skip, restart };
}
