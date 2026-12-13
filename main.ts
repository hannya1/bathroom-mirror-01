// Deadpan, specific, absurd: one sticky note, one joke, well under the gate.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day 12: the mirror still hasn't blinked first, so I'm legally the reflection now.";

if ([...line].length > 200) throw new Error("line exceeds 200 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);
