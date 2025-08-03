# 🧾 Solana Devnet NFT Minting and Metadata Inspector

This project mints an NFT on **Solana Devnet** using the [Metaplex JS SDK](https://github.com/metaplex-foundation/js) and retrieves metadata account info via PDA.

## 🔧 Features

- Creates a new wallet (Keypair)
- Requests an airdrop (2 SOL) on Devnet
- Uploads metadata & image using Bundlr
- Mints an NFT to the new wallet
- Finds the Metadata PDA using `findProgramAddressSync`
- Fetches and decodes `accountInfo` for the Metadata PDA

## 📦 Tech Stack

- [TypeScript](https://www.typescriptlang.org/)
- [Solana Web3.js](https://github.com/solana-labs/solana-web3.js)
- [Metaplex JS SDK](https://github.com/metaplex-foundation/js)
- [@solana/spl-token](https://github.com/solana-labs/solana-program-library)

## 🛠️ Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Prepare your image

Place a file named `nft.png` in the project root. This image will be uploaded and linked to your minted NFT.

### 3. Run the program

```bash
npx tsx src/main.ts
```

> ℹ️ Requires Node.js 18+ with ES module support.

## 📂 File Structure

```
src/
  main.ts      → Entry point
nft.png        → Image file for minting
```

## 🧠 Notes

- Make sure your internet connection is stable for Bundlr uploads.
- Metadata is uploaded to Arweave via Bundlr and cached.
- You can use block explorers like [SolanaFM](https://solana.fm/) or [Solscan](https://solscan.io/) (set to Devnet) to verify transactions.

## 📜 License

MIT — Maksym Buriak
