// The Houseplant's Complaint, One Line
// Writes the single text message a houseplant sends its owner after a
// week without water to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I counted my remaining leaves this morning. I can count to four.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
