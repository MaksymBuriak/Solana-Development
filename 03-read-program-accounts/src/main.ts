// Imports
import fs from 'fs';
import {
  Connection,
  clusterApiUrl,
  LAMPORTS_PER_SOL,
  PublicKey,
  Keypair,
} from '@solana/web3.js';
import {
  Metaplex,
  keypairIdentity,
  bundlrStorage,
  toMetaplexFile,
  sol,
  BundlrStorageDriver,
} from '@metaplex-foundation/js';
import { AccountLayout } from '@solana/spl-token';

// Types
import type {
  Connection as ConnectionType,
  PublicKey as PublicKeyType,
  Keypair as KeypairType,
} from '@solana/web3.js';

// Helpers
const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

// Establish RPC connection
async function getConnection(): Promise<ConnectionType> {
  return new Connection(clusterApiUrl('devnet'), 'confirmed');
}

// Generate new wallet
async function createWallet(): Promise<KeypairType> {
  const wallet = Keypair.generate();
  console.log('Wallet public key:', wallet.publicKey.toBase58());
  return wallet;
}

// Fund wallet with SOL
async function getAirdrop(connection: ConnectionType, wallet: KeypairType) {
  const sig = await connection.requestAirdrop(wallet.publicKey, 2 * LAMPORTS_PER_SOL);
  const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash();
  await connection.confirmTransaction({ signature: sig, blockhash, lastValidBlockHeight });
  console.log('Airdrop successful:', sig);
}

// Mint an NFT
async function mintNFT(connection: ConnectionType, wallet: KeypairType): Promise<PublicKeyType> {
  const metaplex = Metaplex.make(connection)
    .use(keypairIdentity(wallet))
    .use(
      bundlrStorage({
        address: 'https://devnet.bundlr.network',
        providerUrl: connection.rpcEndpoint,
        timeout: 60000,
      })
    );

  const bundlr = metaplex.storage().driver() as BundlrStorageDriver;
  console.log('Bundlr price (0 bytes):', await bundlr.getUploadPrice(0));
  await bundlr.fund(sol(0.05));
  await sleep(5000);

  const image = fs.readFileSync('nft.png');
  const file = toMetaplexFile(image, 'nft.png');
  const imageUri = await metaplex.storage().upload(file);

  const { uri } = await metaplex.nfts().uploadMetadata({
    name: 'Devnet NFT',
    symbol: 'DEV',
    description: 'My test NFT on devnet',
    image: imageUri,
  });

  const { nft } = await metaplex.nfts().create({
    uri,
    name: 'Devnet NFT',
    sellerFeeBasisPoints: 0,
    symbol: 'DEV',
    tokenOwner: wallet.publicKey,
    isMutable: true,
  });

  await sleep(5000);
  console.log('✅ NFT minted:', nft.address.toBase58());
  return nft.address;
}

// Derive PDA for metadata
async function findPDA(mint: PublicKeyType): Promise<PublicKeyType> {
  const METADATA_PROGRAM_ID = new PublicKey('metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s');
  const [pda] = await PublicKey.findProgramAddressSync([
    Buffer.from('metadata'),
    METADATA_PROGRAM_ID.toBuffer(),
    mint.toBuffer(),
  ], METADATA_PROGRAM_ID);

  console.log('📦 Metadata PDA:', pda.toBase58());
  return pda;
}

// Fetch and decode PDA info
async function PDAinfoRetrieve(connection: ConnectionType, pda: PublicKeyType) {
  const info = await connection.getAccountInfo(pda);
  if (!info) return console.log('❌ Metadata PDA does not exist');

  console.log('✅ Metadata account exists');
  console.log('Lamports:', info.lamports);
  console.log('Owner:', info.owner.toBase58());
  console.log('Data length:', info.data.length);
  console.log('Is Executable:', info.executable);
  console.log('Rent Epoch:', info.rentEpoch);

  const data = AccountLayout.decode(info.data);
  console.log(
    `Mint: ${new PublicKey(data.mint).toBase58()}
` +
    `Owner: ${new PublicKey(data.owner).toBase58()}
` +
    `Amount: ${data.amount}
` +
    `DelegateOption: ${data.delegateOption}
` +
    `Delegate: ${new PublicKey(data.delegate).toBase58()}
` +
    `State: ${data.state}
` +
    `IsNativeOption: ${data.isNativeOption}
` +
    `IsNative: ${data.isNative}
` +
    `DelegatedAmount: ${data.delegatedAmount}
` +
    `CloseAuthorityOption: ${data.closeAuthorityOption}
` +
    `CloseAuthority: ${new PublicKey(data.closeAuthority).toBase58()}`
  );
}

// Main
async function main() {
  const connection = await getConnection();
  const wallet = await createWallet();
  await getAirdrop(connection, wallet);
  const mint = await mintNFT(connection, wallet);
  const pda = await findPDA(mint);
  await PDAinfoRetrieve(connection, pda);
  console.log('✅ Finished');
}

main().catch(console.error);