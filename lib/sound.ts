import { audio } from "@/data/settings";

/* Tiny sound engine. Everything is silent until setSound(true) is called
   from a tap, which is also what browsers require before playing audio. */

let ctx: AudioContext | null = null;
let enabled = false;
let bellTimer: ReturnType<typeof setInterval> | undefined;
let hushed = false; // true while the heart video plays
let music: HTMLAudioElement | null = null;

/** Struck bell: a few inharmonic partials with long, staggered decays. */
function bell() {
  if (!ctx || !enabled || hushed || document.hidden) return;
  const now = ctx.currentTime;
  const partials: [ratio: number, level: number, decay: number][] = [
    [1, 0.09, 5],
    [2.01, 0.05, 3.6],
    [2.76, 0.03, 2.4],
    [5.4, 0.012, 1.2],
  ];
  for (const [ratio, level, decay] of partials) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 440 * ratio;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(level, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + decay);
  }
}

function startBells() {
  clearInterval(bellTimer);
  bell();
  bellTimer = setInterval(bell, audio.bellEvery);
}

function onVisibility() {
  if (!enabled) return;
  if (document.hidden) {
    void ctx?.suspend();
    music?.pause();
  } else {
    void ctx?.resume();
    if (!hushed) void music?.play().catch(() => {});
  }
}

/** Quiet the bell or background music while a video with its own song plays. */
export function hushAmbient(on: boolean) {
  hushed = on;
  if (on) music?.pause();
  else if (enabled) void music?.play().catch(() => {});
}

export function setSound(on: boolean) {
  enabled = on;
  if (!on) {
    clearInterval(bellTimer);
    music?.pause();
    void ctx?.suspend(); // cuts any bell that is still ringing
    return;
  }

  if (!ctx) {
    ctx = new AudioContext();
    document.addEventListener("visibilitychange", onVisibility);
  }
  void ctx.resume();

  if (audio.ambientSrc) {
    if (!music) {
      music = new Audio(audio.ambientSrc);
      music.loop = true;
      music.volume = audio.ambientVolume;
    }
    // Missing or unplayable file: fall back to the generated bell.
    music.play().catch(() => {
      music = null;
      if (enabled) startBells();
    });
  } else {
    startBells();
  }
}

/** Sent message: filtered noise sweeping upwards. */
export function playWhoosh() {
  if (!ctx || !enabled) return;
  const now = ctx.currentTime;
  const length = 0.28;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.Q.value = 1.4;
  filter.frequency.setValueAtTime(500, now);
  filter.frequency.exponentialRampToValueAtTime(2600, now + length);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.16, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start(now);
}

/** Received message: a short soft blip. */
export function playPop() {
  if (!ctx || !enabled) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
  gain.gain.setValueAtTime(0.07, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.15);
}
