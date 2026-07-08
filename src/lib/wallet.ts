async function loadWDK() {
  const { default: WDK } = await import('@tetherto/wdk');
  return WDK;
}

async function loadWalletManagerEvm() {
  const { default: WalletManagerEvm } = await import('@tetherto/wdk-wallet-evm');
  return WalletManagerEvm;
}

const SEPOLIA_RPC = 'https://ethereum-sepolia-rpc.publicnode.com';
const SEED_STORAGE_KEY = 'fanpot:seed';

export async function loadOrCreateSeed() {
  const existing = window.localStorage.getItem(SEED_STORAGE_KEY);
  if (existing) return { seed: existing, isNew: false };

  const WDK = await loadWDK();
  const seed = WDK.getRandomSeedPhrase();
  window.localStorage.setItem(SEED_STORAGE_KEY, seed);
  return { seed, isNew: true };
}

export async function getAccount(seed) {
  const WalletManagerEvm = await loadWalletManagerEvm();
  const wallet = new WalletManagerEvm(seed, { provider: SEPOLIA_RPC });
  return wallet.getAccount(0);
}

export async function getAddress(seed) {
  const account = await getAccount(seed);
  return account.getAddress();
}

export async function getBalanceEth(seed) {
  const account = await getAccount(seed);
  const balanceWei = await account.getBalance();
  return (Number(balanceWei) / 1e18).toFixed(5);
}

export async function sendTip(seed, toAddress, amountEth) {
  const account = await getAccount(seed);
  const amountWei = BigInt(Math.round(parseFloat(amountEth) * 1e18));
  const tx = await account.sendTransaction({ to: toAddress, value: amountWei });
  return tx.hash;
}
