# HackQuest Submission Checklist — NEAR Intents Track

## Link yang dibutuhkan (4 link dari form HackQuest)

1. **GitHub Repository** ✅
   https://github.com/chamatamu/IntentsPay

2. **Live Demo** ✅
   Telegram: @Intentspaybot
   (Coba langsung: /start, /pay, /tip, /rain)

3. **Demo Video** ⏳ (kamu rekam pakai VIDEO-SCRIPT.md)
   Upload ke YouTube (unlisted) atau Google Drive
   Link: [ISI SETELAH UPLOAD]

4. **X/Twitter Thread** ⏳ (copy-paste dari X-THREAD.md)
   Post thread, ambil link tweet pertama
   Link: [ISI SETELAH POST]

---

## Judul Submission
IntentsPay — Confidential Payments on Telegram via NEAR Intents

## Deskripsi (paste ke form)

IntentsPay is a Telegram bot that lets anyone pay anyone privately — without broadcasting who paid whom and how much. Settlement happens on NEAR's private shard (FAR), invisible to public indexers.

### The problem
Every onchain payment is public. Freelancer payouts, rent, remittances, group splits — anyone watching the chain can see who paid whom and how much.

### The solution
Pay via Telegram (3B+ users) with confidential settlement on NEAR Intents. No wallet install, no crypto knowledge needed. Just /pay @friend 10 USDC.

### Features
- /pay — confidential payments to any user/address
- /tip — tip in Telegram groups
- /rain — distribute to active group members
- /airdrop — distribute to all members
- /split — split bills across users
- /balance, /history, /help — full wallet UX
- Inline buttons for all actions

### Privacy model
Settlement on FAR private shard. Public indexers cannot see sender, recipient, or amount. Documented limitation: deposit/withdrawal to/from private shard are public (honest about this).

### Tech
- NEAR Intents 1Click API (confidentiality: "basic")
- FAR private shard settlement
- Telegram Bot API (grammy)
- Node.js ESM
- Open source (MIT)

### Nominasi: Confidential Payments
Target user: freelancers, remittances, salary, anyone who wants payment privacy.

### Production readiness
Working end-to-end flow. Demo mode available. Live mode documented in README.

---

## Langkah Submit

1. Buka https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon
2. Klik "Submit" di track NEAR Intents
3. Isi form:
   - Judul: IntentsPay — Confidential Payments on Telegram via NEAR Intents
   - Deskripsi: paste dari atas
   - GitHub: https://github.com/chamatamu/IntentsPay
   - Demo: https://t.me/Intentspaybot
   - Video: [link video kamu]
   - X thread: [link thread kamu]
4. Submit sebelum deadline (cek tanggal di HackQuest)
5. Simpan screenshot submission = bukti

---

## Setelah Submit

- Monitor email untuk konfirmasi
- Siapkan diri kalau diminta demo live
- Jaga repo tetap update
- Balas pertanyaan juri dengan cepat
