# 🚀 Solana Development

A hands-on TypeScript-based repository for learning and experimenting with the Solana blockchain. This repo includes self-contained mini-projects covering:

- Keypair (wallet) creation  
- Airdrops on Devnet  
- Checking account balances  
- Sending transactions  
- Program Derived Addresses (PDAs)  
- Minting NFTs using Metaplex  
- Fetching and decoding account metadata  

---

## 🧰 Requirements

- [Node.js](https://nodejs.org/) ≥ 20.x  
- [TypeScript](https://www.typescriptlang.org/)  
- Solana CLI installed and configured (for advanced usage)  
- Devnet access and internet connection

---

## 🛠️ Setup

```bash
git clone https://github.com/your-username/solana-development.git
cd solana-development
npm install
```

Create a `.env` file in the root directory with the following content:

```env
RecipientWallet=<YOUR_RECIPIENT_WALLET_ADDRESS>
```

---

## 📁 Project Structure

```
/01-wallet-transfer     # Create wallet, get airdrop, transfer SOL
/02-nft-minting         # Upload metadata and mint NFTs using Metaplex
/03-read-program-accounts # Decode PDAs and metadata info
```

---

## ▶️ Run Examples

Each project has its own `main.ts`. Use [TSX](https://github.com/esbuild-kit/tsx) or compile with `tsc`:

```bash
npx tsx src/main.ts
```

Or:

```bash
tsc
node dist/main.js
```

---

## 🧪 What's Included

✅ Keypair generation  
✅ Solana Devnet connection  
✅ Programmatic SOL transfers  
✅ PDA discovery and metadata reads  
✅ NFT minting and upload via Bundlr/Metaplex  
✅ TypeScript best practices  

---

## 📚 Resources

- [Solana Web3.js Docs](https://docs.solana.com/developing/clients/javascript-api)
- [Metaplex Docs](https://docs.metaplex.com/)
- [Anchor Framework](https://book.anchor-lang.com/)

---

## 🧠 Contributing

This is a learning sandbox! PRs are welcome for new examples or fixes.

---

## 📝 License

MIT License
