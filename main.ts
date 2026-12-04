// SOL Tomorrow: The Sharpest Call Wins — make.fun entry.
// Writes a two-sentence Solana price call for Sat 5 Dec 2026 to
// /output/entry.txt. Node stdlib only: no network, no external reads,
// no writes into the repository.
//
// Scorer contract: /output/entry.txt must be UTF-8 text of 1-280
// characters, not only whitespace. The guard below enforces that
// before anything is written, so a bad call fails loudly here
// instead of silently scoring zero.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "SOL pushes to $68–$72 tomorrow: $62–$64 held after the risk-off flush, and short-covering plus a steadier BTC should extend the bounce. A daily close below $62.50 kills the call.";

// Thesis, in one line: SOL bounced off $62.25 (24h low, 4 Dec) and is
// consolidating near $67; the held $62–$64 floor plus BTC stabilising
// favours a grind higher, while a daily close under $62.50 — below
// the floor that just held — invalidates it.
if (CALL.length < 1 || CALL.length > 280 || CALL.trim().length === 0) {
  throw new Error(`CALL must be 1-280 non-whitespace chars, got ${CALL.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
