<script setup lang="ts">
import { useWallet } from '@tronweb3/tronwallet-adapter-vue-hooks';
import { ElButton, ElInput, ElOption, ElSelect } from 'element-plus';
import { tronWeb } from '../tronweb';
import { ref } from 'vue';
const { wallets, wallet, address, connected, select, connect, disconnect, signMessage, signTransaction } = useWallet();
console.log(wallets, wallet, address, connected);

const receiver = ref('');

const NILE_CHAIN_ID = '0xcd8690dc';

/**
 * The demo builds transfers on the Nile node, so ask the wallet which network it is on right
 * before signing. Returns an error message when the transfer must not continue.
 */
async function checkWalletOnNile(adapter: unknown): Promise<string> {
    let chainId = '';
    try {
        const network = await (adapter as { network?: () => Promise<{ chainId?: string }> } | undefined)?.network?.();
        chainId = network?.chainId || '';
    } catch (e) {
        console.warn('Could not read the wallet network:', e);
    }
    if (chainId && chainId.toLowerCase() !== NILE_CHAIN_ID) {
        return `Network mismatch: wallet is on ${chainId}, but this demo sends on Nile testnet (${NILE_CHAIN_ID}). Switch your wallet to Nile first.`;
    }
    if (
        !chainId &&
        !window.confirm(
            `Could not read the wallet's network. This transfer is built on Nile testnet (${NILE_CHAIN_ID}) and is only valid there. Make sure your wallet is on Nile, then press OK to continue.`
        )
    ) {
        return 'Transfer cancelled: wallet network could not be verified.';
    }
    return '';
}
async function onSelect(v: any) {
    console.log('onselect', v);
    await select(v);
}

async function onConnect() {
    await connect();
}

async function onDisconnect() {
    await disconnect();
}

async function onSignMessage() {
    const res = await signMessage('Hello world!');
    alert(res);
}

async function onSignTransaction() {
    const blocked = await checkWalletOnNile(wallet.value?.adapter);
    if (blocked) {
        alert(blocked);
        return;
    }
    try {
        const transaction = await tronWeb.transactionBuilder.sendTrx(
            receiver.value,
            tronWeb.toSun(0.000001),
            wallet.value?.adapter.address
        );
        const signedTransaction = await signTransaction(transaction);
        const res = await tronWeb.trx.sendRawTransaction(signedTransaction);
        alert(
            res?.result ? 'Transfer submitted on Nile testnet.' : 'Transfer failed: the node rejected the transaction.'
        );
    } catch (e) {
        alert(`Transfer failed: ${e instanceof Error ? e.message : String(e)}`);
    }
}
</script>

<template>
    <p>Current Wallet: {{ wallet?.adapter.name }}</p>
    <p>Connection State: {{ wallet?.adapter.state }}</p>
    <p>Address : {{ address }}</p>
    <ElSelect :modelValue="wallet?.adapter.name" @change="onSelect">
        <ElOption v-for="wallet of wallets" :key="wallet.adapter.name" :value="wallet.adapter.name"></ElOption>
    </ElSelect>
    <ElButton :disabled="connected" @click="onConnect">connect</ElButton>
    <ElButton :disabled="!connected" @click="onDisconnect">disconnect</ElButton>
    <ElButton :disabled="!connected" @click="onSignMessage">signMessage</ElButton>
    <div>
        <ElInput v-model="receiver" placeholder="Input the receiver address" />
        <ElButton :disabled="!connected" @click="onSignTransaction">transfer</ElButton>
        <p>
            Transfer preview: 0.000001 TRX (+ bandwidth/fee) on Nile testnet to {{ receiver || '—' }}. Use a dedicated
            testnet wallet.
        </p>
    </div>
</template>

<style scoped>
p {
    color: #888;
}
</style>
