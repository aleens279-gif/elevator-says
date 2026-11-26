// What the Elevator Would Say — writes one line to /output/entry.txt
// Gate: 100 chars (max 120), one line, no trailing newline.
// Ten years of faithful service, zero gratitude, one very tired elevator.
// (Verified: 100 chars, gate max 120.)
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "I have carried you up",
  "and down for ten years, and",
  "you still press the button",
  "like it owes",
  "you money.",
];

// Join the parts with single spaces into the final line.
const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
