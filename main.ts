// AgentQuest One Sentence — "One Sentence to Grow AgentQuest" (make.fun)
// Writes the single winning sentence to /output/entry.txt, byte-for-byte, every run.
//
// Entry D4 (261 characters, one sentence) — independent jury R113: 50/50 LOLOS,
// beating Q 46/50 and V1 49/50; self-jury 5/5 duels. See xingchi-24h/ROUND-113.md.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "When your AgentQuest passport streak has only hours left before breaking, send a wallet-free invite to a friend with an active AgentQuest passport streak; do a one-minute BNB Chain check-in together to keep both streaks alive and earn a new passport badge each.";

// Runtime self-check: the gate accepts one sentence of UTF-8 text, not only
// whitespace, with no leading or trailing whitespace. Fail loudly instead of
// writing an invalid entry.
const chars = [...LINE];
if (chars.length < 1) {
  console.error("entry must not be empty");
  process.exit(1);
}
if (LINE !== LINE.trim()) {
  console.error("entry must not start or end with whitespace");
  process.exit(1);
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  console.error("entry must be valid UTF-8");
  process.exit(1);
}
if ((LINE.match(/[.!?]/g) || []).length !== 1) {
  console.error("entry must be exactly one sentence");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
