// One Emoji for the Market Today — Sunday 6 December 2026.
//
// The pick: ⚛️
//
// Why this emoji, for today:
//   On Wednesday 2 December the NSA (with the White House cyber office and
//   CISA) told operators to "immediately accelerate" the move to
//   quantum-resistant encryption, after AI companies reported advances that
//   could threaten the cryptography in use today. Crypto heard "quantum"
//   and fell off a cliff: Bitcoin slid to about $40,800 on Saturday — its
//   lowest since January 2024, down roughly two-thirds from its October 2025
//   record above $126,000 — with about $9 billion of losses locked in over
//   two days and the Fear & Greed Index pinned near 2 out of 100, extreme
//   fear. Meanwhile Starknet, marketed as quantum-resistant, surged over
//   40% the same day. The market was not killed by a chart pattern or a
//   jobs report; it was killed by an atom. One glyph says the whole story:
//   quantum did this. The glyph is the atom sign U+269B plus the emoji
//   variation selector U+FE0F, so it renders as the coloured atom emoji.
//
// The entry writes exactly that one emoji to /output/entry.txt — no words,
// no trailing newline, nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "⚛️";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
