'use client';

import { useEffect, useState } from 'react';
import { loadOrCreateSeed, getAddress, getBalanceEth } from '@/lib/wallet';

export default function Home() {
  const [seed, setSeed] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [address, setAddress] = useState(null);
  const [balance, setBalance] = useState(null);

  useEffect(() => {
    loadOrCreateSeed().then(({ seed, isNew }) => {
      setSeed(seed);
      setIsNew(isNew);
      getAddress(seed).then(setAddress);
    });
  }, []);

  useEffect(() => {
    if (address && seed) {
      getBalanceEth(seed).then(setBalance);
    }
  }, [address, seed]);

  return (
    <main style={{ padding: 40, fontFamily: 'monospace' }}>
      <h1>Fan Pot — Wallet Test</h1>
      <p>{isNew ? 'Generated a brand new wallet.' : 'Loaded your existing wallet.'}</p>
      <p>Seed: {seed || 'loading...'}</p>
      <p>Address: {address || 'loading...'}</p>
      <p>Balance: {balance !== null ? `${balance} ETH` : 'loading...'}</p>
    </main>
  );
}
