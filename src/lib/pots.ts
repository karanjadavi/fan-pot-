function readAll() {
  const raw = window.localStorage.getItem("fanpot:pots");
  return raw ? JSON.parse(raw) : {};
}

function writeAll(pots) {
  window.localStorage.setItem("fanpot:pots", JSON.stringify(pots));
}

export function createPot(name, crest, createdBy) {
  const pot = {
    id: Math.random().toString(36).slice(2, 8).toUpperCase(),
    name,
    crest,
    createdBy,
    contributions: [],
    createdAt: Date.now(),
  };
  const all = readAll();
  all[pot.id] = pot;
  writeAll(all);
  return pot;
}

export function getPot(id) {
  const all = readAll();
  return all[id] || null;
}

export function addContribution(id, contribution) {
  const all = readAll();
  const pot = all[id];
  if (!pot) return null;
  pot.contributions.push(contribution);
  writeAll(all);
  return pot;
}

export function setPayout(id, to, txHash) {
  const all = readAll();
  const pot = all[id];
  if (!pot) return null;
  pot.payoutTo = to;
  pot.payoutTxHash = txHash;
  writeAll(all);
  return pot;
}

export function potTotal(pot) {
  return pot.contributions.reduce((sum, c) => sum + parseFloat(c.amount), 0);
}
