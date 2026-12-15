import { ref, computed, watch } from 'vue';
const { TronLinkAdapter } = window['@tronweb3/tronwallet-adapter-tronlink'];
const { BitKeepAdapter } = window['@tronweb3/tronwallet-adapter-bitkeep'];
const { GuardaAdapter } = window['@tronweb3/tronwallet-adapter-guarda'];
const { OkxWalletAdapter } = window['@tronweb3/tronwallet-adapter-okxwallet'];
const { TokenPocketAdapter } = window['@tronweb3/tronwallet-adapter-tokenpocket'];
const { GateWalletAdapter } = window['@tronweb3/tronwallet-adapter-gatewallet'];
const { ImTokenAdapter } = window['@tronweb3/tronwallet-adapter-imtoken'];
const { BybitWalletAdapter } = window['@tronweb3/tronwallet-adapter-bybit'];
const { FoxWalletAdapter } = window['@tronweb3/tronwallet-adapter-foxwallet'];
const { TrustAdapter } = window['@tronweb3/tronwallet-adapter-trust'];
const { BinanceWalletAdapter } = window['@tronweb3/tronwallet-adapter-binance'];
const { LedgerAdapter } = window['@tronweb3/tronwallet-adapter-ledger'];
const { SafepalAdapter } = window['@tronweb3/tronwallet-adapter-safepal'];

const NILE_CHAIN_ID = '0xcd8690dc';

const tronWeb = new window.TronWeb.TronWeb({
    fullHost: 'https://nile.trongrid.io',
    privateKey: '',
});
export default {
    setup() {
        const options = [
            new TronLinkAdapter(),
            new TokenPocketAdapter(),
            new OkxWalletAdapter(),
            new BitKeepAdapter(),
            new TrustAdapter(),
            new GateWalletAdapter(),
            new ImTokenAdapter(),
            new FoxWalletAdapter(),
            new BybitWalletAdapter(),
            new BinanceWalletAdapter(),
            new GuardaAdapter(),
            new LedgerAdapter(),
            new SafepalAdapter(),
        ];
        const queryString = window.location.search || '';
        const params = new URLSearchParams(queryString);

        const selectedAdapterName = ref(params.get('wallet') || 'TronLink');
        watch(selectedAdapterName, () => {
            window.location.search = '?wallet=' + selectedAdapterName.value;
        });

        const selectedAdapter = computed(() => options.find((option) => option.name === selectedAdapterName.value));
        const connectedAddress = ref('');
        const currentNetwork = ref('');
        const statusMessage = ref('');
        const isError = ref(false);

        async function onConnect() {
            log('[Event] Connected');
        }
        function onAccountsChanged(account) {
            log('[Event] AccountsChanged: ', account);
            connectedAddress.value = account;
        }
        async function onChainChanged(account) {
            log('[Event] ChainChanged: ', account);
            try {
                const network = await selectedAdapter.value.network();
                currentNetwork.value = network.chainId;
            } catch (e) {
                log('Get network error: ', e);
            }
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
            await selectedAdapter.value.connect();
            connectedAddress.value = selectedAdapter.value.address || '';
            try {
                const network = await selectedAdapter.value.network();
                currentNetwork.value = network.chainId;
            } catch (e) {
                log('Get network error: ', e);
            }
            log('Connect successfully: ', selectedAdapter.value.address);
        }
        async function handleSignMessage() {
            const m = 'Hello world';
            const res = await selectedAdapter.value.signMessage(m);
            log('Sign message successfully: ', res);
            const address = await tronWeb.trx.verifyMessageV2(m, res);
            log('Verify result: ', address === selectedAdapter.value.address);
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
            // Ask the wallet again right before sending: the cached value may be stale or missing.
            let walletChainId = '';
            try {
                const network = await selectedAdapter.value.network();
                walletChainId = network?.chainId || '';
                currentNetwork.value = walletChainId;
            } catch (e) {
                log('Get network error: ', e);
            }
            if (walletChainId && walletChainId.toLowerCase() !== NILE_CHAIN_ID) {
                isError.value = true;
                statusMessage.value = `Network mismatch: wallet is on ${walletChainId}, but this demo broadcasts on Nile testnet (${NILE_CHAIN_ID}). Switch your wallet to Nile testnet first.`;
                return;
            }
            if (
                !walletChainId &&
                !window.confirm(
                    `Could not read the wallet's network. This demo builds the transfer on Nile testnet (${NILE_CHAIN_ID}), so it is only valid there. Make sure your wallet is on Nile, then press OK to continue.`
                )
            ) {
                isError.value = true;
                statusMessage.value = 'Transfer cancelled: wallet network could not be verified.';
                return;
            }
            try {
                const transaction = await tronWeb.transactionBuilder.sendTrx(receiverAddress.value.trim(), tronWeb.toSun(0.000001), selectedAdapter.value.address);
                const signedTransaction = await selectedAdapter.value.signTransaction(transaction);
                const res = await tronWeb.trx.sendRawTransaction(signedTransaction);
                if (res?.result) {
                    log('Send transaction successfully.');
                    statusMessage.value = 'Transfer submitted on Nile testnet.';
                } else {
                    isError.value = true;
                    statusMessage.value = 'Transfer failed.';
                }
            } catch (e) {
                isError.value = true;
                statusMessage.value = `Transfer failed: ${e?.message || e}`;
            }
        }

        return { options, selectedAdapterName, connectedAddress, currentNetwork, receiverAddress, statusMessage, isError, handleConnect, handleSignMessage, handleTransfer };
    },
    template: `<div class="wallet-demo">
      <div class="wallet-warning">
        <strong>Nile Testnet Demo Only:</strong> Use a dedicated testnet wallet. Transfers send <code>0.000001 TRX</code> (+ bandwidth/fee) on Nile testnet (<code>0xcd8690dc</code>).
      </div>
      <select v-model="selectedAdapterName" class="wallet-select">
        <option v-for="option of options" :value="option.name">{{option.name}}</option>
      </select>
      <div style="margin-bottom:12px;">
        <div><strong>Connected Address:</strong> {{connectedAddress || 'Not connected'}}</div>
        <div><strong>Current Network:</strong> {{currentNetwork || 'Unknown'}}</div>
      </div>
      <div class="wallet-actions">
        <button @click="handleConnect" class="wallet-btn">Connect</button>
        <button @click="handleSignMessage" class="wallet-btn">Sign Message</button>
      </div>
      <div style="font-size:12px;color:#555;margin-bottom:8px;">
        Transfer preview: 0.000001 TRX (+ bandwidth/fee) on Nile testnet to {{receiverAddress || '—'}}.
      </div>
      <div class="wallet-transfer">
        <input type="text" placeholder="Please input your receiver address" v-model="receiverAddress" class="wallet-input" />
        <button @click="handleTransfer" :disabled="!connectedAddress" class="wallet-btn">Transfer</button>
      </div>
      <div v-if="statusMessage" :class="['wallet-status', { error: isError }]">{{statusMessage}}</div>
    </div>`,
};
