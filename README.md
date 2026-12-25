<img width="1920" height="960" alt="Logo, dark" src="https://github.com/user-attachments/assets/bff03676-ece8-49ed-b79b-7b8ceae74677" />

# IntentsPay

**Confidential payments on Telegram, powered by NEAR Intents.**

Pay anyone via Telegram — without broadcasting who paid whom and how much. Settlement happens on NEAR's private shard (FAR), invisible to public indexers.

**Live bot: [@Intentspaybot](https://t.me/Intentspaybot)** · Built for the **BNB Privacy Hackathon 2026**, track: **NEAR Intents — Confidential Intents**

---

## Why

Every onchain payment is public. Salary, rent, freelancer payouts, remittances — anyone watching the chain can see who paid whom and how much. IntentsPay makes that disappear without requiring users to install a wallet or understand crypto.

**The distribution advantage:** Telegram has ~900M+ users — no new app, no seed phrase, no onboarding cliff. IntentsPay meets users where they already are, and makes privacy the default instead of an opt-in feature.

**Real-world use cases:**
- Freelancer payouts (private by default)
- Paying rent / shared expenses
- Cross-border remittances without exposing family finances
- Group splits where the amount isn't everyone's business

## Features

### 🎛️ Menu grid — zero typing required
A persistent button menu sits above the keyboard (like professional trade bots):

```
💼 My Wallet   💸 Pay
⚡ Split Bill  🙏 Request
🧾 Invoice     📜 History
⚙️ Status      ❓ Help
✖️ Close Menu
```

- Open with `/start` or `/menu`, close with ✖️ (or `/cancel`)
- **Guided payments**: tap 💸 Pay → send `@user 10 USDC` → done. No slash commands needed
- **Natural-language payments**: `@budi 10 USDC`, `0xabc… 10 USDC`, or `alice.near 5 USDC` typed as plain text just works — in DMs *and* groups
- Balance & history stay private: in groups the bot refuses to show them and points you to a DM

### 🧾 Private invoices
`/invoice 20 USDC [note]` mints a deep-link. The amount travels inside the link — never on-chain. The recipient taps 💸 Pay and settles privately.

### 🎉 Social payments (groups)
- `/tip @user 10 USDC` — tip someone (or reply-tip without a username)
- `/rain 20 USDC` — distribute to active group members
- `/airdrop 50 USDC` — distribute to the whole group

### 📊 Paginated history
`/history` shows 5 transactions per page, newest first, with ⬅️ / ➡️ navigation (up to 50 recent txs).

## How it works

**Architecture (live mode):**

```
User: /pay @friend 10 USDC
        ↓
   IntentsPay bot
        ↓
   NEAR Intents 1-Click API (confidentiality: "basic")
        ↓
   Private Relay (authenticated WebSocket)
        ↓
   FAR private shard — settlement executed with shielded balances
        ↓
   "Sent ✓" (both parties see confirmation; public sees nothing)
```

**What runs today (demo mode):** the bot serves the identical UX on an internal ledger with simulated settlement — no funds move, nothing touches a chain. The full 1Click integration (`live.js`: real quotes, unique deposit addresses, settlement tracking via `GET /v0/status`) is implemented and switched on by setting `BOT_MODE=live`; confidential ("basic") quotes additionally require a partner key, so the public bot runs in demo mode until then.

The user experience is identical to a normal Telegram transfer in both modes. The privacy comes from the underlying settlement layer.

## Privacy model

| What's hidden | How |
|---|---|
| Sender identity | Confidential mode settles on FAR, not on public NEAR |
| Recipient identity | Same |
| Amount | Same |
| Timing | Approximate (public deposit + withdrawal can be correlated — see disclaimer) |

**Where each mode stands:** in **demo mode** (what runs today) nothing is stored or settled publicly at all — the ledger lives on the bot's own server and no funds move. **Live standard mode** (no partner key needed) settles publicly on NEAR Intents — real funds, real chain, but the privacy above does not apply. **Confidential mode** (partner key required) is what delivers this table on real settlement.

**Limitations (we're honest about this):** deposit and withdrawal to/from the private shard are still public transactions. An observer can sometimes correlate them. This is a documented limitation of the 1Click API's "basic" confidentiality mode (see [NEAR Intents docs](https://docs.near-intents.org/integration/distribution-channels/1click-api/quickstart/confidential-swaps)).

## Commands

| Command | Description |
|---|---|
| `/start` | Register and get your private NEAR Intents account |
| `/pay @user 10 USDC` | Pay a Telegram friend |
| `/pay <address> 10 USDC` | Pay any NEAR/other-chain address |
| `/balance` | Check your balance |
| `/split 50 USDC @a @b @c` | Split a bill across a group |
| `/request @user 20 USDC` | Request a payment from someone |
| `/tip @user 10 USDC` | Tip someone in a group (private) |
| `/rain 20 USDC` | Rain crypto on active group members |
| `/airdrop 50 USDC` | Distribute to all group members |
| `/invoice 20 USDC [note]` | Create a private invoice link |
| `/status` | Bot health & stats |
| `/history` | Recent transactions (paginated) |
| `/menu` | Show the button menu |
| `/cancel` | Cancel an in-progress guided payment |
| `/help` | Quick guide |

Prefer tapping? The menu grid covers the common flows, and `@user 10 USDC` typed anywhere is a valid payment.

## Getting started

### 1. Try it

Message [@Intentspaybot](https://t.me/Intentspaybot) on Telegram:
- `/start` — get your account
- `@yourself 5 USDC` — test a payment (no command needed)
- `/history` — see it logged

## Tech stack

- **Telegram Bot API** via [grammy](https://grammy.dev) — reply-keyboard menu, inline keyboards, guided flows
- **NEAR Intents 1-Click API** (cross-chain confidential swaps)
- **`@defuse-protocol/intents-sdk`** (intent signing + versioned nonces)
- **Node.js 26** (ESM modules)
- Test suite (node:test) + GitHub Actions CI
- Dockerfile + systemd service (auto-restart)
- Local JSON store (demo) — swap for a real DB in production

## Architecture

```
Telegram (user)
   ↓ webhook/polling
IntentsPay bot (Node.js)
   ↓ HTTPS
NEAR Intents 1-Click API
   ↓ Private Relay (WS)
FAR private shard (intents.far)
   ↓
Shielded settlement (invisible to public)
```


## Build log

Progress during the hackathon (Dec 20-21, 2026):

**Day 1 — Core product.** Designed the privacy model around NEAR Intents FAR private shard and the 1Click API confidentiality parameter. Built the Telegram bot end-to-end: `/start` with auto-generated private accounts, `/pay` to any Telegram user or chain address, `/balance`, `/split`, `/request`, `/history`, all with inline button navigation. Implemented the confidential settlement pipeline (demo simulation mirroring the real 1Click flow: intent, FAR shard settlement, confirmation). Shipped the landing page on GitHub Pages and published the open-source repo. Submitted the first working version to HackQuest.

**Day 2 — Group economics and hardening.** Added private group payments: `/tip`, `/rain`, `/airdrop` with exact 2-decimal share splitting so no float dust appears in balances. Incoming-payment notifications across every flow, so recipients get a DM with sender, type and new balance. Made `/request` real: the target receives a Pay/Decline button instead of a mock message. Built the differentiating feature: private invoice links (`/invoice`), where the amount never touches the chain and travels only inside a Telegram deep-link payload. Added an interactive browser demo on the landing page so judges can run the full flow without opening Telegram. Production hardening: 7 unit tests with CI green on every push, Dockerfile, systemd auto-restart service, per-user rate limiting, and a `/status` health endpoint. Fixed a deep-link payload bug and verified the full invoice flow live with two accounts.

## Next up (not yet built — honest about it):

- [ ] **Mode 2 — live standard settlement** (`BOT_MODE=live`): quotes, unique deposit addresses and settlement tracking are already implemented in `live.js` (verified against the 1-Click API with `dry:true` quotes). What's missing: one small real-funds end-to-end run — no partner key needed, settlement is public on NEAR Intents.
- [ ] **Mode 3 — confidential settlement on the FAR shard** (`confidentiality: "basic"`): needs a partner key from partners.near-intents.org. Same flow, private settlement — this is what delivers the privacy model above.
- [ ] Real intent signing with `@defuse-protocol/intents-sdk`
- [ ] Recipient auto-registration (link Telegram username to NEAR account)
- [ ] Group split with request/accept flow

## Privacy disclaimer

IntentsPay is a demo built for a hackathon. The confidential settlement layer is real (NEAR Intents FAR shard), but the current implementation runs in demo mode by default. For production use, enable live mode and review the [NEAR Intents security model](https://docs.near-intents.org/security-compliance/). As the NEAR Intents documentation states: **deposit and withdrawal to/from the private shard are public transactions** and may be correlatable. IntentsPay makes the swap itself private — it does not make the entire payment chain invisible.

## License

MIT

## Built for

BNB Privacy Hackathon 2026 → [HackQuest](https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon) → NEAR Intents — Confidential Intents
