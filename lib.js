// IntentsPay — pure helpers (no Telegram, no I/O). Safe to import from tests.

// Display helper: trims float dust (118.999999 -> "119" / 6.5 -> "6.50")
export function money(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return "0";
  return Number.isInteger(v) ? String(v) : v.toFixed(2);
}

// Deterministic fake NEAR account for demo mode (never used for live signing)
export function demoAccountFor(telegramId) {
  const hash = Array.from(String(telegramId)).reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return `intentspay-${hash.toString(36)}.near`;
}

// Split an amount across n recipients, 2dp, remainder added to the last share
// so the parts always sum to the exact input.
export function computeShares(amount, n) {
  if (!Number.isFinite(amount) || amount <= 0) throw new Error("Amount must be positive.");
  if (!Number.isInteger(n) || n <= 0) throw new Error("Recipient count must be a positive integer.");
  const base = Math.floor((amount / n) * 100) / 100;
  const shares = Array.from({ length: n }, () => base);
  let remainder = Math.round((amount - base * n) * 100) / 100;
  shares[n - 1] = Math.round((shares[n - 1] + remainder) * 100) / 100;
  return shares;
}

// Look up a user by @username (case-insensitive) in state.users
export function findUserByUsername(state, raw) {
  const uname = String(raw || "").replace(/^@/, "").toLowerCase();
  return Object.entries(state.users || {}).find(
    ([, u]) => (u.username || "").toLowerCase() === uname
  ) || null;
}

// Format a transaction confirmation line (used by tip/pay/split replies)
export function intentShort(intentHash) {
  return String(intentHash || "").slice(0, 14) + "…";
}
