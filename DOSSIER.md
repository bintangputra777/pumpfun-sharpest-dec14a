# Dossier — pumpfun-sharpest-dec14a

Competition: u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3, $2 top 8,
free, closes 2026-12-14T04:30Z. Harness pumpfun-replay/v2: 10 SOL capital,
max 5 open positions, order cap 1% of real reserve, 2-slot latency, fees
95+30 bps curve + 0.000105 SOL tx. Final = future frozen 6h window; guardrails
round trips >=0.01 SOL on >=20 coins, drawdown <=50%; prize only if net PnL > 0.

Method: own TypeScript strategy (strategy.ts) over the kit SDK vendored
unchanged (vendor/makefun-bot.ts). Backtested with the kit's local engine port
(baselines/pilot/momentum/tools/sim.ts) on the kit 24h dev dataset, plus four
6h slices. Parameter sweeps (~30 variants) showed: loose momentum entries lose
heavily (-2.61 SOL/24h at first defaults), scaling in hurts, selectivity
(mature curves, broad buyer base, accelerating inflow, near window high) and
small fixed size cut losses by ~100x. Chosen params sit in a flat region:
age 5000-12000, nearHigh 0.95-0.98, size 0.06-0.12 all land -0.02..-0.05 SOL/24h.

Results (dev 24h): net -0.0261 SOL, 80 fills, 33 coins, 40 trips, 6 wins,
max DD 0.5%, 2 rejected. 6h slices: -0.0106 / -0.0371 / +0.0023 / -0.0051.
Baselines same window: pilot momentum -9.387, reversion -4.016, sniper -0.489,
hold cash 0, probe-only guardrail trips -0.0135 (no upside, never positive).
Honest odds: dev window suggests slightly negative expectancy after fees; the
bot's edge is loss minimization plus runner capture via trailing stop, so a
final window with a few strong runners can flip it positive while most churn
bots bleed. Deterministic: no clock/random; verified two identical runs.
