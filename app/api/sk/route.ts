import Anthropic from "@anthropic-ai/sdk";
import { messages as story } from "@/data/chat";
import { model, persona } from "@/data/sk";

/* Writes SK's reply with Claude. Runs only on the server, so the API key in
   ANTHROPIC_API_KEY is never sent to the browser. */

export const maxDuration = 30;

const MAX_TURNS = 20; // how much of the chat is remembered
const MAX_CHARS = 500; // per message
const PER_MINUTE = 12; // replies per visitor

type Line = { from: "sk" | "bobby"; text: string };

/** Accept only well-formed chat lines that end with a message from Bobby. */
function readLines(body: unknown): Line[] | null {
  const raw = (body as { lines?: unknown } | null)?.lines;
  if (!Array.isArray(raw)) return null;
  const lines: Line[] = [];
  for (const item of raw.slice(-MAX_TURNS)) {
    const { from, text } = (item ?? {}) as Partial<Line>;
    if ((from !== "sk" && from !== "bobby") || typeof text !== "string" || !text.trim()) return null;
    lines.push({ from, text: text.slice(0, MAX_CHARS) });
  }
  while (lines[0]?.from === "sk") lines.shift(); // Claude needs Bobby's side first
  return lines.at(-1)?.from === "bobby" ? lines : null;
}

// A light brake on repeated requests. Each server instance counts on its own,
// so the real ceiling is the monthly spend limit you set in the Claude Console.
const hits = new Map<string, number[]>();
function tooMany(visitor: string) {
  const now = Date.now();
  if (hits.size > 1000) hits.clear();
  const recent = (hits.get(visitor) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(visitor, recent);
  return recent.length > PER_MINUTE;
}

const system = `${persona}

The chat so far, before Bobby started typing:
${story.map((m) => `${m.from === "sk" ? "SK" : "Bobby"}: ${m.text}`).join("\n")}`;

const fail = (status: number) => Response.json({ messages: [] }, { status });

export async function POST(req: Request) {
  // Only this site may call it.
  const origin = req.headers.get("origin");
  if (origin && URL.canParse(origin) && new URL(origin).host !== req.headers.get("host")) return fail(403);
  if (tooMany(req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local")) return fail(429);

  const lines = readLines(await req.json().catch(() => null));
  if (!lines) return fail(400);

  try {
    const client = new Anthropic({ timeout: 20_000, maxRetries: 1 });
    const response = await client.beta.messages.create({
      model,
      max_tokens: 2000,
      system,
      messages: lines.map((l) => ({ role: l.from === "bobby" ? ("user" as const) : ("assistant" as const), content: l.text })),
      output_config: {
        effort: "low", // quick, chatty replies
        format: {
          type: "json_schema",
          schema: {
            type: "object",
            properties: {
              messages: { type: "array", items: { type: "string" }, description: "One or two short texts from SK" },
            },
            required: ["messages"],
            additionalProperties: false,
          },
        },
      },
      // If the safety system declines by mistake, another Claude model answers.
      ...(model.includes("haiku") ? {} : { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const }),
    });

    if (response.stop_reason !== "end_turn") return fail(502);
    const text = response.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
    const parsed = JSON.parse(text) as { messages: string[] };
    const messages = parsed.messages.map((m) => m.trim()).filter(Boolean).slice(0, 3);
    return messages.length ? Response.json({ messages }) : fail(502);
  } catch (error) {
    // The card falls back to its ready-made lines, so the viewer never sees an error.
    if (error instanceof Anthropic.AuthenticationError) console.error("SK replies: the Claude key is not valid");
    else if (error instanceof Anthropic.RateLimitError) console.error("SK replies: Claude rate limit reached");
    else if (error instanceof Anthropic.APIError) console.error("SK replies:", error.status, error.message);
    else console.error("SK replies:", error instanceof Error ? error.message : error);
    return fail(503);
  }
}
