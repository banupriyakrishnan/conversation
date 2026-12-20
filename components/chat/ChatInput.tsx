"use client";

import { useRef, useState } from "react";
import { Camera, IndianRupee, Keyboard, Mic, Paperclip, SendHorizontal, Smile } from "lucide-react";
import { emojis } from "@/data/settings";

type Props = {
  ready: boolean; // the scripted messages have all been shown
  pulse: boolean;
  onFocus: () => void;
  onSend: (text: string) => void;
};

/** Message bar. Once the story has played, the viewer can type and send. */
export function ChatInput({ ready, pulse, onFocus, onSend }: Props) {
  const [text, setText] = useState("");
  const [picker, setPicker] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const caret = useRef(0); // where the next emoji goes
  const hasText = text.trim().length > 0;

  const togglePicker = () => {
    if (!ready) return;
    onFocus();
    if (picker) {
      input.current?.focus(); // back to the keyboard
    } else {
      caret.current = input.current?.selectionStart ?? text.length;
      input.current?.blur(); // the panel takes the keyboard's place
    }
    setPicker(!picker);
  };

  const insert = (emoji: string) => {
    setText(text.slice(0, caret.current) + emoji + text.slice(caret.current));
    caret.current += emoji.length;
  };

  return (
    <form
      className="relative pb-[calc(var(--nav-h)+5px)] pt-1.5"
      // While the story plays, taps here still skip ahead like everywhere else.
      onPointerDown={(e) => ready && e.stopPropagation()}
      onSubmit={(e) => {
        e.preventDefault();
        if (!ready || !hasText) return;
        onSend(text.trim());
        setText("");
        caret.current = 0;
      }}
      onKeyDown={(e) => e.key === "Escape" && setPicker(false)}
    >
      {/* Solid strip so the white nav icons stay visible over the hearts */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[var(--nav-h)] bg-bar" />
      <div className="flex items-center gap-1.5 px-2">
        <label className="flex h-12 min-w-0 flex-1 items-center gap-2.5 rounded-full bg-[#1d2729] pl-0.5 pr-3.5 text-[#9aa5a8]">
          <button
            type="button"
            aria-label={picker ? "Show keyboard" : "Choose emoji"}
            aria-expanded={picker}
            onClick={togglePicker}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full"
          >
            {picker ? <Keyboard size={23} /> : <Smile size={23} />}
          </button>
          <input
            ref={input}
            type="text"
            aria-label="Message"
            placeholder="Message"
            autoComplete="off"
            enterKeyHint="send"
            readOnly={!ready}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => {
              if (!ready) return;
              setPicker(false);
              onFocus();
            }}
            className="-ml-2 min-w-0 flex-1 select-text bg-transparent text-[17px] text-white caret-choco-300 outline-none focus-visible:outline-none placeholder:text-[#9aa5a8]"
          />
          <Paperclip aria-hidden size={20} className="shrink-0 -rotate-45" />
          {!hasText && (
            <>
              <span
                aria-hidden
                className="grid h-[21px] w-[21px] shrink-0 place-items-center rounded-full border-[1.8px] border-current"
              >
                <IndianRupee size={12} strokeWidth={2.6} />
              </span>
              <Camera aria-hidden size={22} className="shrink-0" />
            </>
          )}
        </label>
        <div className="relative h-12 w-12 shrink-0 text-[#151515]">
          {pulse && !hasText && <span aria-hidden className="mic-pulse absolute inset-0 rounded-full bg-choco-300" />}
          {hasText ? (
            <button
              type="submit"
              aria-label="Send"
              onPointerDown={(e) => e.preventDefault()} // keeps the keyboard open
              className="absolute inset-0 grid place-items-center rounded-full bg-[#cd7e57]"
            >
              <SendHorizontal size={22} fill="currentColor" />
            </button>
          ) : (
            <span aria-hidden className="absolute inset-0 grid place-items-center rounded-full bg-[#cd7e57]">
              <Mic size={23} fill="currentColor" />
            </span>
          )}
        </div>
      </div>

      {picker && (
        <div
          role="group"
          aria-label="Emoji"
          className="relative mt-1.5 grid h-[220px] grid-cols-8 overflow-y-auto overscroll-contain bg-bar px-2 py-1.5 [scrollbar-width:none]"
        >
          {emojis.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => insert(emoji)}
              className="grid h-11 place-items-center rounded-xl text-[26px] leading-none active:bg-white/15"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </form>
  );
}
