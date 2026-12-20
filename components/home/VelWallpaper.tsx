"use client";

import { memo, type CSSProperties } from "react";
import { motion } from "framer-motion";

/* ────────────────────────────────────────────────────────────
   The Murugan Vel wallpaper, drawn entirely in SVG and CSS.

   Everything is placed on a 420 × 933 stage (9:20). The stage always
   fills the screen height, the sky and water stretch to the width, and
   the peacocks hug the left and right edges, so it fits any phone.
   ──────────────────────────────────────────────────────────── */

const W = 420;
const H = 933;
const VEL_Y = 390; // centre of the halo
const WATER_Y = 585; // where the shaft meets the pond

const GOLD = { dark: "#8a5a12", mid: "#c78f26", light: "#e9bd55", shine: "#f7dc8e" };

/** Centre a box on a stage point. Sizes are percentages, so it all scales. */
function at(x: number, y: number, w: number, h = w): CSSProperties {
  return {
    position: "absolute",
    left: `${((x - w / 2) / W) * 100}%`,
    top: `${((y - h / 2) / H) * 100}%`,
    width: `${(w / W) * 100}%`,
    height: `${(h / H) * 100}%`,
  };
}

// Rounding keeps server and browser output identical.
const r2 = (n: number) => Math.round(n * 100) / 100;

/* ── Sky ─────────────────────────────────────────────────── */

// Repeatable pseudo-random stars, in three groups that twinkle out of step.
const STAR_GROUPS = [0, 1, 2].map((group) =>
  Array.from({ length: 22 }, (_, i) => {
    const n = group * 22 + i + 1;
    return {
      x: r2((n * 157.31) % 420),
      y: r2((n * 91.73) % 520),
      r: n % 9 === 0 ? 1.7 : n % 4 === 0 ? 1.2 : 0.75,
    };
  }),
);

function Backdrop() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#020c16" />
          <stop offset=".35" stopColor="#042130" />
          <stop offset="1" stopColor="#12485a" />
        </linearGradient>
        <radialGradient id="aura" cx=".5" cy=".42" r=".5" gradientTransform="matrix(1 0 0 .62 0 .26)">
          <stop offset="0" stopColor="#3b7c80" stopOpacity=".9" />
          <stop offset=".55" stopColor="#1d5a63" stopOpacity=".6" />
          <stop offset="1" stopColor="#0d3a48" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pond" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f6a72" />
          <stop offset=".3" stopColor="#165260" />
          <stop offset=".65" stopColor="#0b3341" />
          <stop offset="1" stopColor="#00141b" />
        </linearGradient>
      </defs>
      <rect width={W} height="570" fill="url(#sky)" />
      <rect width={W} height="780" fill="url(#aura)" />
      {/* Rolling hills, far then near */}
      <path d="M0 540Q32 492 74 520Q106 492 146 522Q182 552 210 548Q246 556 268 530Q308 504 350 528Q388 498 420 522V570H0Z" fill="#175260" />
      <path d="M0 544Q36 538 70 553Q104 532 142 548Q176 536 210 552Q246 534 282 554Q314 534 350 548Q388 520 420 536V570H0Z" fill="#0d3442" />
      <rect y="567" width={W} height={H - 567} fill="url(#pond)" />
      <path d={`M0 567.5H${W}`} stroke="#4a9297" strokeWidth="1" opacity=".7" />
      <g stroke="#7cc4c4" strokeLinecap="round" opacity=".16">
        <path d="M20 590h44M66 620h30M318 600h52M352 640h40M150 660h34M228 672h40M8 720h30M150 722h46M262 706h34M96 760h40M290 770h52M120 800h30M250 806h44M60 860h52M180 850h40M320 866h36M20 915h30M230 910h60" />
      </g>
    </svg>
  );
}

function Stars() {
  return (
    <>
      {STAR_GROUPS.map((stars, i) => (
        <svg
          key={i}
          className="twinkle absolute inset-0 h-full w-full"
          style={{ animationDelay: `${-i * 1.2}s` }}
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMin slice"
          fill="#f5efd8"
        >
          {stars.map((s) => (
            <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} />
          ))}
        </svg>
      ))}
    </>
  );
}

/* ── The Vel ─────────────────────────────────────────────── */

function VelSpear() {
  // 120 × 270 box. The tip is at the top and the shaft ends at the water.
  const head = "M60 1C68 30 99 48 99 82C99 108 80 128 69 140H51C40 128 21 108 21 82C21 48 52 30 60 1Z";
  return (
    <svg className="h-full w-full overflow-visible" viewBox="0 0 120 270">
      <defs>
        <linearGradient id="gold" x1="0" x2="1">
          <stop offset="0" stopColor={GOLD.dark} />
          <stop offset=".35" stopColor={GOLD.shine} />
          <stop offset=".6" stopColor={GOLD.mid} />
          <stop offset="1" stopColor={GOLD.dark} />
        </linearGradient>
        <linearGradient id="lit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={GOLD.shine} />
          <stop offset=".5" stopColor="#e2b245" />
          <stop offset="1" stopColor="#b97f1e" />
        </linearGradient>
        <linearGradient id="shade" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stopColor="#d9a136" />
          <stop offset=".5" stopColor={GOLD.mid} />
          <stop offset="1" stopColor={GOLD.dark} />
        </linearGradient>
      </defs>

      <rect x="57.2" y="164" width="5.6" height="106" fill="url(#gold)" />

      {/* Leaf-shaped head: bright left half, shaded right half, fine inner line */}
      <path d={head} fill="url(#lit)" />
      <path d="M60 1C68 30 99 48 99 82C99 108 80 128 69 140H60Z" fill="url(#shade)" />
      <path d="M60 15C65 38 91 54 91 83C91 106 73 121 64 131H56C47 121 29 106 29 83C29 54 55 38 60 15ZM60 15V131" fill="none" stroke="#ffe9ae" strokeOpacity=".7" strokeWidth=".8" />

      {/* Vibhuti (three lines) and kumkum (red dot) */}
      <g stroke="#fffaf0" strokeWidth="2.1" strokeLinecap="round" fill="none">
        <path d="M39 73Q60 69.5 81 73" />
        <path d="M37 79.500Q60 76 83 79.5" />
        <path d="M38 85.500Q60 82 82 85.5" />
      </g>
      <circle cx="60" cy="78.6" r="3.9" fill="#b80f32" />

      {/* Collar */}
      <rect x="51" y="139" width="18" height="4" rx="1.5" fill="url(#gold)" />
      <ellipse cx="60" cy="147.5" rx="6.8" ry="4.2" fill="url(#gold)" />
      <circle cx="60" cy="147.5" r="1.6" fill="#b80f32" />
      <rect x="55.5" y="151" width="9" height="4" fill="url(#gold)" />
      <ellipse cx="60" cy="161" rx="8.8" ry="7.2" fill="url(#gold)" />
      <rect x="54.5" y="167" width="11" height="3" rx="1.2" fill="url(#gold)" />
    </svg>
  );
}

function Reflection() {
  return (
    <svg className="h-full w-full" viewBox="0 0 120 250">
      <defs>
        <linearGradient id="refl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={GOLD.light} stopOpacity=".65" />
          <stop offset="1" stopColor={GOLD.mid} stopOpacity=".12" />
        </linearGradient>
        <radialGradient id="beam">
          <stop offset="0" stopColor="#d9c88a" stopOpacity=".3" />
          <stop offset="1" stopColor="#d9c88a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="90" rx="34" ry="110" fill="url(#beam)" />
      <path
        d="M57.5 0L58.5 12 57 24 58.5 36 57 48 58.5 60 57 72 58 84 57 98Q50 104 54 112Q49 118 51 124C40 136 24 150 23 172L26 180 22 188 28 198 27 206 38 218 60 246 82 218 93 206 92 198 98 188 94 180 97 172C96 150 80 136 69 124Q71 118 66 112Q70 104 63 98L62 84 63 72 61.5 60 63 48 61.5 36 63 24 61.5 12 62.5 0Z"
        fill="url(#refl)"
      />
    </svg>
  );
}

/* ── Pond ────────────────────────────────────────────────── */

const PADS = [
  [148, 622, 20],
  [274, 628, 22],
  [118, 664, 13],
  [182, 640, 19],
  [308, 656, 15],
  [163, 687, 23.5],
  [253, 695, 27],
  [210, 781, 45],
  [124, 845, 29],
  [298, 849, 30],
  [210, 882, 35],
  [42, 894, 28],
  [374, 898, 26],
];

function LilyPads() {
  return (
    <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <linearGradient id="pad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f9a63" />
          <stop offset="1" stopColor="#1d6146" />
        </linearGradient>
      </defs>
      {PADS.map(([x, y, r], i) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${i % 2 ? -1 : 1} .34)`}>
          <circle r={r} cy="5" fill="#03161c" opacity=".45" />
          <path d={`M0 0L${r2(r * 0.5)} ${r2(r * 0.866)}A${r} ${r} 0 1 1 ${r2(r * 0.77)} ${r2(r * 0.64)}Z`} fill="url(#pad)" />
          <path
            d={`M0 0L${r2(-r * 0.9)} 0M0 0L0 ${r2(-r * 0.9)}M0 0L${r2(-r * 0.6)} ${r2(-r * 0.65)}M0 0L${r2(r * 0.65)} ${r2(-r * 0.6)}M0 0L${r2(-r * 0.5)} ${r2(r * 0.7)}`}
            stroke="#8cc79a"
            strokeWidth="1"
            opacity=".5"
          />
        </g>
      ))}
    </svg>
  );
}

const PETAL = "M0 0C-16 -8 -15 -32 0 -46C15 -32 16 -8 0 0Z";

function Lotus() {
  const row = (angles: number[], fill: string, scale = 1) =>
    angles.map((a) => (
      <path key={a} d={PETAL} transform={`rotate(${a}) scale(${scale})`} fill={fill} stroke="#fbd3df" strokeOpacity=".35" strokeWidth=".7" />
    ));
  return (
    <svg className="h-full w-full overflow-visible" viewBox="-50 -50 100 60">
      <defs>
        <linearGradient id="petal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbd0dc" />
          <stop offset=".5" stopColor="#f08bb0" />
          <stop offset="1" stopColor="#d23f7c" />
        </linearGradient>
        <linearGradient id="petal-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3a3bd" />
          <stop offset="1" stopColor="#c43a73" />
        </linearGradient>
      </defs>
      {row([-74, 74, -50, 50, -26, 26], "url(#petal-back)")}
      {row([-62, 62, -38, 38], "url(#petal)", 0.88)}
      {row([-18, 18, 0], "url(#petal)", 0.94)}
    </svg>
  );
}

function Bud() {
  return (
    <svg className="h-full w-full overflow-visible" viewBox="-10 -40 20 80">
      <path d="M0 -6Q-1 18 4 40" stroke="#2d7d5c" strokeWidth="1.8" fill="none" />
      <path d="M0 -4C-10 -10 -8 -27 0 -39C8 -27 10 -10 0 -4Z" fill="url(#petal-back)" />
      <path d="M0 -4C-5 -12 -4 -26 0 -39C4 -26 5 -12 0 -4Z" fill="url(#petal)" />
    </svg>
  );
}

/* ── Peacocks ────────────────────────────────────────────── */

// The tail is a green fan spreading from the bird's back down to the corner.
// Angles are in degrees: 90 points straight down, 180 points left.
const TAIL = { x: 76, y: 662 };
const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: r2(TAIL.x + Math.cos(a) * r), y: r2(TAIL.y + Math.sin(a) * r) };
};
const FEATHERS = Array.from({ length: 9 }, (_, i) => 92 + i * 9);
// Three rows of "eyes", each a little further out
const EYES = [
  { r: 68, from: 99, step: 7.8, count: 9 },
  { r: 101, from: 93, step: 8, count: 10 },
  { r: 137, from: 92, step: 9, count: 9 },
].flatMap((row) =>
  Array.from({ length: row.count }, (_, i) => ({ deg: row.from + i * row.step, ...polar(row.from + i * row.step, row.r) })),
);

/** One bird, facing right. The other is the same drawing, mirrored. */
function Peacock({ side }: { side: "left" | "right" }) {
  const viewBox = "0 565 160 368";
  const id = (name: string) => `${name}-${side}`;
  const edge = polar(91, 102);
  const far = polar(166, 102);
  return (
    <div
      className="absolute bottom-0"
      style={{
        [side]: 0,
        height: `${(368 / H) * 100}%`,
        aspectRatio: "160 / 368",
        transform: side === "right" ? "scaleX(-1)" : undefined,
      }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox={viewBox}>
        <defs>
          <linearGradient id={id("body")} x1="0" y1="0" x2=".2" y2="1">
            <stop offset="0" stopColor="#2f86e0" />
            <stop offset="1" stopColor="#1546a8" />
          </linearGradient>
          <linearGradient id={id("stone")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3d525b" />
            <stop offset="1" stopColor="#12262e" />
          </linearGradient>
          <radialGradient id={id("fan")} gradientUnits="userSpaceOnUse" cx={TAIL.x} cy={TAIL.y} r="140">
            <stop offset="0" stopColor="#86ab3c" />
            <stop offset=".6" stopColor="#5c882a" />
            <stop offset="1" stopColor="#3f6f24" />
          </radialGradient>
        </defs>

        <ellipse cx="114" cy="708" rx="38" ry="19" fill={`url(#${id("stone")})`} />

        {/* Tail fan, then the loose feather ends */}
        <path d={`M${TAIL.x} ${TAIL.y}L${edge.x} ${edge.y}A102 102 0 0 1 ${far.x} ${far.y}Z`} fill={`url(#${id("fan")})`} />
        <g stroke={`url(#${id("fan")})`} strokeWidth="9" strokeLinecap="round">
          {FEATHERS.map((deg) => {
            const a = polar(deg, 60);
            const b = polar(deg, 136);
            return <path key={deg} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} />;
          })}
        </g>
        <g stroke="#b9d27a" strokeWidth=".7" opacity=".6">
          {FEATHERS.map((deg) => {
            const b = polar(deg, 130);
            return <path key={deg} d={`M${TAIL.x} ${TAIL.y}L${b.x} ${b.y}`} />;
          })}
        </g>
        {EYES.map((e) => (
          <g key={`${e.x}-${e.y}`} transform={`translate(${e.x} ${e.y}) rotate(${r2(e.deg - 90)})`}>
            <ellipse rx="7.6" ry="9.2" fill="#a5a632" />
            <ellipse rx="5.8" ry="7.2" fill="#55d3ae" />
            <ellipse cy="-.6" rx="4" ry="5" fill="#1592c4" />
            <ellipse cy="-1" rx="2.7" ry="3.4" fill="#0a1a52" />
          </g>
        ))}

        {/* Legs */}
        <path d="M91 676L90 692H96M101 676L103 692H109" stroke="#9aa7ab" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Body, then the long neck and head */}
        <path d="M76 664C80 648 98 638 110 642C118 650 115 668 103 675C92 680 80 677 76 664Z" fill={`url(#${id("body")})`} />
        <path d="M107 597C110 618 105 634 98 648L112 656C119 636 118 616 117 597Z" fill={`url(#${id("body")})`} />
        <circle cx="112.5" cy="595" r="6.3" fill="#1f5fbf" />
        <path d="M113 604C114 622 110 634 106 646" stroke="#78b8f5" strokeWidth="1.6" opacity=".6" fill="none" strokeLinecap="round" />

        {/* Wing */}
        <path d="M79 668C78 656 90 649 101 655C103 664 96 672 79 672Z" fill="#a5824f" />
        <path d="M83 668L88 660M88 669L93 661M93 668L98 660" stroke="#6b4c22" strokeWidth="1" strokeLinecap="round" />

        {/* Face and crest */}
        <path d="M118 592L127 596L118 598Z" fill="#8f9a9c" />
        <ellipse cx="114.5" cy="594" rx="3" ry="1.9" fill="#fff" />
        <circle cx="115" cy="594" r="1.2" fill="#0b1416" />
        <path d="M112.5 589L106 577M112.5 589L109 575.500M112.5 589V575M112.5 589L116 575.500M112.5 589L119 577" stroke="#4fb6cf" strokeWidth=".9" />
        <g fill="#5cc9dc">
          <circle cx="106" cy="577" r="1.5" />
          <circle cx="109" cy="575.5" r="1.5" />
          <circle cx="112.5" cy="575" r="1.5" />
          <circle cx="116" cy="575.5" r="1.5" />
          <circle cx="119" cy="577" r="1.5" />
        </g>
      </svg>

      {/* Shimmer: highlights that fade in and out over the tail */}
      <svg
        className="shimmer absolute inset-0 h-full w-full"
        style={{ animationDelay: side === "right" ? "-2.2s" : "0s" }}
        viewBox={viewBox}
      >
        {EYES.map((e) => (
          <g key={`${e.x}-${e.y}`} transform={`translate(${e.x} ${e.y}) rotate(${r2(e.deg - 90)})`}>
            <ellipse rx="5.8" ry="7.2" fill="none" stroke="#d9ffe9" strokeWidth="1" />
            <circle cx="-1.2" cy="-2.4" r=".9" fill="#fff" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ── Everything together ─────────────────────────────────── */

const LOTUSES = [
  { x: 148, y: 611, size: 33 },
  { x: 274, y: 616, size: 36 },
  { x: 118, y: 657, size: 21 },
  { x: 210, y: 756, size: 72 },
  { x: 128, y: 828, size: 52 },
  { x: 296, y: 832, size: 54 },
];
const BUDS = [
  { x: 244, y: 595, size: 10 },
  { x: 159, y: 747, size: 14 },
  { x: 262, y: 766, size: 13 },
];

/** `intro` plays the entrance; false shows the finished scene straight away. */
export const VelWallpaper = memo(function VelWallpaper({ intro }: { intro: boolean }) {
  return (
    <div aria-hidden className={`absolute inset-0 overflow-hidden ${intro ? "fade-in" : ""}`}>
      <Backdrop />
      <Stars />

      <div className="absolute left-1/2 top-0 h-full -translate-x-1/2" style={{ aspectRatio: `${W} / ${H}` }}>
        {/* Halo and its rings */}
        <div
          className="breathe rounded-full"
          style={{
            ...at(210, VEL_Y, 230),
            background:
              "radial-gradient(circle, rgba(255,226,150,.75) 0%, rgba(214,205,150,.42) 34%, rgba(120,180,170,.16) 56%, transparent 70%)",
          }}
        />
        <div className="ring-pulse rounded-full border border-[#d9c98a]/45" style={at(210, VEL_Y, 250)} />
        <div className="ring-pulse rounded-full border border-dotted border-[#d9c98a]/40" style={at(210, VEL_Y, 268)} />
        <div
          className="ring-pulse rounded-full border border-[#d9c98a]/20"
          style={{ ...at(210, VEL_Y, 364), animationDelay: "-1.4s" }}
        />

        {/* Golden bloom as the Vel rises */}
        {intro && (
          <div style={at(210, VEL_Y, 380)}>
            <motion.div
              className="h-full w-full rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(255,240,190,.85), rgba(243,210,122,.3) 40%, transparent 68%)",
              }}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: [0, 1, 0], scale: [0.4, 1, 1.25] }}
              transition={{ delay: 0.8, duration: 1.8, ease: "easeOut" }}
            />
          </div>
        )}

        {/* Ripples where the shaft meets the water */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="ripple rounded-[50%] border-[1.5px] border-[#d9f3ea]/60"
            style={{ ...at(210, WATER_Y, 170, 34), animationDelay: `${-i * 2}s`, ["--rest" as string]: 1 - i * 0.3 }}
          />
        ))}

        <motion.div
          className="absolute inset-0"
          initial={intro ? { opacity: 0, y: 20 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={at(210, WATER_Y + 125, 120, 250)}>
            <Reflection />
          </div>
          <div style={at(210, WATER_Y - 133, 120, 270)}>
            <VelSpear />
          </div>
        </motion.div>

        <div
          className="rounded-[50%] border border-vel-gold-light/70 bg-vel-gold-light/25"
          style={at(210, WATER_Y, 24, 5)}
        />

        <LilyPads />
        {BUDS.map((b, i) => (
          <div key={i} className="sway" style={{ ...at(b.x, b.y, b.size, b.size * 4), animationDelay: `${r2(-i * 2.1)}s` }}>
            <Bud />
          </div>
        ))}
        {LOTUSES.map((l, i) => (
          <div key={i} className="sway" style={{ ...at(l.x, l.y, l.size, l.size * 0.6), animationDelay: `${r2(-i * 1.3)}s` }}>
            <Lotus />
          </div>
        ))}
      </div>

      <Peacock side="left" />
      <Peacock side="right" />

      {/* Gentle shade so the clock, dock and nav icons stay readable */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,12,22,.35),transparent_22%,transparent_84%,rgba(0,12,18,.6))]" />
    </div>
  );
});
