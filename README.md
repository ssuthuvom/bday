# The Summer of You Turned Pretty

A mobile-first birthday surprise: a cream-paper scrapbook cover, a weathered
porch box with **eight sealed envelopes** (one per friend, openable in any
order), original “complaint-that-turns-into-a-compliment” entries numbered
**1–10** across the letters, and a final birthday card — signed by everyone,
with a virtual beach-sunrise cake-cutting (candles, confetti and a Happy
Birthday tune) — that unlocks once all eight distinct letters have been opened. Progress is
saved in `localStorage`, so it survives a refresh; **“Seal the letters
again”** in the footer resets it.

Imagery: real photos in `src/assets/` shown as taped Polaroids in the hero
(her solo portrait on top, plus the beach-sunset and matching-tees group
shots), with the remaining group photos in the snapshots strip below.

## Run it locally

```bash
npm install
npm run dev      # open the printed URL (usually http://localhost:5173)
```

Production build:

```bash
npm run build    # outputs dist/
npm run preview  # serve the production build locally
```

The build uses a relative base path, so `dist/` also works when hosted from
a sub-folder on any static host.

## Replace the sample content — one file

Everything personal lives in **`src/content/birthday-content.ts`** (see the
big comment at the top of that file):

| Field | What to change |
|---|---|
| `recipientName` | Her name — one line. |
| `heroInvitation` / `heroIntro` | The cover invitation and intro paragraph. |
| `letters[]` (exactly 8) | For each friend: `friendName`, `signature`, `greeting`, `paragraphs` (one string per paragraph — breaks are preserved verbatim), and `things`. |
| `things` (10 in total across all letters) | Each friend’s complaint-that-turns-sincere entries. They are numbered 1–10 automatically; one friend can carry two entries. |
| `finalWish` | The unlocked birthday card: heading, paragraphs and sign-off. |
| `id` | A unique slug per friend (no spaces). Keep it stable — saved progress is keyed by it. |
| `paper` / `stamp` | Optional envelope colour/stamp decoration. |

The app shows a friendly banner if the counts drift from eight letters /
ten things, so mistakes are easy to spot while editing.

## Notes

- Keyboard: Tab reaches every envelope and control; in a letter, **←/→**
  move between letters and **Esc** closes back to the box. Focus returns
  to the envelope you opened.
- `prefers-reduced-motion` disables animation/transitions and smooth scroll.
- Long letters use a readable serif (Fraunces); handwriting (Caveat) is
  reserved for captions and signatures.
