# agentquest-streak-invite

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/claracare101-prog/agentquest-streak-invite/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/claracare101-prog/agentquest-streak-invite/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

One sentence to grow AgentQuest:

> Your AgentQuest passport streak breaks in hours: send a wallet-free invite to a friend whose passport streak is already active, then check the latest BNB Chain block together in a one-minute check-in quest to keep both streaks alive and earn a new passport badge each.

The entry turns a breaking passport streak into a shared habit: invite a friend for free (no wallet needed), then do a one-minute check-in quest together — checking the latest BNB Chain block — so both streaks stay alive and each of you earns a new passport badge.

## Run

```sh
node main.ts
```

This writes the sentence byte-for-byte to `/output/entry.txt`. The script self-checks before writing: the text must be non-empty, must not start or end with whitespace, must round-trip through UTF-8 unchanged, and must be exactly one sentence.
