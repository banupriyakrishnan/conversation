/* Speeds and music. All times are in milliseconds. */

/** false = no motion anywhere: everything simply appears. true = animated. */
export const animations: boolean = false;

export const timing = {
  introLength: 2400, // wallpaper, Vel and clock entrance
  notificationDelay: 2500, // wait after the home screen settles
  notificationReturn: 3000, // wait after it is swiped away
  notificationNudge: 6000, // untouched for this long: one soft bounce

  chatStart: 900, // pause before the first message
  gap: 600, // base pause between messages
  readPerChar: 16, // extra pause per character of the previous message
  readMax: 1300, // ...up to this much
  typingMin: 700, // SK's "typing…" time
  typingMax: 2200,
  typingPerChar: 45,
  readReceipt: 600, // grey ticks turn blue after this
  endDelay: 1600, // pause between the last message and the ending
};

export const audio = {
  /** Put a file in /public/audio and name it here, e.g. "/audio/flute.mp3".
   *  While this is null a soft temple bell is generated in the browser. */
  ambientSrc: null as string | null,
  ambientVolume: 0.35,
  bellEvery: 7000, // gap between generated bells
};

/** Opens when SK's brown heart is tapped. Files live in /public/media. */
export const heartVideo = {
  heart: "🤎",
  song: "/media/song.mp4", // only its sound is used
  clips: ["/media/ring.mp4", "/media/wedding.mp4", "/media/couple.mp4"], // played in order; the song repeats until the last one ends
};

/** Shown when the smiley in the message bar is tapped. Separate with spaces. */
export const emojis = (
  "🤎 ❤️ 🩷 💕 💖 💞 💘 🫶 " +
  "🫳🏻 🫴🏻 " +
  "🥹 🫂 😘 🤗 🥰 😍 😚 😊 " +
  "😂 🤣 😄 😁 😅 😉 😌 🤭 " +
  "😭 😢 🥺 😔 😞 😤 😡 🙄 " +
  "😴 🤔 😎 🤩 😋 😜 🙈 😳 " +
  "👍 👎 👌 🙏 👏 🤝 💪 👋 " +
  "✨ 🔥 🎉 🎂 🌹 🪷 🦚 🌙 " +
  "🥤 🍫 🍦 🍕 ☕ 🎵 📞 💯"
).split(" ");
