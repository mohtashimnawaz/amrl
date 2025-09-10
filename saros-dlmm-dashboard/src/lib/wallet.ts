import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { clusterApiUrl } from '@solana/web3.js';
import {
  PhantomWalletAdapter,
  SolflareWalletAdapter,
} from '@solana/wallet-adapter-wallets';

// The network can be set to 'devnet', 'testnet', or 'mainnet-beta'.
export const network = WalletAdapterNetwork.Mainnet;

// You can also provide a custom RPC endpoint.
export const endpoint = clusterApiUrl(network);

// The wallets that will be available for users to select.
export const wallets = [
  new PhantomWalletAdapter(),
  new SolflareWalletAdapter(),
];
