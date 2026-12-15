import { ref, computed, watch } from 'vue';
const { TronLinkEvmAdapter } = window['@tronweb3/tronwallet-adapter-tronlink-evm'];
const { MetaMaskEvmAdapter } = window['@tronweb3/tronwallet-adapter-metamask-evm'];
const { OkxWalletEvmAdapter } = window['@tronweb3/tronwallet-adapter-okxwallet-evm'];
const { TokenPocketEvmAdapter } = window['@tronweb3/tronwallet-adapter-tokenpocket-evm'];

const ALLOWED_TESTNET_CHAINS = {
    '0xaa36a7': 'Ethereum Sepolia',
    '0x61': 'BSC Testnet',
    '0x405': 'BitTorrent Chain Donau',
    '0x5aff': 'Oasis Sapphire Testnet',
    '0x539': 'Localhost Test',
};

function normalizeChainId(chainId) {
    if (!chainId) return '';
    const raw = String(chainId).trim().toLowerCase();
    if (raw.startsWith('0x')) {
        const parsed = Number.parseInt(raw, 16);
        return Number.isNaN(parsed) ? raw : `0x${parsed.toString(16)}`;
    }
    const parsed = Number(raw);
    return Number.isNaN(parsed) ? raw : `0x${parsed.toString(16)}`;
}

export default {
    setup() {
        const options = [new TronLinkEvmAdapter(), new MetaMaskEvmAdapter(), new OkxWalletEvmAdapter(), new TokenPocketEvmAdapter()];

        const queryString = window.location.search || '';
        const params = new URLSearchParams(queryString);
        const selectedAdapterName = ref(params.get('wallet') || 'MetaMask');

        watch(selectedAdapterName, () => {
            window.location.search = '?wallet=' + selectedAdapterName.value;
        });
        const selectedAdapter = computed(() => options.find((option) => option.name === selectedAdapterName.value));
        const connectedAddress = ref('');
        const currentChainId = ref('');
        const statusMessage = ref('');
        const isError = ref(false);

        const isAllowedTestnet = computed(() => {
            const normalized = normalizeChainId(currentChainId.value);
            return Boolean(normalized && ALLOWED_TESTNET_CHAINS[normalized]);
        });
        const chainLabel = computed(() => {
            const normalized = normalizeChainId(currentChainId.value);
            if (!normalized) return 'Unknown';
            const name = ALLOWED_TESTNET_CHAINS[normalized];
            return name ? `${name} (${normalized})` : `${normalized} (non-testnet)`;
        });

        async function refreshChainId() {
            try {
                const cid = await selectedAdapter.value.network();
                currentChainId.value = normalizeChainId(cid);
            } catch (e) {
                log('Get network error: ', e);
            }
        }

        async function onConnect() {
            log('[Event] Connected');
            await refreshChainId();
        }
        function onAccountsChanged(account) {
            log('[Event] AccountsChanged: ', account);
            connectedAddress.value = account?.[0] || '';
        }
        async function onChainChanged(chainId) {
            log('[Event] ChainChanged: ', chainId);
            currentChainId.value = normalizeChainId(chainId);
        }

        watch(
            selectedAdapter,
            (cur, pre) => {
                pre?.removeAllListeners();
                cur.on('connect', onConnect);
                cur.on('accountsChanged', onAccountsChanged);
                cur.on('chainChanged', onChainChanged);
            },
            {
                immediate: true,
            }
        );

        function log(...args) {
            console.log(`${selectedAdapterName.value}:`, ...args);
        }
        async function handleConnect() {
            statusMessage.value = '';
            isError.value = false;
            await selectedAdapter.value.connect();
            connectedAddress.value = selectedAdapter.value.address || '';
            await refreshChainId();
            log('Connect successfully: ', selectedAdapter.value.address);
        }
        async function handleSignMessage() {
            statusMessage.value = '';
            isError.value = false;
            const m = 'Hello world';
            const res = await selectedAdapter.value.signMessage({ message: m });
            log('Sign message successfully: ', res);
            statusMessage.value = `Signed message: ${res}`;
        }
        const receiverAddress = ref('');
        async function handleTransfer() {
            statusMessage.value = '';
            isError.value = false;
            if (!selectedAdapter.value.address) {
                isError.value = true;
                statusMessage.value = 'Please connect your wallet first.';
                return;
            }
            if (!receiverAddress.value.trim()) {
                isError.value = true;
                statusMessage.value = 'Please enter a receiver address.';
                return;
            }
            await refreshChainId();
            if (!isAllowedTestnet.value) {
                isError.value = true;
                statusMessage.value = `Blocked: current chain ${chainLabel.value} is not an allowlisted testnet. Switch to a testnet (e.g. Sepolia 0xaa36a7 or BSC Testnet 0x61) before transferring.`;
                return;
            }
            const transaction = {
                value: '0x1',
                to: receiverAddress.value.trim(),
                from: selectedAdapter.value.address,
                chainId: currentChainId.value,
            };
            log('SendTransaction: ', transaction);
            const txHash = await selectedAdapter.value.sendTransaction(transaction);
            log('Send successfully.');
            statusMessage.value = `Transaction submitted on ${chainLabel.value}. Hash: ${txHash}`;
        }

        return {
            options,
            selectedAdapterName,
            connectedAddress,
            chainLabel,
            isAllowedTestnet,
            receiverAddress,
            statusMessage,
            isError,
            handleConnect,
            handleSignMessage,
            handleTransfer,
        };
    },
    template: `<div class="wallet-demo">
      <div class="wallet-warning">
        <strong>Testnet Demo Only:</strong> Use a dedicated testnet wallet. Transfers send <code>1 wei</code> (+ network gas fees) and are restricted to allowlisted testnets.
      </div>
      <select v-model="selectedAdapterName" class="wallet-select">
        <option v-for="option of options" :value="option.name">{{option.name}}</option>
      </select>
      <div style="margin-bottom:12px;">
        <div><strong>Connected Address:</strong> {{connectedAddress || 'Not connected'}}</div>
        <div><strong>Current Chain:</strong> {{chainLabel}}</div>
      </div>
      <div class="wallet-actions">
        <button @click="handleConnect" class="wallet-btn">Connect</button>
        <button @click="handleSignMessage" class="wallet-btn">Sign Message</button>
      </div>
      <div style="font-size:12px;color:#555;margin-bottom:8px;">
        Transfer preview: 1 wei (+ gas fee) on {{chainLabel}} to {{receiverAddress || '—'}}.
      </div>
      <div class="wallet-transfer">
        <input type="text" placeholder="Please input your receiver address" v-model="receiverAddress" class="wallet-input" />
        <button @click="handleTransfer" :disabled="!connectedAddress || !isAllowedTestnet" class="wallet-btn">Transfer</button>
      </div>
      <div v-if="statusMessage" :class="['wallet-status', { error: isError }]">{{statusMessage}}</div>
    </div>`,
};
