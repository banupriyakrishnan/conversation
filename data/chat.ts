/* ────────────────────────────────────────────────────────────
   THE CONVERSATION: this is the only file you need to edit.

   from   "sk" (left) or "bobby" (right)
   type   "text" (default) | "emoji" (large, no bubble) | "deleted"
   text   the message. For "deleted" you can leave it as "".
   time   optional, e.g. "2:05 PM". Leave it out to show the current time
   delay  optional extra pause BEFORE this message, in ms
   ──────────────────────────────────────────────────────────── */

export const contact: { name: string; avatar: string | null } = {
  name: "SK🤎✨",
  avatar: null, // or a picture in /public, e.g. "/sk.jpg"
};

export const me = { name: "Bobby" };

export type Msg = {
  from: "sk" | "bobby";
  type?: "text" | "emoji" | "deleted";
  text: string;
  time?: string; // e.g. "2:05 PM"; left out = current time
  delay?: number; // optional extra pause in ms
};

export const messages: Msg[] = [
  { from: "sk", text: "bby" },
  { from: "bobby", type: "emoji", text: "🥹" },
  { from: "sk", type: "emoji", text: "🫂" },
  { from: "sk", text: "una romba miss panen" },
  { from: "bobby", text: "nanum than miss panen" },
  { from: "bobby", text: "its oky ithalam oru phase than" },
  { from: "bobby", text: "rendu perum hurt aagirkom inimel happy together ah vazhthu katvom 🫂" },
  { from: "sk", text: "first lanthu start panlama" },
  { from: "sk", type: "emoji", text: "🫴🏻" },
];

export type Reply = {
  when: string[]; // words or emoji to look for; capitals and punctuation don't matter
  whole?: boolean; // true = only when that is the entire message
  say: (string | string[])[]; // one is picked at random; ["one", "two"] sends both in a row
};

/* YOUR lines: SK always answers these exactly as written. The first match wins.
   Anything not listed here is answered by the AI (its style is in data/sk.ts). */
export const replies: Reply[] = [
  // Safety first: if someone types this, point them to real help (14416 = Tele-MANAS, India)
  {
    when: ["suicide", "saganum", "saaganum", "sethuruven", "sethuduven", "sagalam", "want to die", "kill myself", "last breath"],
    say: [["apdi lam sollatha bby", "ipove unaku nambikaiyana oruthar kita pesu", "14416 ku call pannu, free than, tamil la pesalam 🫂"]],
  },
  {
    when: ["ena panra", "enna panra", "ena pandra", "enna pandra", "ena panre", "enna panre"],
    say: ["ofc", "ipothan veetuku vanthan", "summathan irkan", "enga da en chlo kanum nu thednen vanta neeye"],
  },
  {
    when: ["good morning", "gud morning", "good mrng", "gud mrng", "gm"],
    say: ["gm chlo", "gud mrng mandaiya", "good morning bby"],
  },
  {
    when: ["saptiya", "saaptiya", "saptaya", "sapdiya"],
    say: [["done", "nee ate ah?"]],
  },
  {
    when: ["enga pona", "enga ponna", "enga pone", "enga poita"],
    say: ["kadikee"],
  },
  {
    when: ["nee than pesnum", "nee than pesanum", "pesnum", "skrom va", "sekrom va", "seekrom va"],
    say: [["idea irku varen", "un niyabagamavey irku"]],
  },
  {
    when: ["aprm", "apram", "aprom", "apuram", "apparam"],
    whole: true,
    say: ["veetla ellam okay ah"],
  },
  {
    when: ["rosemilk venuma", "rosemilk venumaa", "rose milk venuma", "rose milk venumaa", "rosemilk", "rose milk"],
    say: ["milk shake than venum"],
  },
  {
    // Holding hands: SK answers with the brown heart, which opens the video
    when: ["🫳🏻", "🫴🏻"],
    say: ["🤎"],
  },
  {
    when: ["bby", "baby"],
    whole: true,
    say: ["ena chlo...."],
  },
];

/* Used only when the AI can't be reached (no key, no internet, limit reached). */
export const backupReplies: Reply[] = [
  {
    when: ["love u", "love you", "luv u", "luv you"],
    say: ["love u too", "na than first solla vanthan"],
  },
  {
    when: ["miss u", "miss you", "miss panren", "miss panen", "miss panran"],
    say: ["na um than chlo", "same here, romba naal aana mathiri iruku"],
  },
  {
    when: ["good night", "gud night", "gud nyt", "good nyt", "gn"],
    say: ["gn chlo", "gn, phone vechutu thoongu"],
  },
  {
    when: ["sorry", "sry", "manichidu"],
    say: ["paravala vidu", "oky, inimel sanda venam"],
  },
  {
    when: ["kovam", "kovama", "angry"],
    say: ["kovam lam illa", "konjam irunthuchu, ipo illa"],
  },
  {
    when: ["sad", "kastama", "kashtama", "feel panren", "crying", "😭", "😢"],
    say: [["ena achu", "sollu, ketutu than irukan"]],
  },
  {
    when: ["fever", "tired", "headache", "thala vali", "thalavali"],
    say: ["konjam rest edu, aprm pesalam"],
  },
  {
    when: ["epdi iruka", "epdi irka", "how are you", "how r u"],
    say: [["nalla irukan", "nee epdi iruka?"]],
  },
  {
    when: ["enga iruka", "enga irka", "where are you", "where r u"],
    say: ["veetla than"],
  },
  {
    when: ["innum illa", "sapdala", "sapidala", "not yet"],
    say: ["first poi sapdu, aprm pesalam"],
  },
  {
    when: ["saptachu", "sapten", "saptan", "saptutan"],
    say: ["ena sapta?"],
  },
  {
    when: ["thoonga poren", "thookam", "sleepy"],
    say: ["sari poi thoongu, kalaila pesalam"],
  },
  {
    when: ["office", "work", "velai", "busy"],
    say: ["oky mudichitu msg pannu"],
  },
  {
    when: ["umma", "kiss", "😘"],
    say: ["😘"],
  },
  {
    when: ["thanks", "thank you", "thank u", "tq"],
    say: ["ithuku lam thanks ah"],
  },
  {
    when: ["bye", "poren", "tata"],
    say: ["oky, pathu po"],
  },
  {
    when: ["hi", "hii", "hiii", "hello", "hey"],
    say: ["hii", "hey, ipo than unna nenachen"],
  },
];

/** ...and when nothing above matches either. */
export const defaultReplies: Reply["say"] = ["burger vangi tharava", "bajji sapda polama", "chlo di nenu", "🫴🏻","mm sollu","apdiya","hmm, aprm?","sari sari 😄","ketutu than irukan, sollu","nee sonna seri than"];

/** Shown on the soft overlay after the last message. */
export const finalLine = "";
