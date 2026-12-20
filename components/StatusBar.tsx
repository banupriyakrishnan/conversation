"use client";

import { Wifi } from "lucide-react";
import { useClock } from "@/hooks/useClock";

export function StatusBar() {
  const clock = useClock();
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-[var(--status-h)] items-center justify-between px-[30px] pt-[var(--safe-top)] text-[13px] font-medium">
      <span className="tabular-nums">{clock?.time}</span>
      <div aria-hidden className="flex items-center gap-1.5">
        <span className="text-center text-[7.5px] font-bold leading-[8px]">
          Vo))
          <br />
          LTE
        </span>
        <Wifi size={15} strokeWidth={2.4} />
        <svg width="14" height="13" viewBox="0 0 14 13" fill="currentColor">
          <rect x="0" y="9" width="2.5" height="4" rx=".6" />
          <rect x="3.8" y="6" width="2.5" height="7" rx=".6" />
          <rect x="7.6" y="3" width="2.5" height="10" rx=".6" />
          <rect x="11.4" y="0" width="2.5" height="13" rx=".6" />
        </svg>
        <svg width="11" height="17" viewBox="0 0 11 17">
          <rect x="3.5" width="4" height="2.5" rx=".8" fill="#fff" />
          <rect y="1.8" width="11" height="15.2" rx="2" fill="#fff" fillOpacity=".35" />
          <path d="M0 4h11v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2Z" fill="#fff" />
        </svg>
        <span className="text-[12px]">86%</span>
      </div>
    </div>
  );
}
