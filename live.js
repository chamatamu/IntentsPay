// IntentsPay — live 1Click API integration (NEAR Intents)
// Reference: https://docs.near-intents.org/integration/distribution-channels/1click-api/quickstart/confidential-swaps
//
// Flow (foreign-to-foreign, the "most partners" path from the docs):
//   1. POST /v0/quote — get amountOut + a unique depositAddress
//   2. The payer sends the tokens to that depositAddress on the origin chain
//   3. GET /v0/status?depositAddress=… — poll until SETTLED / FAILED
//
// Confidentiality: with a valid partner API key, `confidentiality: "basic"` makes
// the swap settle on the NEAR private shard (FAR). Without it the API rejects
// confidential quotes (401), so we fall back to a standard quote — same mechanics.

const ONECLICK = process.env.ONECLICK_API_BASE || "https://1click.chaindefuser.com";
const API_KEY = process.env.ONECLICK_API_KEY || "";
const NEAR_ACCOUNT = process.env.NEAR_ACCOUNT_ID || "";

const authHeaders = () => (API_KEY ? { "X-API-Key": API_KEY } : {});

// Verified against GET /v0/tokens (2026-12-22)
// destinationChain: "near" for Telegram users (.near accounts), "eth" for 0x addresses
const TOKENS = {
  NEAR: { near: "nep141:wrap.near", decimals: 24 },
  USDC: {
    near: "nep141:17208628f84f5d6ad33f0da3bbbeb27ffcb398eac501a31bd6ad2011e36133a1",
    eth: "nep141:eth-0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48.omft.near",
    arb: "nep141:arb-0xaf88d065e77c8cc2239327c5edb3a432268e5831.omft.near",
    base: "nep141:base-0x833589fcd6edb6e08f4c7c32d4f71b54bda02913.omft.near",
    decimals: 6,
  },
  USDT: {
    near: "nep141:usdt.tether-token.near",
    eth: "nep141:eth-0xdac17f958d2ee523a2206206994597c13d831ec7.omft.near",
    decimals: 6,
  },
};

export function supportedAsset(asset) {
  return TOKENS[asset?.toUpperCase()] || null;
}

function toBaseUnits(amount, decimals) {
  const [i, f = ""] = String(amount).split(".");
  const frac = (f + "0".repeat(decimals)).slice(0, decimals);
  return i + frac;
}

/**
 * Request a live quote for a payment.
 *   origin: always NEAR mainnet tokens (payer deposits on NEAR / any origin the API offers)
 *   destinationChain: "near" (Telegram user) or "eth"/"arb"/"base" (0x address)
 * Returns { quote, confidential, depositAddress, amountOutFormatted, timeEstimate }
 */
export async function requestQuote({ amount, asset, destinationChain, destinationAddress }) {
  const tok = TOKENS[asset?.toUpperCase()];
  if (!tok) throw new Error(`Unsupported asset: ${asset}. Try NEAR, USDC, or USDT.`);
  const destAsset = tok[destinationChain];
  if (!destAsset) throw new Error(`Asset ${asset.toUpperCase()} is not available on ${destinationChain}.`);
  if (!NEAR_ACCOUNT) throw new Error("NEAR_ACCOUNT_ID not configured.");

  const body = {
    dry: false,
    swapType: "EXACT_INPUT",
    slippageTolerance: 100, // 1%
    originAsset: tok.near,
    depositType: "ORIGIN_CHAIN",
    destinationAsset: destAsset,
    amount: toBaseUnits(amount, tok.decimals),
    recipient: destinationAddress,
    recipientType: "DESTINATION_CHAIN",
    refundTo: NEAR_ACCOUNT,
    refundType: "ORIGIN_CHAIN",
    deadline: new Date(Date.now() + 24 * 3600 * 1000).toISOString().replace(/\.\d{3}Z$/, ".000Z"),
  };

  // Confidential first (if key present); standard fallback on 401
  if (API_KEY) {
    const r = await fetch(`${ONECLICK}/v0/quote`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ ...body, confidentiality: "basic" }),
    });
    if (r.ok) {
      const d = await r.json();
      if (d.quote) return pack(d.quote, true);
    }
  }

  const r2 = await fetch(`${ONECLICK}/v0/quote`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(body),
  });
  const d2 = await r2.json();
  if (!r2.ok || !d2.quote) throw new Error(d2.message || `Quote failed (HTTP ${r2.status})`);
  return pack(d2.quote, false);
}

function pack(q, confidential) {
  return {
    quote: q,
    confidential,
    depositAddress: q.depositAddress,
    amountInFormatted: q.amountInFormatted,
    amountOutFormatted: q.amountOutFormatted,
    timeEstimate: q.timeEstimate,
  };
}

/**
 * Poll deposit status.
 * Returns { status, settled, failed, details }
 */
export async function pollStatus(depositAddress) {
  const r = await fetch(`${ONECLICK}/v0/status?depositAddress=${depositAddress}`, { headers: authHeaders() });
  const d = await r.json();
  const status = d.status || "UNKNOWN";
  return { status, settled: status === "SETTLED", failed: status === "FAILED" || status === "REFUNDED", details: d.swapDetails || {} };
}
