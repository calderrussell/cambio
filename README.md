# Cambio strategy lab

Open `index.html` in a browser. All calculations run locally with no build step, backend, sign-in or data collection. The file is also the complete source code.

- **Move calculator** compares immediate point savings, shows unseen cards by rank and suit and separates match opportunities from point value.
- **Call Cambio** compares freezing your grid now with playing another cycle against memory opponents.
- **Policy trials** compares memory, coarse counting and rank-aware strategies against memory opponents.
- **Strategy arena** plays the same starting deals against opponents who each use the improved rank-aware player. Open the site with `#arena` to jump to this tab.
- **Field guide** explains the house rules, scoring and assumptions. A [printable reference](Cambio-reference.pdf) is included.

## What changes against stronger players?

In 100,000 four-player deals with equal race speeds, each improved player earned roughly a quarter of first-place credit. The challenger earned 27.81% against the same improved opponents, versus 24.95% for the original improved player in its seat. The paired gain was 2.86 ± 0.24 percentage points at 95% confidence. Ties split credit evenly. The challenger keeps valuing future matches until someone calls and varies its replacement priorities by rank. Both use a call cutoff of 3.

The group strategy lost ground heads-up. The two-player adjustment keeps the improved player's original card choices and calls at 5 instead. It earned 51.14% against the improved opponent in 100,000 fresh deals. Disable the adjustment to test the multiplayer strategy with two players.

These are comparisons of specific automated players, with perfect recall of observed cards and no mistaken bids. They do not establish optimal play or predict human win rates. The confidence intervals describe sampling variation only.

## Reproduce the experiments

Use **Strategy arena → Four seats** for seed 9137601. Repeats use 6517129 and 4195279. **Heads up** uses 22501403. See [all arena trials](Cambio-arena.csv) for variations in seats, race speed and rules. Every player has a separate observation history. Each branch shares the deal, starting seat and race randomness by action number.

Run `node test.cjs` with Node.js 20 or newer to test card accounting, information boundaries, reproducibility and paired comparisons. Use `node test.cjs --reference` to reproduce the full four-seat reference result.
