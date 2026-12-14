import { TronWeb } from 'tronweb';

export const TRONWEB_NETWORKS = {
  Mainnet: 'https://api.trongrid.io',
  Nile: 'https://api.nileex.io',
  Shasta: 'https://api.shasta.trongrid.io',
} as const;

export type TronWebNetwork = keyof typeof TRONWEB_NETWORKS;

const STORAGE_KEY = 'dev-demo:tronweb-network';

function loadNetwork(): TronWebNetwork {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && saved in TRONWEB_NETWORKS) return saved as TronWebNetwork;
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
