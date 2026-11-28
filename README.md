# tallyhouse-final

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/dftaufiq/tallyhouse-final/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/dftaufiq/tallyhouse-final/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

TallyHouse — a working household budget site for the fictional Okafor family of Portland, Oregon, November 2026, built around one poster idea: the giant number is the money left to live on. A dashboard headlined by $2,976.43 left (of $7,480.00 in, $4,503.57 spent, 39.8% saved), a Payday Plan with a 17-day runway, 45 transactions with search and add (45/45 reconciled), 12 zero-based envelopes, 14 bills and subscriptions (8/14 paid, mark-paid works), 6 savings goals with a $103,735.25 net worth, an 11-month Year Overview with a held-out forecast check displayed with its method (October: $5,032.50 forecast vs $5,042.00 actual, 99.8% accurate), a money-leak audit worth $876 a year, and six live calculators. Every figure on every page is computed from one ledger file, so the pages can never disagree with each other. Static files only, no build step, no network; the first load is a 298-byte bootstrap shell and everything else arrives a moment later by dynamic import.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — Dashboard, Payday Plan, Transactions, Envelopes, Bills & Subscriptions, Goals & Worth, Year Overview, Money Leaks and Tools are all hash routes in the top nav.

---

<sub>Entered on [make.fun](https://make.fun/?ref=bqc0tvks&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
