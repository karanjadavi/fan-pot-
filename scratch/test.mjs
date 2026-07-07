import WDK from '@tetherto/wdk';
import WalletManagerEvm from '@tetherto/wdk-wallet-evm';
import fs from 'fs';

const SEED_FILE = 'scratch/seed.txt';
const seedPhrase = fs.readFileSync(SEED_FILE, 'utf8').trim();

const wallet = new WalletManagerEvm(seedPhrase, {
  provider: 'https://ethereum-sepolia-rpc.publicnode.com',
});

const sender = await wallet.getAccount(0);
const recipient = await wallet.getAccount(1);

const senderAddress = await sender.getAddress();
const recipientAddress = await recipient.getAddress();

console.log('Sender (account 0):', senderAddress);
console.log('Recipient (account 1):', recipientAddress);

console.log('Sending 0.001 ETH...');
const tx = await sender.sendTransaction({
  to: recipientAddress,
  value: BigInt(0.001 * 1e18),
});
console.log('Transaction hash:', tx.hash);

console.log('Waiting a moment, then checking balances...');
await new Promise((r) => setTimeout(r, 8000));

const senderBalance = await sender.getBalance();
const recipientBalance = await recipient.getBalance();
console.log('Sender balance now:', Number(senderBalance) / 1e18, 'ETH');
console.log('Recipient balance now:', Number(recipientBalance) / 1e18, 'ETH');
