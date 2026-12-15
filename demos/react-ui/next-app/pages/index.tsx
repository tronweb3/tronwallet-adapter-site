import React, { useState } from 'react';
import { useWallet } from '@tronweb3/tronwallet-adapter-react-hooks';
import {
    WalletActionButton,
    WalletConnectButton,
    WalletDisconnectButton,
    WalletModalProvider,
    WalletSelectButton,
} from '@tronweb3/tronwallet-adapter-react-ui';
import toast from 'react-hot-toast';
import {
    Alert,
    Snackbar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
} from '@mui/material';
import { TronLinkAdapter } from '@tronweb3/tronwallet-adapters';
import { tronWeb } from '../lib/tronweb';
import { Button } from '@tronweb3/tronwallet-adapter-react-ui';
const rows = [
    { name: 'Connect Button', reactUI: WalletConnectButton },
    { name: 'Disconnect Button', reactUI: WalletDisconnectButton },
    { name: 'Select Wallet Button', reactUI: WalletSelectButton },
    { name: 'Multi Action Button', reactUI: WalletActionButton },
];
export default function Home() {
    return (
        <div>
            <UIComponent></UIComponent>
            <Profile></Profile>
            <SignDemo></SignDemo>
        </div>
    );
}

function UIComponent() {
    return (
        <div>
            <h2>UI Component</h2>
            <TableContainer style={{ overflow: 'visible' }} component="div">
                <Table sx={{}} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Component</TableCell>
                            <TableCell align="left">React UI</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map((row) => (
                            <TableRow key={row.name} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                <TableCell component="th" scope="row">
                                    {row.name}
                                </TableCell>
                                <TableCell align="left">
                                    <row.reactUI></row.reactUI>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    );
}

function Profile() {
    const { address, connected, wallet } = useWallet();
    return (
        <div>
            <h2>Wallet Connection Info</h2>
            <p>
                <span>Connection Status:</span> {connected ? 'Connected' : 'Disconnected'}
            </p>
            <p>
                <span>Your selected Wallet:</span> {wallet?.adapter.name}
            </p>
            <p>
                <span>Your Address:</span> {address}
            </p>
        </div>
    );
}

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

function SignDemo() {
    const { signMessage, signTransaction, address, wallet } = useWallet();
    const [message, setMessage] = useState('');
    const [signedMessage, setSignedMessage] = useState('');
    const [receiver, setReceiver] = useState('');
    const [open, setOpen] = useState(false);
    const [transferError, setTransferError] = useState('');

    async function onSignMessage() {
        const res = await signMessage(message);
        setSignedMessage(res);
    }

    async function onSignTransaction() {
        setOpen(false);
        setTransferError('');
        const blocked = await checkWalletOnNile(wallet?.adapter);
        if (blocked) {
            setTransferError(blocked);
            return;
        }
        try {
            const transaction = await tronWeb.transactionBuilder.sendTrx(
                receiver,
                tronWeb.toSun(0.000001),
                address || ''
            );
            const signedTransaction = await signTransaction(transaction);
            const res = await tronWeb.trx.sendRawTransaction(signedTransaction);
            if (res?.result) {
                setOpen(true);
            } else {
                setTransferError('Transfer failed: the node rejected the transaction.');
            }
        } catch (e) {
            setTransferError(`Transfer failed: ${e instanceof Error ? e.message : String(e)}`);
        }
    }
    return (
        <div>
            <h2>Sign a message</h2>
            <p style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', wordBreak: 'break-all' }}>
                You can sign a message by click the button.
            </p>

            <TextField
                label="message to sign"
                size="small"
                onChange={(e) => setMessage(e.target.value)}
                placeholder="input message to signed"
            ></TextField>
            <Button style={{ marginRight: '20px' }} onClick={onSignMessage}>
                SignMessage
            </Button>
            <p>Your sigedMessage is: {signedMessage}</p>
            <h2>Sign a Transaction</h2>
            <TextField
                label="Receiver Address"
                size="small"
                onChange={(e) => setReceiver(e.target.value)}
                placeholder="input receiver address"
            ></TextField>
            <p style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', wordBreak: 'break-all' }}>
                Transfer preview: 0.000001 TRX (+ bandwidth/fee) on Nile testnet to &nbsp;<i>{receiver || '—'}</i>. Use
                a dedicated testnet wallet.
            </p>
            <Button onClick={onSignTransaction}>Transfer</Button>
            {!!transferError && (
                <Alert onClose={() => setTransferError('')} severity="error" sx={{ width: '100%', marginTop: 1 }}>
                    {transferError}
                </Alert>
            )}
            {open && (
                <Alert onClose={() => setOpen(false)} severity="success" sx={{ width: '100%', marginTop: 1 }}>
                    Success! You can confirm your transfer on{' '}
                    <a target="_blank" rel="noreferrer" href={`https://nile.tronscan.org/#/address/${address}`}>
                        Tron Scan
                    </a>
                </Alert>
            )}
        </div>
    );
}
