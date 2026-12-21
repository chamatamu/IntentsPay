
<img width="1920" height="960" alt="Logo, dark" src="https://github.com/user-attachments/assets/bff03676-ece8-49ed-b79b-7b8ceae74677" />




# IntentsPay

**Confidential payments on Telegram, powered by NEAR Intents.**

Pay anyone via Telegram — without broadcasting who paid whom and how much. Settlement happens on NEAR's private shard (FAR), invisible to public indexers.

Built for the **BNB Privacy Hackathon 2026**, track: **NEAR Intents — Confidential Intents** (nominasi: Confidential Payments).

---

## Why

Every onchain payment is public. Salary, rent, freelancer payouts, remittances — anyone watching the chain can see who paid whom and how much. IntentsPay makes that disappear without requiring users to install a wallet or understand crypto.

**Real-world use cases:**
- Freelancer payouts (private by default)
- Paying rent / shared expenses
- Cross-border remittances without exposing family finances
- Group splits where the amount isn't everyone's business

## How it works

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

The user experience is identical to a normal Telegram transfer. The privacy comes from the underlying settlement layer.

## Privacy model

| What's hidden | How |
|---|---|
| Sender identity | Settlement on FAR, not on public NEAR |
| Recipient identity | Same |
| Amount | Same |
| Timing | Approximate (public deposit + withdrawal can be correlated — see disclaimer) |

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
| `/invoice 20 USDC [note]` | Create a private invoice link (amount travels in the link, not on-chain) |
| `/status` | Bot health & stats |
| `/history` | View recent transactions |
| `/help` | Quick guide |

All commands also work via **inline buttons** (💰 Check Balance, 📤 Pay Someone, 📊 History, ❓ Help, ⚡ Split Bill, 🎉 Tip, 🌧️ Rain, 🏠 Home).

## Getting started

### 1. Try it

Message your bot on Telegram:
- `/start` — get your account
- `/pay @yourself 5 USDC` — test a payment
- `/history` — see it logged

## Tech stack

- **Telegram Bot API** via [grammy](https://grammy.dev)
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

## Production roadmap

Done during the hackathon:
- [x] Bot with 13 commands + inline buttons (demo mode)
- [x] Private invoice deep-links — amount never touches the chain
- [x] Incoming-payment notifications across every flow
- [x] Interactive browser demo on the landing page
- [x] Test suite (7 unit tests) + CI on every push
- [x] Dockerfile for one-command deploy
- [x] Landing page + docs

Next up (not yet built — honest about it):
- [ ] Live 1-Click API integration (`confidentiality: "basic"`) — needs an API key from partners.near-intents.org
- [ ] Real intent signing with `@defuse-protocol/intents-sdk`
- [ ] Recipient auto-registration (link Telegram username to NEAR account)
- [ ] Group split with request/accept flow

## Privacy disclaimer

IntentsPay is a demo built for a hackathon. The confidential settlement layer is real (NEAR Intents FAR shard), but the current implementation runs in demo mode by default. For production use, enable live mode and review the [NEAR Intents security model](https://docs.near-intents.org/security-compliance/). As the NEAR Intents documentation states: **deposit and withdrawal to/from the private shard are public transactions** and may be correlatable. IntentsPay makes the swap itself private — it does not make the entire payment chain invisible.

## License

MIT

## Built for

BNB Privacy Hackathon 2026 → [HackQuest](https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon) → NEAR Intents — Confidential Intents
