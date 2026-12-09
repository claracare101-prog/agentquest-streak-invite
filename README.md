# agentquest-streak-invite

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/claracare101-prog/agentquest-streak-invite/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/claracare101-prog/agentquest-streak-invite/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

One sentence to grow AgentQuest:

> When your AgentQuest passport streak has only hours left before breaking, send a wallet-free invite to a friend with an active AgentQuest passport streak; do a one-minute BNB Chain check-in together to keep both streaks alive and earn a new passport badge each.

It turns a streak about to break into a shared rescue: invite a friend who already has an active passport streak, check in together for one minute on BNB Chain, and keep both streaks alive while each earning a new passport badge — no wallet needed to send the invite.

## Run

```sh
node main.ts
```

This writes the entry sentence to `/output/entry.txt`, byte-for-byte, every run. The script self-checks the entry first (non-empty, no leading or trailing whitespace, valid UTF-8, exactly one sentence) and fails loudly instead of writing an invalid entry.
