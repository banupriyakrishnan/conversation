"use client";

type Props = { active: boolean; onBack: () => void; onHome: () => void };

/** Android 3-button bar. Back and Home work while the chat is open. */
export function NavBar({ active, onBack, onHome }: Props) {
  const button = "grid h-11 w-16 place-items-center rounded-full enabled:active:bg-white/15";
  return (
    <div className="absolute inset-x-0 bottom-0 z-30 flex h-[var(--nav-h)] items-start justify-around px-6 pb-[var(--safe-bottom)]">
      <button type="button" aria-label="Back" disabled={!active} onClick={onBack} className={button}>
        <svg aria-hidden width="16" height="16" viewBox="0 0 16 16">
          <path d="M13 2v12L2.5 8Z" fill="none" stroke="#c9cdcf" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      </button>
      <button type="button" aria-label="Home" disabled={!active} onClick={onHome} className={button}>
        <span aria-hidden className="h-4 w-4 rounded-full border-[1.7px] border-[#c9cdcf]" />
      </button>
      <span aria-hidden className="grid h-11 w-16 place-items-center">
        <span className="h-[15px] w-[15px] rounded-[2px] border-[1.7px] border-[#c9cdcf]" />
      </span>
    </div>
  );
}
