import {Keypair,
    Connection,
    LAMPORTS_PER_SOL,
    SystemProgram,
    PublicKey,
    Transaction,
    sendAndConfirmTransaction,
    clusterApiUrl
} from '@solana/web3.js'


  
  async function getConnection(): Promise<Connection> {
    try {
      const connection = new Connection(clusterApiUrl("devnet"), "confirmed");
      return connection;
    } catch (error) {
      throw new Error('Connection to the RPC failed: ${error}');
    }
  }
  
  async function createWallet(): Promise<Keypair> {
    try {
      const wallet = Keypair.generate();
      return wallet;
    } catch (error) {
      throw new Error('Wallet creation failed: ${error}');
    }
  }
  
  async function getAirdrop(
    connection: Connection,
    wallet: Keypair
  ): Promise<void> {
    try {
      const txSignature = await connection.requestAirdrop(
        wallet.publicKey,
        1 * LAMPORTS_PER_SOL
      );
      console.log("Airdrop transaction signature: ", txSignature);
  
      const latestBlockHash = await connection.getLatestBlockhash();
  
      await connection.confirmTransaction({
        signature: txSignature,
        blockhash: latestBlockHash.blockhash,
        lastValidBlockHeight: latestBlockHash.lastValidBlockHeight,
      });
    } catch (error) {
      throw new Error('Airdrop failed: ${error}');
    }
  }
  
  async function checkBalance(
    connection: Connection,
    wallet: Keypair
  ): Promise<number> {
    try {
      const balance = await connection.getBalance(wallet.publicKey);
      const solBalance = balance / LAMPORTS_PER_SOL;
      console.log(`Balance of ${wallet.publicKey}: ${balance}`);
      return solBalance;
    } catch (error) {
      throw new Error('Check balance failed: ${error}');
    }
  }
  
  async function sendTransaction(
    connection: Connection,
    wallet: Keypair,
    adress: string
  ): Promise<void> {
    try {
      const transferInstruction = SystemProgram.transfer({
        fromPubkey: wallet.publicKey,
        toPubkey: new PublicKey(adress),
        lamports: 0.5 * LAMPORTS_PER_SOL,
      });
  
      const transaction = new Transaction().add(transferInstruction);
      const transactionSignature = await sendAndConfirmTransaction(
        connection,
        transaction,
        [wallet]
      );
  
      console.log("Transaction of 0.5 Sol sent successfuly: ", transactionSignature)
  
    } catch (error) {
      throw new Error('Transaction of 0.5 Sol failed: ${error}');
    }
  }
  
  async function main() {
    try {
      const connection = await getConnection();
      const wallet = await createWallet();
      const recepient = process.env.RecipientWallet
      if (!recepient) {
        throw new Error("RecipientWallet not defined in .env");
      }
      await getAirdrop(connection, wallet);
      await checkBalance(connection, wallet);
      await sendTransaction(connection, wallet, recepient);
    } catch (error) {
      console.error("Error in main: ", error);
    }
  }
  
  main().catch((error) => {
    console.error(error);
  });