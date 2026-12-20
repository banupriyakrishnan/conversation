"use client";

import { ArrowLeft, EllipsisVertical, Phone, Video } from "lucide-react";
import { contact } from "@/data/chat";

export function ChatHeader({ typing, onBack }: { typing: boolean; onBack: () => void }) {
  return (
    <header className="relative flex h-[calc(var(--status-h)+58px)] items-center gap-1 bg-bar px-1.5 pt-[var(--status-h)]">
      <button
        type="button"
        aria-label="Back to home screen"
        onClick={onBack}
        className="grid h-11 w-10 shrink-0 place-items-center rounded-full active:bg-white/10"
      >
        <ArrowLeft size={23} />
      </button>
      <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-[#f4f5f7]">
        {contact.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={contact.avatar} alt="" className="h-full w-full object-cover" />
        ) : (
          <svg width="40" height="40" viewBox="0 0 40 40" fill="#8b929c">
            <circle cx="20" cy="15.5" r="7.5" />
            <ellipse cx="20" cy="36" rx="13.5" ry="9.5" />
          </svg>
        )}
      </span>
      <div className="ml-2.5 min-w-0 flex-1">
        <h1 className="truncate text-[19px] font-normal leading-6">{contact.name}</h1>
        {typing && <p className="text-[13px] leading-4 text-[#8fd6a6]">typing…</p>}
      </div>
      <div aria-hidden className="flex items-center gap-5 pr-2.5">
        <Video size={23} />
        <Phone size={20} />
        <EllipsisVertical size={21} />
      </div>
    </header>
  );
}
