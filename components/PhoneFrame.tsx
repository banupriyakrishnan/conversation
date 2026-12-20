import { animations } from "@/data/settings";

/** Full-bleed on phones; a 9:20 handset with a thin bezel on larger screens. */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <main className={`${animations ? "" : "no-motion"} flex h-[100dvh] items-center justify-center overflow-hidden frame:bg-[radial-gradient(circle_at_50%_40%,#1a4a4f,#071416_70%)]`}>
      <div className="relative h-full w-full max-w-[420px] frame:h-[min(calc(100dvh-40px),951px)] frame:w-auto frame:max-w-none frame:rounded-[46px] frame:bg-[#0a0a0a] frame:p-[9px] frame:shadow-[0_0_0_2px_#3a3f42,0_40px_90px_rgba(0,0,0,0.6)]">
        {/* Side buttons */}
        <span aria-hidden className="absolute -right-[5px] top-[22%] hidden h-16 w-[3px] rounded-r bg-[#3a3f42] frame:block" />
        <span aria-hidden className="absolute -right-[5px] top-[33%] hidden h-10 w-[3px] rounded-r bg-[#3a3f42] frame:block" />

        {/* The screen. `isolate` keeps every z-index inside the phone. */}
        <div className="relative isolate h-full w-full overflow-hidden bg-teal-night-deep frame:aspect-[9/20] frame:w-auto frame:rounded-[37px]">
          {children}
        </div>
      </div>
    </main>
  );
}
