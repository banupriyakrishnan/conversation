const tile = "grid h-[47px] w-[47px] place-items-center rounded-[12px] bg-white shadow-md";

/** Decorative dock: Assistant, Messages, Phone, Camera. */
export function Dock() {
  return (
    <div aria-hidden className="flex justify-between px-[11.3%]">
      <span className={tile}>
        <svg width="36" height="36" viewBox="0 0 36 36">
          <circle cx="11.5" cy="12" r="9" fill="#1a84ff" />
          <circle cx="27" cy="17" r="4.5" fill="#ff2d2d" />
          <circle cx="34" cy="11" r="2.2" fill="#12a150" />
          <circle cx="27" cy="29" r="5.5" fill="#ffb300" />
        </svg>
      </span>
      <span className={tile}>
        <svg width="37" height="34" viewBox="0 0 37 34">
          <defs>
            <linearGradient id="dock-blue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8ab4ff" />
              <stop offset="1" stopColor="#0b74ff" />
            </linearGradient>
          </defs>
          <path d="M12 2H26A9 9 0 0 1 35 11V16A9 9 0 0 1 26 25H24L25 32L16 25H12A10 10 0 0 1 3 12Z" fill="#0b6bff" />
          <rect x="5" y="7" width="27" height="15" rx="7.5" fill="url(#dock-blue)" />
        </svg>
      </span>
      <span className={tile}>
        <svg width="33" height="33" viewBox="0 0 24 24">
          <path
            d="M22 16.900v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.9.7 2.800a2 2 0 0 1-.5 2.100L8.1 9.900a16 16 0 0 0 6 6l1.3-1.300a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"
            fill="url(#dock-blue)"
          />
        </svg>
      </span>
      <span className={`${tile} !bg-[#eceeef]`}>
        <svg width="34" height="34" viewBox="-17 -17 34 34">
          <circle r="16" fill="#151515" />
          <circle r="10.5" fill="#2c2c2c" stroke="#4a4a4a" />
          <circle r="5.5" fill="#0a0a0a" />
          <circle cx="-3.5" cy="-3.5" r="2.6" fill="#8d8d8d" />
        </svg>
      </span>
    </div>
  );
}
