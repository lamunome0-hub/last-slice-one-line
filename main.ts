// Last Slice, One Line — variant A (make.fun one-liner entry).
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: the last slice speaks to the fridge light — its only audience —
// then turns on the hand that closed the lid: its "later" became a person
// who died of old age waiting, so the punch lands on the concrete night
// in the box instead of a vague complaint about being unwanted.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Fridge light, you're my only fan — the hand that closed this lid said 'later,' and later died of old age.`;

// The gate accepts exactly 1–140 characters on a single line — refuse
// to write anything else rather than submit an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
