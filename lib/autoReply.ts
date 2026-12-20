import { backupReplies, defaultReplies, replies, type Reply } from "@/data/chat";

// Lower case, no punctuation, every emoji its own word, padded so only whole words match.
const clean = (text: string) => {
  const words = text
    .toLowerCase()
    .replace(/\ufe0f/g, "")
    .replace(/\p{Extended_Pictographic}/gu, " $& ")
    .replace(/[^\p{L}\p{M}\p{N}\p{Extended_Pictographic}]+/gu, " ");
  return ` ${words.trim()} `;
};

const last = new Map<Reply["say"], number>();

/** Random, but never the same answer twice in a row. */
function pick(say: Reply["say"]): string[] {
  if (say.length === 0) return [];
  const options = say.map((_, i) => i).filter((i) => say.length === 1 || i !== last.get(say));
  const index = options[Math.floor(Math.random() * options.length)];
  last.set(say, index);
  return [say[index]].flat();
}

function find(list: Reply[], text: string) {
  const said = clean(text);
  return list.find((r) => r.when.some((w) => (r.whole ? said === clean(w) : said.includes(clean(w)))));
}

/** One of your own lines from `replies`, or null if none fits. */
export function exactReply(text: string): string[] | null {
  const rule = find(replies, text);
  return rule ? pick(rule.say) : null;
}

/** Ready-made answer for when the AI can't be reached. */
export function backupReply(text: string): string[] {
  return pick(find(backupReplies, text)?.say ?? defaultReplies);
}

/** SK's answer written by Claude (see app/api/sk/route.ts). Throws if unavailable. */
export async function askSk(lines: { from: string; text: string }[], signal: AbortSignal): Promise<string[]> {
  const res = await fetch("/api/sk", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ lines }),
    signal,
  });
  if (!res.ok) throw new Error(`SK replies: ${res.status}`);
  return ((await res.json()) as { messages: string[] }).messages;
}
