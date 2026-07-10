function readAll(): Record<string, any> {
  const raw = window.localStorage.getItem("fanpot:pots");
  return raw ? JSON.parse(raw) : {};
}

function writeAll(pots: Record<string, any>) {
  window.localStorage.setItem("fanpot:pots", JSON.stringify(pots));
}

export function createPot(name: string, crest: string, createdBy: string) {
  const pot = {
    id: Math.random().toString(36).slice(2, 8).toUpperCase(),
    name,
    crest,
    createdBy,
    contributions: [] as any[],
    createdAt: Date.now(),
  };
  const all = readAll();
  all[pot.id] = pot;
  writeAll(all);
  return pot;
}

export function getPot(id: string): any {
  const all = readAll();
  return all[id] || null;
}

export function addContribution(id: string, contribution: any) {
  const all = readAll();
  const pot = all[id];
  if (!pot) return null;
  pot.contributions.push(contribution);
  writeAll(all);
  return pot;
}

export function setPayout(id: string, to: string, txHash: string) {
  const all = readAll();
  const pot = all[id];
  if (!pot) return null;
  pot.payoutTo = to;
  pot.payoutTxHash = txHash;
  writeAll(all);
  return pot;
}

export function potTotal(pot: any): number {
  return pot.contributions.reduce((sum: number, c: any) => sum + parseFloat(c.amount), 0);
}
