# A message for you 🤎

An interactive phone-story card: Vel home screen → notification → chat → ending.

## Run it

    npm install
    npm run dev        # http://localhost:3000

To try it on your phone, join the same Wi-Fi and open `http://<your-computer-ip>:3000`.

## Change things

| What | Where |
| --- | --- |
| Messages, times, name, final line | `data/chat.ts` |
| Speeds and pauses | `data/settings.ts` |
| Music | put a file in `public/audio`, set `ambientSrc` in `data/settings.ts` |
| Interface colours | `tailwind.config.ts` |
| Wallpaper art and its colours | `components/home/VelWallpaper.tsx` |
| Heart pattern | `components/chat/HeartPattern.tsx` |
| Link preview text / picture | `app/layout.tsx` / `app/opengraph-image.jpg` (1200 × 630) |

## Controls

Tap: next message. Hold: pause. Drag: scroll back. Swipe the notification up to dismiss it.
Keyboard: Enter opens the notification, Space = next, P = pause.

## SK's replies

1. Your own lines in `replies` (`data/chat.ts`) always win.
2. Anything else is answered by Claude, in the style described in `data/sk.ts`.
3. Without a key, or if Claude can't be reached, `backupReplies` are used.

To switch the AI on, copy `.env.example` to `.env.local`, paste a Claude API key
from https://platform.claude.com, and restart `npm run dev`. On Vercel, add
`ANTHROPIC_API_KEY` under Project > Settings > Environment Variables, then redeploy.
Set a monthly spend limit in the Claude Console: anyone with the link can use the chat.

Messages the AI answers are sent to Anthropic's API. The card itself saves nothing.

## Deploy to Vercel

    npx vercel          # first time: log in and accept the defaults
    npx vercel --prod   # publish

Or push the folder to GitHub and import it at vercel.com/new. Add the key as described above.
With a custom domain, set `NEXT_PUBLIC_SITE_URL=https://your-domain` in Vercel so
the link preview uses it.
