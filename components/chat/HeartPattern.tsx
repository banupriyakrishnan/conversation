import { memo } from "react";

/* Big overlapping "retro hearts", each made of nested hearts in bands of brown.
   If you change the tile size, update hearts-drift in globals.css to match. */
const TILE = { w: 360, h: 440 };
const PINK = "#fca290";
const BANDS: [size: number, colour: string][] = [
  [1, "#6f4125"],
  [0.87, "#c07454"],
  [0.72, "#9c5a3a"],
  [0.58, "#6f4125"],
  [0.44, "#c07b5b"],
  [0.22, PINK],
];
const HEART = "M0 92C-34 62 -98 26 -98 -28C-98 -66 -72 -84 -46 -84C-24 -84 -8 -70 0 -52C8 -70 24 -84 46 -84C72 -84 98 -66 98 -28C98 26 34 62 0 92Z";

// Later hearts sit on top of earlier ones.
const HEARTS = [
  { x: 70, y: 70, size: 1.1, tilt: 14 },
  { x: 255, y: 40, size: 1, tilt: -12 },
  { x: 350, y: 195, size: 1.05, tilt: 12 },
  { x: 175, y: 205, size: 1.08, tilt: -10 },
  { x: 50, y: 325, size: 0.95, tilt: 16 },
  { x: 240, y: 355, size: 1.15, tilt: -14 },
];
const REACH = 150; // how far a heart can spread from its centre

// Hearts that cross an edge are repeated on the far side, so the tile is seamless.
const COPIES = HEARTS.flatMap((h) =>
  [-TILE.w, 0, TILE.w].flatMap((dx) => [-TILE.h, 0, TILE.h].map((dy) => ({ ...h, x: h.x + dx, y: h.y + dy }))),
).filter((h) => h.x > -REACH && h.x < TILE.w + REACH && h.y > -REACH && h.y < TILE.h + REACH);

export const HeartPattern = memo(function HeartPattern() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-choco-800">
      <svg
        className="hearts-drift absolute left-0 top-0"
        style={{ width: `calc(100% + ${TILE.w}px)`, height: `calc(100% + ${TILE.h}px)` }}
      >
        <defs>
          <g id="retro-heart">
            {BANDS.map(([size, colour]) => (
              <path key={size} d={HEART} fill={colour} transform={`scale(${size})`} />
            ))}
          </g>
          <pattern id="retro-hearts" width={TILE.w} height={TILE.h} patternUnits="userSpaceOnUse">
            <rect width={TILE.w} height={TILE.h} fill={PINK} />
            {COPIES.map((h) => (
              <use
                key={`${h.x} ${h.y}`}
                href="#retro-heart"
                transform={`translate(${h.x} ${h.y}) rotate(${h.tilt}) scale(${h.size})`}
              />
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#retro-hearts)" />
      </svg>
    </div>
  );
});
