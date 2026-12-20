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
| `/history` | View recent transactions |
| `/help` | Quick guide |

All commands also work via **inline buttons** (💰 Check Balance, 📤 Pay Someone, 📊 History, ❓ Help, ⚡ Split Bill, 🎉 Tip, 🌧️ Rain, 🏠 Home).

## Getting started

### 1. Get a Telegram bot token

Chat with [@BotFather](https://t.me/BotFather) → `/newbot` → name your bot → copy the token.

### 2. Configure

```bash
cp .env.example .env
# edit .env — set BOT_TOKEN
```

### 3. Run

```bash
npm install
node bot.js
```

Bot runs in `demo` mode by default (no API key needed). Set `BOT_MODE=live` and add `ONECLICK_API_KEY` + `NEAR_PRIVATE_KEY` for real confidential settlements.

### 4. Try it

Message your bot on Telegram:
- `/start` — get your account
- `/pay @yourself 5 USDC` — test a payment
- `/history` — see it logged

## Live mode (production)

For real confidential settlements, you need:

1. **NEAR Intents 1-Click API key** — request at [partners.near-intents.org](https://partners.near-intents.org/)
2. **NEAR account** with an intent-signing key pair
3. Set `BOT_MODE=live` and fill `ONECLICK_API_KEY` + `NEAR_PRIVATE_KEY` in `.env`

The bot then calls the 1Click Swap API with `confidentiality: "basic"` (or `"advanced"`), and settlement happens on the FAR private shard.

## Tech stack

- **Telegram Bot API** via [grammy](https://grammy.dev)
- **NEAR Intents 1-Click API** (cross-chain confidential swaps)
- **`@defuse-protocol/intents-sdk`** (intent signing + versioned nonces)
- **Node.js 26** (ESM modules)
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

- [x] Bot with 9 commands + inline buttons (demo mode)
- [ ] Live 1-Click API integration (`confidentiality: "basic"`)
- [ ] Real intent signing with `@defuse-protocol/intents-sdk`
- [ ] Recipient auto-registration (link Telegram username → NEAR account)
- [ ] Group split with request/accept flow
- [x] Landing page + docs
- [x] 3-minute demo video

## Privacy disclaimer

IntentsPay is a demo built for a hackathon. The confidential settlement layer is real (NEAR Intents FAR shard), but the current implementation runs in demo mode by default. For production use, enable live mode and review the [NEAR Intents security model](https://docs.near-intents.org/security-compliance/). As the NEAR Intents documentation states: **deposit and withdrawal to/from the private shard are public transactions** and may be correlatable. IntentsPay makes the swap itself private — it does not make the entire payment chain invisible.

## License

MIT

## Built for

BNB Privacy Hackathon 2026 → [HackQuest](https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon) → NEAR Intents — Confidential Intents
