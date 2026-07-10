"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { loadOrCreateSeed, getAddress, getBalanceEth } from "./wallet";

type WalletState = {
  seed: string | null;
  address: string | null;
  balance: string | null;
  isNew: boolean;
  ready: boolean;
  refreshBalance: () => Promise<void>;
};

const WalletCtx = createContext<WalletState>({
  seed: null,
  address: null,
  balance: null,
  isNew: false,
  ready: false,
  refreshBalance: async () => {},
});

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [seed, setSeed] = useState<string | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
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
