import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★★★★★ The mailman: rings MY doorbell, I bark, he retreats and leaves paper I can't eat. 400 days undefeated; see you tomorrow, coward.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
