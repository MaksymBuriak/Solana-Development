# 🚀 Solana Wallet Script — Airdrop, Balance Check, and Transfer

A simple TypeScript script that:

- Connects to the Solana **Devnet**
- Creates a new Solana wallet (Keypair)
- Requests an **airdrop of 1 SOL**
- Checks the balance of the wallet
- Transfers **0.5 SOL** to a recipient wallet (defined in `.env`)

---

## 🔧 Installation

1. Clone the repo and install dependencies:

```bash
npm install
```

2. Create a `.env` file and add the recipient public key:

```env
RecipientWallet=YourRecipientWalletAddressHere
```

---

## ▶️ Run the Script

```bash
npx tsx src/main.ts
```

You should see:

- Airdrop transaction signature
- Wallet balance
- Transfer confirmation and transaction signature

---

## 📄 File Overview

- `src/main.ts` — The main script that handles the full flow
- `.env` — Stores your recipient wallet

---

## 🛠️ Features

- Uses `@solana/web3.js`
- Native support for TypeScript via `tsx`
- Clean, modular async functions:
  - `getConnection()`
  - `createWallet()`
  - `getAirdrop()`
  - `checkBalance()`
  - `sendTransaction()`

---

## ✅ Example Output

```bash
Wallet public key: 9d8...
Airdrop transaction signature: 4xu...
Balance of 9d8...: 1000000000
Transaction of 0.5 Sol sent successfully: 5Jm...
```

---

## 📦 Requirements

- Node.js 18+ recommended
- `.env` with valid `RecipientWallet` address
- Devnet working RPC endpoint

---

## 🧼 Notes

- This runs only on **Devnet**
- Transferred SOL has no real-world value
- Good for learning and testing Solana basics

