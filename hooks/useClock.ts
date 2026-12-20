"use client";

import { useEffect, useState } from "react";

/** Live time and date. Null on the server and the first render, so the
 *  HTML always matches and no wrong time flashes up. */
export function useClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      setNow(new Date());
      timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 20); // next minute
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  if (!now) return null;
  return {
    time: `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, "0")}`,
    date: now.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    }),
  };
}
