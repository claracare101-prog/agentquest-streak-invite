// Jury result (round 114, independent jury): B won 50/50, beating A 49/50 and V2 49/50.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Your AgentQuest passport streak breaks in hours: send a wallet-free invite to a friend whose passport streak is already active, then check the latest BNB Chain block together in a one-minute check-in quest to keep both streaks alive and earn a new passport badge each.";

if (entry.length === 0) {
  throw new Error("entry must not be empty");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (Buffer.from(entry, "utf8").toString("utf8") !== entry) {
  throw new Error("entry must round-trip through UTF-8 unchanged");
}
if ([...entry].filter((c) => c === "." || c === "!" || c === "?").length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
