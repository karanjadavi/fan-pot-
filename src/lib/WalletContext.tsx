"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { loadOrCreateSeed, getAddress, getBalanceEth } from "./wallet";

const WalletCtx = createContext({
  seed: null,
  address: null,
  balance: null,
  isNew: false,
  ready: false,
  refreshBalance: async () => {},
});

export function WalletProvider({ children }) {
  const [seed, setSeed] = useState(null);
  const [address, setAddress] = useState(null);
  const [balance, setBalance] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadOrCreateSeed().then(({ seed, isNew }) => {
      setSeed(seed);
      setIsNew(isNew);
      getAddress(seed).then(setAddress);
    });
  }, []);

  const refreshBalance = useCallback(async () => {
    if (!seed) return;
    const b = await getBalanceEth(seed);
    setBalance(b);
  }, [seed]);

  useEffect(() => {
    if (address) {
      refreshBalance().finally(() => setReady(true));
    }
  }, [address, refreshBalance]);

  return (
    <WalletCtx.Provider value={{ seed, address, balance, isNew, ready, refreshBalance }}>
      {children}
    </WalletCtx.Provider>
  );
}

export function useWallet() {
  return useContext(WalletCtx);
}
