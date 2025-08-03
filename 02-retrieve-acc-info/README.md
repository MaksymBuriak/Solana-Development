# 📦 Account Info Reader — Solana Devnet

## Usage

### 🔧 Install dependencies

```bash
npm ci
```

### ▶️ Run the script

```bash
node --env-file-if-exists=.env --experimental-transform-types src/main.ts
```

## 📄 .env Configuration

Make sure to define your wallet public key in a `.env` file:

```env
CHECKED_WALLET=YourPublicKeyHere
```

## 🎯 What this script does

This TypeScript script:

- Loads a public key from `.env`
- Connects to the Solana **Devnet**
- Retrieves and prints:
  - ✅ Whether the account exists
  - 💰 Balance (in SOL)
  - 📏 Account data size (in bytes)
  - 🧑‍💼 Owner (program ID)
  - ⚙️ Executable flag
  - 📆 Rent epoch

## 🛠️ Technologies used

- TypeScript
- `@solana/web3.js` for blockchain interaction
- Native `dotenv` support in Node.js (via `--env-file-if-exists`)
- Runs with `--experimental-transform-types` (Node 20.10+)

## 🚀 Benefits

- 🔐 Secure: Uses `.env` for secrets
- ⚡ Fast and async: Fully non-blocking design
- 🧪 Devnet safe: No real SOL is used
- 📦 Minimal: No need for extra frameworks

---

This project helps you practice working with Solana RPC and account structures in a real blockchain dev environment.
