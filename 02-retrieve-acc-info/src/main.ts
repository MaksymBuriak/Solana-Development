import pkg from '@solana/web3.js';
import 'dotenv/config';

const {
  Connection,
  LAMPORTS_PER_SOL,
  sendAndConfirmTransaction,
  clusterApiUrl,
  PublicKey,
} = pkg;

import type { Connection as ConnectionType, AccountInfo, PublicKey as PublicKeyType } from '@solana/web3.js';

const walletKey = process.env.CHECKED_WALLET;
if (!walletKey) {
  throw new Error("CHECKED_WALLET is not defined in .env");
}
const CheckedWallet = new PublicKey(walletKey);

async function getConnection(): Promise<ConnectionType> {
  try {
    const connection = new Connection(clusterApiUrl("devnet"), "confirmed");
    return connection;
  } catch (error) {
    throw new Error(`Connection to the RPC failed: ${error}`);
  }
}

async function getAccountInfo(
  publicKey: PublicKeyType,
  connection: ConnectionType
): Promise<AccountInfo<Buffer> | null> {
  try {
    const accountInfo = await connection.getAccountInfo(publicKey, connection.commitment);
    return accountInfo;
  } catch (error) {
    throw new Error(`getAccountInfo failed: ${error}`);
  }
}

async function accountInfoRetrieve(
  connection: ConnectionType,
  accountInfo: AccountInfo<Buffer> | null
): Promise<void> {
  try {
    if (accountInfo === null) {
      console.log("Аккаунт не существует");
    } else {
      console.log("Аккаунт существует");

      const account = CheckedWallet;
      const solBalance = accountInfo.lamports / LAMPORTS_PER_SOL;
      const dataSize = accountInfo.data.length;
      const owner = accountInfo.owner.toBase58();
      const ifExecutable = accountInfo.executable;
      const rentEpoch = accountInfo.rentEpoch;

      console.log(`🔎 Account: ${account.toBase58()}
💰 Balance: ${solBalance} SOL
✅ Exists: true
📏 Data size: ${dataSize} bytes
🧑‍💼 Owner: ${owner}
⚙️ Executable: ${ifExecutable}
📆 Rent epoch: ${rentEpoch}`);
    }
  } catch (error) {
    throw new Error(`AccountInfoRetrieve failed: ${error}`);
  }
}

async function main() {
  try {
    const connection = await getConnection();
    const accountInfo = await getAccountInfo(CheckedWallet, connection);
    await accountInfoRetrieve(connection, accountInfo);
  } catch (error) {
    console.error("Error in main:", error);
  }
}

main().catch((error) => {
  console.error(error);
});
