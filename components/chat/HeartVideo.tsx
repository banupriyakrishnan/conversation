"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, X } from "lucide-react";
import { heartVideo } from "@/data/settings";
import { hushAmbient } from "@/lib/sound";

type Props = {
  song: HTMLAudioElement; // already started by the tap, as phones require
  onClose: () => void;
};

/** Opens from SK's brown heart: the clips play in order under the song, which
 *  repeats if needed and fades out with the last clip. */
export function HeartVideo({ song, onClose }: Props) {
  const [clip, setClip] = useState(0);
  const [ended, setEnded] = useState(false);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const lastClip = heartVideo.clips.length - 1;

  useEffect(() => {
    song.loop = true;
    hushAmbient(true);
    void song.play().catch(() => {}); // no effect if it is already playing
    return () => {
      song.pause();
      hushAmbient(false);
    };
  }, [song]);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === clip && !ended) void v.play().catch(() => {});
      else v.pause();
    });
  }, [clip, ended]);

  const next = (i: number) => {
    if (i < lastClip) return setClip(i + 1);
    song.pause();
    setEnded(true);
  };

  const replay = () => {
    videos.current.forEach((v) => v && (v.currentTime = 0));
    song.currentTime = 0;
    song.volume = 1;
    void song.play().catch(() => {});
    setClip(0);
    setEnded(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="A video for you"
      className="absolute inset-0 z-30 bg-choco-900"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      {heartVideo.clips.map((src, i) => (
        <video
          key={src}
          ref={(el) => {
            videos.current[i] = el;
          }}
          src={src}
          muted
          playsInline
          preload="auto"
          onEnded={() => next(i)}
          onTimeUpdate={(e) => {
            if (i !== lastClip) return;
            const left = e.currentTarget.duration - e.currentTarget.currentTime;
            song.volume = Math.min(1, Math.max(0, left / 1.5));
          }}
          className={`absolute inset-0 h-full w-full object-contain ${i === clip ? "" : "invisible"}`}
        />
      ))}

      <button
        type="button"
        autoFocus
        aria-label="Close video"
        onClick={onClose}
        className="absolute right-3 top-[calc(var(--status-h)+8px)] grid h-11 w-11 place-items-center rounded-full bg-black/55"
      >
        <X size={22} />
      </button>

      {ended && (
        <button
          type="button"
          onClick={replay}
          className="absolute bottom-[calc(var(--nav-h)+28px)] left-1/2 flex h-11 -translate-x-1/2 items-center gap-2 rounded-full bg-choco-100 px-6 text-[15px] font-semibold text-choco-900"
        >
          <RotateCcw size={17} aria-hidden />
          Play again
        </button>
      )}
    </div>
  );
}
