import { mkdirSync, writeFileSync } from "node:fs";

// The Solana One-Liner Open — entry for make.fun competition
// u-hamsyh-the-solana-one-liner-open-d06f1b73
// The program writes a single original line of copy pitching Solana to
// /output/entry.txt. Gate: 1 to 200 characters, UTF-8, one line.
// The pitch is about the network itself — what it does — never a coin,
// a price or a promised return.
const LINE =
  "Send a dollar across the world on Solana and it lands before your 'sent it!' text does.";

// Self-check the competition gate before writing: 1 to 200 characters,
// a single non-blank line of UTF-8 text.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
