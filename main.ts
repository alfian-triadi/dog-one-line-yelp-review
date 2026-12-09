import { mkdirSync, writeFileSync } from "node:fs";

// Revision: tightened the cause-and-effect chain (doorbell -> bark ->
// retreat -> inedible paper tribute) so the dog-logic lands before the
// punchline, and swapped the semicolon for a dash so the last line hits.
const entry =
  "★★★★★ The mailman rings MY doorbell, I bark, he retreats, leaving paper I can't eat. 400 days undefeated — see you tomorrow, coward.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
