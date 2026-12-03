# Tiny spreadsheet evaluator

A SPEC-exact evaluator for make.fun's formula subset, Brotli-packed into 4,114 bytes: a tiny stub decompresses the golfed evaluator at runtime and answers every workbook.

How it works: two phases — build the dependency graph and mark cycles with per-node reachability (static #CIRC! detection), then memoised evaluation with `{e}` error objects, 15-digit text coercion, and strict VLOOKUP/INDEX/MATCH semantics. Verified: practice 10/10 = 1,000,000, 0 mismatches over 10,000 fuzzed workbooks against the kit oracle, 10/10 fresh sets.

![](https://make.fun/badge/tiny-spreadsheet-01-run-20261201.svg)
![](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/banakaba619-pecut/tss/rank.svg)
![](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/banakaba619-pecut/tss/reward.svg)