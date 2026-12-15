import { TronWeb } from 'tronweb';
import { CHAIN_ID } from './config';

// Mainnet can only be enabled in development builds, so a production build never ships mainnet actions,
// even when it is built from a machine whose .env sets VITE_ENABLE_MAINNET=true.
export const ALLOW_MAINNET = import.meta.env.DEV && import.meta.env.VITE_ENABLE_MAINNET === 'true';

export const TRONWEB_NETWORKS = {
  Mainnet: 'https://api.trongrid.io',
  Nile: 'https://api.nileex.io',
  Shasta: 'https://api.shasta.trongrid.io',
} as const;

export type TronWebNetwork = keyof typeof TRONWEB_NETWORKS;

export const TRONWEB_NETWORK_CHAIN_IDS: Record<TronWebNetwork, string> = {
  Mainnet: CHAIN_ID.Mainnet,
  Nile: CHAIN_ID.Nile,
  Shasta: CHAIN_ID.Shasta,
};

export const AVAILABLE_TRONWEB_NETWORKS: TronWebNetwork[] = ALLOW_MAINNET ? ['Nile', 'Shasta', 'Mainnet'] : ['Nile', 'Shasta'];

const STORAGE_KEY = 'dev-demo:tronweb-network';

function loadNetwork(): TronWebNetwork {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as TronWebNetwork | null;
    if (saved && AVAILABLE_TRONWEB_NETWORKS.includes(saved)) return saved;
  } catch {
    // ignore
  }
  return 'Nile';
}

let currentNetwork: TronWebNetwork = loadNetwork();

export const tronWeb = new TronWeb({
  fullHost: TRONWEB_NETWORKS[currentNetwork],
});

export function getTronWebNetwork(): TronWebNetwork {
  return currentNetwork;
}

/**
 * Switch the shared tronWeb instance to another network at runtime.
 * All modules importing `tronWeb` will use the new nodes for subsequent calls.
 */
export function setTronWebNetwork(network: TronWebNetwork) {
  const host = TRONWEB_NETWORKS[network];
  tronWeb.setFullNode(host);
  tronWeb.setSolidityNode(host);
  tronWeb.setEventServer(host);
  currentNetwork = network;
  try {
    localStorage.setItem(STORAGE_KEY, network);
  } catch {
    // ignore
  }
}
