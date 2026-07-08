const address = "0xcAb38188f663308B2b57FA7B91DEF651D5669b45";

const response = await fetch("https://ethereum-sepolia-rpc.publicnode.com", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    jsonrpc: "2.0",
    method: "eth_getBalance",
    params: [address, "latest"],
    id: 1,
  }),
});

const data = await response.json();
const balanceWei = BigInt(data.result);
console.log("Address:", address);
console.log("Balance (ETH):", Number(balanceWei) / 1e18);
