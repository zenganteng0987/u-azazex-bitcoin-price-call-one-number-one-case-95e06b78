import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Call: one number, one case.
// Target: BTC/USD at 21:00 WIB (14:00 UTC), 5 December 2026.
// Deterministic: no network, no randomness — writes the chosen call verbatim.
const ENTRY =
  "BTC $54,750 at 21:00 WIB, 5 Dec. The NSA quantum-warning crash flushed $2.64B of longs to $50,819 with daily RSI at 17.9 — the most oversold in years. Sellers are exhausted, so price bounces to just under the $55,029 1h lower high. Break below $49,500 kills the call.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
