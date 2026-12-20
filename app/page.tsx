"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, MotionGlobalConfig } from "framer-motion";
import { ChatScreen } from "@/components/chat/ChatScreen";
import { HomeScreen } from "@/components/home/HomeScreen";
import { NavBar } from "@/components/NavBar";
import { Notification } from "@/components/Notification";
import { PhoneFrame } from "@/components/PhoneFrame";
import { StatusBar } from "@/components/StatusBar";
import { contact } from "@/data/chat";
import { animations, timing } from "@/data/settings";
import { setSound } from "@/lib/sound";

MotionGlobalConfig.skipAnimations = !animations;
const introLength = animations ? timing.introLength : 0;

/**
 * The story, as a small state machine:
 *
 *   home ──(wait or tap)──▶ notification ──(tap)──▶ chat ──▶ end
 *     ▲────(swipe away)─────────┘  ▲────────(back)───┴────────┘
 */
type Scene = "home" | "notification" | "chat" | "end";

export default function Page() {
  const [scene, setScene] = useState<Scene>("home");
  const [intro, setIntro] = useState(animations); // entrance plays on first load only
  const [dropIn, setDropIn] = useState(true); // false when the chat shrinks back
  const [soundOn, setSoundOn] = useState(false);
  const [warmEmoji, setWarmEmoji] = useState(false);
  const wait = useRef(introLength + timing.notificationDelay);

  const inChat = scene === "chat" || scene === "end";

  // Home screen: the notification arrives by itself after a while.
  useEffect(() => {
    if (scene !== "home") return;
    const timer = setTimeout(() => setScene("notification"), wait.current);
    return () => clearTimeout(timer);
  }, [scene]);

  // Load the emoji font once the entrance is over, so opening the chat is smooth.
  useEffect(() => {
    const timer = setTimeout(() => setWarmEmoji(true), introLength);
    return () => clearTimeout(timer);
  }, []);

  // Stop the sound if the page is ever unmounted.
  useEffect(() => () => setSound(false), []);

  const openChat = () => {
    setIntro(false);
    setScene("chat");
  };
  const dismiss = () => {
    wait.current = timing.notificationReturn;
    setDropIn(true);
    setScene("home");
  };
  const backToCard = () => {
    setDropIn(false); // the chat shrinks into the notification it came from
    setScene("notification");
  };
  const goHome = () => {
    wait.current = timing.notificationDelay;
    setDropIn(true);
    setScene("home");
  };
  const toggleSound = () => {
    setSound(!soundOn);
    setSoundOn(!soundOn);
  };

  return (
    <MotionConfig reducedMotion="user">
      <PhoneFrame>
        <AnimatePresence>
          {!inChat && (
            <HomeScreen
              key="home"
              intro={intro}
              showHint={scene === "home"}
              soundOn={soundOn}
              onToggleSound={toggleSound}
              onBegin={() => {
                if (scene === "home") setScene("notification");
              }}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {inChat && (
            <ChatScreen
              key="chat"
              ended={scene === "end"}
              onEnd={() => setScene("end")}
              onReplay={() => setScene("chat")}
              onBack={backToCard}
            />
          )}
        </AnimatePresence>

        <AnimatePresence custom={inChat}>
          {scene === "notification" && (
            <Notification key="notification" dropIn={dropIn} onOpen={openChat} onDismiss={dismiss} />
          )}
        </AnimatePresence>

        {warmEmoji && (
          <span aria-hidden className="pointer-events-none absolute left-0 top-0 -z-10 text-[17px] font-semibold opacity-0">
            {contact.name}
          </span>
        )}

        <StatusBar />
        <NavBar active={inChat} onBack={backToCard} onHome={goHome} />
      </PhoneFrame>
    </MotionConfig>
  );
}
