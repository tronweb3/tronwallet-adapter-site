import { Box, Checkbox, FormControlLabel, Input, Link, Snackbar, Stack, styled, Typography } from '@mui/material';
import { Button } from './common';
import { useEffect, useMemo, useRef, useState } from 'react';
import SuccessIcon from './SuccessIcon';
import ErrorIcon from './ErrorIcon';
import { useWallet } from './WalletProvider';
import { CHAIN_ID, TRONSCAN_URL } from '../config';
import { ALLOW_MAINNET, AVAILABLE_TRONWEB_NETWORKS, TRONWEB_NETWORK_CHAIN_IDS, tronWeb, TRONWEB_NETWORKS, getTronWebNetwork, setTronWebNetwork, type TronWebNetwork } from '../tronweb';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

export const UsageBox = styled(Box)(({ background }: { background: string }) => ({
  width: '280px',
  borderRadius: 10,
  background,
  padding: '15px 20px 15px 20px',
  marginLeft: '20px',
  boxSizing: 'border-box',
  flex: '1 0 auto',
  display: 'flex',
  flexDirection: 'column',

  '@media (max-width: 780px)': {
    width: '100%',
    marginLeft: '0px',
    marginTop: '20px',
  },
}));

export const UsageTitle = styled('h2')({
  fontFamily: 'Wix Madefor Display, sans-serif',
  fontWeight: 700,
  fontSize: '20px',
  lineHeight: '25px',
  color: '#fff',
  margin: '0',
});

const MessageInput = styled(Input)(({ marginTop }: { marginTop?: string }) => ({
  width: '100%',
  height: '50px',
  borderRadius: '10px',
  backgroundColor: 'rgba(20, 18, 118, 0.7)',
  marginTop: marginTop || '10px',
  marginBottom: '20px',
  padding: '0 20px',
  border: '1px solid transparent',
  transition: 'border-color 0.5s ease',
  '&.Mui-focused': {
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  '& .MuiInput-input': {
    caretColor: 'white',
    color: 'white',
  },

  '& .MuiInput-input::placeholder': {
    color: 'rgba(255, 255, 255, 0.5)',
    opacity: 1,
  },
}));

const TypedDataInput = styled(Input)({
  width: '100%',
  borderRadius: '10px',
  backgroundColor: 'rgba(20, 18, 118, 0.7)',
  marginTop: '10px',
  marginBottom: '8px',
  padding: '10px 20px',
  border: '1px solid transparent',
  transition: 'border-color 0.5s ease',
  '&.Mui-focused': {
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  '& .MuiInput-input': {
    caretColor: 'white',
    color: 'white',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    fontSize: '12px',
    lineHeight: 1.4,
  },
  '& .MuiInput-input::placeholder': {
    color: 'rgba(255, 255, 255, 0.5)',
    opacity: 1,
  },
});

const TypedDataErrorText = styled('div')({
  color: '#ffb4b4',
  fontSize: '12px',
  marginBottom: '12px',
  minHeight: '16px',
});

const TypedDataActions = styled('div')({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '8px',
  marginTop: '14px',
  marginBottom: '-6px',
});

const TypedDataActionButton = styled('button')({
  background: 'transparent',
  border: '1px solid rgba(255, 255, 255, 0.5)',
  borderRadius: '6px',
  color: '#fff',
  cursor: 'pointer',
  fontSize: '12px',
  padding: '4px 10px',
  transition: 'background 0.2s',
  '&:hover:not(:disabled)': {
    background: 'rgba(255, 255, 255, 0.15)',
  },
  '&:disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
});

const NetworkSelect = styled('select')({
  width: '100%',
  height: '36px',
  borderRadius: '8px',
  backgroundColor: 'rgba(20, 18, 118, 0.7)',
  color: '#fff',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  padding: '0 10px',
  marginTop: '10px',
  fontSize: '13px',
  cursor: 'pointer',
  outline: 'none',
  '&:focus': {
    borderColor: 'rgba(255, 255, 255, 0.6)',
  },
});

const NetworkHint = styled('div')({
  color: 'rgba(255, 255, 255, 0.7)',
  fontSize: '12px',
  marginTop: '4px',
  wordBreak: 'break-all',
});

const InformAlert = styled(Snackbar)({
  padding: '10px',
  marginTop: '20px',
  border: '1px solid rgba(214, 217, 224, 1)',
  borderRadius: '10px',
  backgroundColor: 'rgba(255, 255, 255, 1)',
  minWidth: '320px',
  justifyContent: 'flex-start',
});

const InformAlertWrap = styled('div')({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
});
const InformAlertText = styled(Typography)({
  color: 'rgba(123, 124, 157, 1)',
});

// Replace with another address. Don't transfer any assets to this address.

export default function SignUsage() {
  const { connectionState, adapter } = useWallet();
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState('');
  const [receiver, setReceiver] = useState('');
  const [signature, setSignature] = useState('');
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState<'Transfer' | 'Sign Message' | 'Sign TypedData'>('Transfer');
  const [typedDataInput, setTypedDataInput] = useState('');
  const [typedDataError, setTypedDataError] = useState('');
  const [chainIdAsString, setChainIdAsString] = useState(false);
  const [network, setNetwork] = useState<TronWebNetwork>(getTronWebNetwork);
  const [transferError, setTransferError] = useState('');
  const onNetworkChange = (value: TronWebNetwork) => {
    setTronWebNetwork(value);
    setNetwork(value);
    setTransferError('');
  };
  const expectedChainId = TRONWEB_NETWORK_CHAIN_IDS[network];
  const walletChainId = connectionState.chainId?.toLowerCase() || '';
  const isNetworkMismatch = !!walletChainId && walletChainId !== expectedChainId.toLowerCase();
  const isWalletMainnetBlocked = !ALLOW_MAINNET && walletChainId === CHAIN_ID.Mainnet.toLowerCase();
  // Once the user touches the TypedData input, stop overwriting it with the generated defaults.
  const typedDataTouched = useRef(false);
  const onClearTypedData = () => {
    typedDataTouched.current = true;
    setTypedDataInput('');
    setTypedDataError('');
  };
  const onPasteTypedData = async () => {
    try {
      const text = await navigator.clipboard.readText();
      typedDataTouched.current = true;
      setTypedDataInput(text);
      setTypedDataError('');
    } catch {
      setTypedDataError('Failed to read clipboard. Please paste manually.');
    }
  };
  const onSignMessage = async () => {
    if (!adapter) {
      return;
    }
    try {
      const res = await adapter.signMessage(message);
      const recoveredAddress = await tronWeb.trx.verifyMessageV2(message, res);
      setSignature(res as any);
      setSuccess(recoveredAddress === adapter.address);
      setOpen(true);
      setTitle('Sign Message');
    } catch (e) {
      console.log(e);
      setSuccess(false);
      setOpen(true);
      setTitle('Sign Message');
    }
  };
  const onSignTypedData = async () => {
    if (!adapter) {
      return;
    }
    let typedData;
    try {
      typedData = JSON.parse(typedDataInput);
      setTypedDataError('');
    } catch {
      setTypedDataError('Invalid JSON. Please check the TypedData input.');
      return;
    }
    if (chainIdAsString && typedData?.domain && typedData.domain.chainId !== undefined) {
      typedData = {
        ...typedData,
        domain: { ...typedData.domain, chainId: String(typedData.domain.chainId) },
      };
    }
    try {
      const res = await adapter.signTypedData(typedData);
      console.log('typedData signature: ', res);
      const verified = tronWeb.trx.verifyTypedData(typedData.domain, typedData.types, typedData.message, res, adapter.address || '');
      setSignature(res);
      setSuccess(verified);
      setOpen(true);
      setTitle('Sign TypedData');
    } catch (e) {
      console.log(e);
      setSuccess(false);
      setOpen(true);
      setTitle('Sign TypedData');
    }
  };
  const onTransfer = async () => {
    setTransferError('');
    if (!adapter || !receiver) {
      setTransferError('Please select a wallet and enter a receiver address.');
      return;
    }
    if (!ALLOW_MAINNET && network === 'Mainnet') {
      setTransferError('Mainnet transfers are disabled by default in this demo. Switch to Nile or Shasta testnet.');
      return;
    }
    let activeWalletChainId = connectionState.chainId;
    try {
      const adapterWithNetwork = adapter as unknown as { network?: () => Promise<{ chainId?: string }> };
      if (typeof adapterWithNetwork.network === 'function') {
        const net = await adapterWithNetwork.network();
        if (net?.chainId) {
          activeWalletChainId = net.chainId;
        }
      }
    } catch (e) {
      console.warn('[DevDemo] Could not query wallet network before transfer:', e);
    }
    if (!ALLOW_MAINNET && activeWalletChainId?.toLowerCase() === CHAIN_ID.Mainnet.toLowerCase()) {
      setTransferError('Blocked: wallet is connected to TRON Mainnet. Switch your wallet to Nile or Shasta testnet.');
      return;
    }
    if (activeWalletChainId && activeWalletChainId.toLowerCase() !== expectedChainId.toLowerCase()) {
      setTransferError(
        `Network mismatch: wallet is on ${activeWalletChainId}, but TronWeb node is set to ${network} (${expectedChainId}). Switch either the wallet or the TronWeb node so they match.`
      );
      return;
    }
    let transaction;
    try {
      transaction = await tronWeb.transactionBuilder.sendTrx(receiver, tronWeb.toSun(0.000001) as unknown as number, adapter.address || '');
    } catch (e) {
      console.error('[DevDemo] Failed to build transfer transaction:', e);
      setTransferError(`Failed to build the transaction on ${network}: ${e instanceof Error ? e.message : String(e)}`);
      return;
    }
    let signedTransaction: any;
    try {
      signedTransaction = await adapter.signTransaction(transaction);
    } catch (e) {
      console.log(e);
      setTransferError(`Signing was rejected or failed: ${e instanceof Error ? e.message : String(e)}`);
      return;
    }
    let res;
    try {
      res = await tronWeb.trx.sendRawTransaction(signedTransaction);
    } catch (e) {
      console.error('[DevDemo] Failed to broadcast transfer transaction:', e);
      setTransferError(`Failed to broadcast the transaction on ${network}: ${e instanceof Error ? e.message : String(e)}`);
      return;
    }
    setSuccess(!!res?.result);
    setOpen(true);
    setTitle('Transfer');
  };

  const InformAlertContent = useMemo(() => {
    if (title === 'Transfer') {
      return (
        <InformAlertText>
          {success ? (
            <>
              Success! You can confirm your transaction on{' '}
              <Link href={`${TRONSCAN_URL[connectionState.chainId] || TRONSCAN_URL[CHAIN_ID.Nile]}#/address/${connectionState.address}`} target="_blank" rel="noreferrer">
                TronScan
              </Link>
            </>
          ) : (
            'Transfer failed'
          )}
        </InformAlertText>
      );
    }
    if (title === 'Sign Message') {
      return (
        <InformAlertText>
          {success ? (
            <>
              Success! The signature is{' '}
              <i>
                {signature?.slice(0, 6)}...{signature?.slice(-6)}
              </i>
            </>
          ) : (
            'Failed to sign the message'
          )}
        </InformAlertText>
      );
    }
    if (title === 'Sign TypedData') {
      return (
        <InformAlertText>
          {success ? (
            <>
              Success! The signature is{' '}
              <i>
                {signature?.slice(0, 6)}...{signature?.slice(-6)}
              </i>
            </>
          ) : (
            'Failed to sign typed data'
          )}
        </InformAlertText>
      );
    }
  }, [title, success, signature, connectionState.chainId, connectionState.address]);

  const [isReceiverError, setIsReceiverError] = useState(false);
  useEffect(() => {
    setIsReceiverError(!!receiver && !tronWeb.isAddress(receiver));
  }, [receiver, setIsReceiverError]);

  useEffect(() => {
    if (!adapter || !connectionState.connected || typedDataTouched.current) return;
    // `chainId` arrives asynchronously (adapter.network()) after `connected` flips to true,
    // so keep refreshing the generated defaults until the user edits them.
    const address = connectionState.address || adapter.address || '';
    const chainId = connectionState.chainId ? parseInt(connectionState.chainId, 16) : 0;
    const defaults = {
      domain: {
        name: 'Permit',
        version: '1',
        chainId,
        verifyingContract: address,
      },
      types: {
        Permit: [
          { name: 'owner', type: 'address' },
          { name: 'spender', type: 'address' },
          { name: 'value', type: 'uint256' },
          { name: 'nonce', type: 'uint256' },
          { name: 'deadline', type: 'uint256' },
        ],
      },
      message: {
        owner: address,
        spender: address,
        value: 1000000,
        nonce: 0,
        deadline: 9999999999,
      },
    };
    setTypedDataInput(JSON.stringify(defaults, null, 2));
  }, [adapter, connectionState.connected, connectionState.chainId, connectionState.address]);
  return (
    <UsageBox background="linear-gradient(210deg, #CEA5BA -1.29%, #4643DF 21.87%, #4643DF 74.72%, #41B7E9 98.71%)">
      <UsageTitle>Sign Usage</UsageTitle>
      <MessageInput placeholder="Message to sign" disableUnderline={true} value={message} onChange={(e) => setMessage(e.target.value)} />
      <Button disabled={!connectionState.connected} onClick={onSignMessage}>
        Sign Message
      </Button>
      <TypedDataActions>
        <TypedDataActionButton type="button" onClick={onPasteTypedData}>
          Paste
        </TypedDataActionButton>
        <TypedDataActionButton type="button" onClick={onClearTypedData} disabled={!typedDataInput}>
          Clear
        </TypedDataActionButton>
      </TypedDataActions>
      <TypedDataInput
        placeholder="TypedData JSON"
        disableUnderline={!typedDataError}
        value={typedDataInput}
        onChange={(e) => {
          typedDataTouched.current = true;
          setTypedDataInput(e.target.value);
          if (typedDataError) setTypedDataError('');
        }}
        multiline
        minRows={6}
        maxRows={14}
        error={!!typedDataError}
      />
      <TypedDataErrorText>{typedDataError}</TypedDataErrorText>
      <FormControlLabel
        control={<Checkbox checked={chainIdAsString} onChange={(e) => setChainIdAsString(e.target.checked)} sx={{ color: '#fff', padding: '4px 8px', '&.Mui-checked': { color: '#fff' } }} />}
        label="Pass domain.chainId as string"
        sx={{ color: '#fff', marginLeft: '-4px', marginBottom: '8px', '& .MuiFormControlLabel-label': { fontSize: '13px' } }}
      />
      <Button disabled={!connectionState.connected} onClick={onSignTypedData}>
        Sign TypedData (TIP-712)
      </Button>
      <NetworkSelect value={network} onChange={(e) => onNetworkChange(e.target.value as TronWebNetwork)} aria-label="TronWeb network">
        {AVAILABLE_TRONWEB_NETWORKS.map((n) => (
          <option key={n} value={n} style={{ color: '#000' }}>
            TronWeb: {n}
          </option>
        ))}
      </NetworkSelect>
      <NetworkHint>
        fullNode: {TRONWEB_NETWORKS[network]} ({expectedChainId})
      </NetworkHint>
      <NetworkHint>
        Transfer preview: 0.000001 TRX (+ bandwidth/fee) on {network} to {receiver || '—'}. Use a dedicated testnet wallet.
      </NetworkHint>
      {(isNetworkMismatch || isWalletMainnetBlocked || transferError) && (
        <TypedDataErrorText style={{ marginTop: '8px', marginBottom: '4px' }}>
          {transferError ||
            (isWalletMainnetBlocked
              ? 'Wallet is on TRON Mainnet, which is disabled by default. Switch to Nile or Shasta testnet.'
              : `Wallet chain (${connectionState.chainId}) does not match selected TronWeb node (${network}: ${expectedChainId}).`)}
        </TypedDataErrorText>
      )}
      <MessageInput marginTop="10px" placeholder="Receiver Address" disableUnderline={!isReceiverError} value={receiver} onChange={(e) => setReceiver(e.target.value)} error={isReceiverError} />
      <Button disabled={!connectionState.connected || !receiver || isReceiverError || isNetworkMismatch || isWalletMainnetBlocked} onClick={onTransfer}>
        Transfer
      </Button>
      <InformAlert open={open} autoHideDuration={6000} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
        <InformAlertWrap>
          {success ? <SuccessIcon /> : <ErrorIcon />}
          <div style={{ marginLeft: '10px', position: 'relative', flex: '1' }}>
            <Typography color="rgba(7, 9, 76, 1)">{title}</Typography>
            <CloseRoundedIcon color="action" style={{ position: 'absolute', top: '0', right: '0', cursor: 'pointer' }} onClick={() => setOpen(false)} />
            {InformAlertContent}
          </div>
        </InformAlertWrap>
      </InformAlert>
    </UsageBox>
  );
}
