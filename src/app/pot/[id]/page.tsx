"use client";

import { useEffect, useState, use } from "react";
import { WalletProvider, useWallet } from "@/lib/WalletContext";
import { getPot, addContribution, setPayout, potTotal } from "@/lib/pots";
import { sendTip } from "@/lib/wallet";

function PotInner({ id }: { id: string }) {
  const { seed, address } = useWallet();
  const [pot, setPot] = useState<any>(null);
  const [amount, setAmount] = useState<string>("0.001");
  const [status, setStatus] = useState<string | null>(null);
  const [sending, setSending] = useState<boolean>(false);
  const [payoutAddr, setPayoutAddr] = useState<string>("");

  function refresh() {
    setPot(getPot(id));
  }

  useEffect(() => {
    refresh();
    const t = setInterval(refresh, 2500);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleTip() {
    if (!seed || !address || !pot) return;
    setSending(true);
    setStatus("Signing with your key…");
    try {
      const txHash = await sendTip(seed, pot.createdBy, amount);
      addContribution(id, { address, amount, txHash, time: Date.now() });
      setStatus("Tip in! ⚽");
      refresh();
    } catch (err: any) {
      setStatus("Couldn't send: " + (err?.message || "unknown error") + ". Fund this wallet with Sepolia ETH first.");
    } finally {
      setSending(false);
    }
  }

  async function handlePayout() {
    if (!seed || !pot || !payoutAddr.trim()) return;
    setSending(true);
    setStatus("Sending full-time payout…");
    try {
      const total = potTotal(pot).toFixed(5);
      const txHash = await sendTip(seed, payoutAddr.trim(), total);
      setPayout(id, payoutAddr.trim(), txHash);
      setStatus("Payout sent. Full time.");
      refresh();
    } catch (err: any) {
      setStatus("Couldn't pay out: " + (err?.message || "unknown error"));
    } finally {
      setSending(false);
    }
  }

  if (!pot) {
    return (
      <main style={{ maxWidth: 420, margin: "0 auto", padding: "80px 20px", textAlign: "center" }}>
        <h1 style={{ fontSize: 24, textTransform: "uppercase" }}>No pot found</h1>
        <p style={{ color: "var(--chalk)", fontSize: 14, marginTop: 8 }}>
          Double check the code, or start a new pot from the home screen.
        </p>
      </main>
    );
  }

  const isCreator = address === pot.createdBy;
  const total = potTotal(pot);

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: "40px 20px" }}>
      <p style={{ color: "var(--chalk)", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>
        Pot code · {pot.id}
      </p>
      <h1 style={{ fontSize: 28, fontWeight: 700, textTransform: "uppercase", margin: "4px 0" }}>
        {pot.crest} {pot.name}
      </h1>
      <div className="chalk-rule" />

      <div className="card" style={{ textAlign: "center", borderColor: "rgba(232,185,35,0.3)" }}>
        <p style={{ fontSize: 11, color: "var(--chalk)", textTransform: "uppercase" }}>Pot total · Sepolia ETH</p>
        <p className="scoreboard" style={{ fontSize: 40, fontWeight: 700, color: "var(--gold)" }}>
          {total.toFixed(5)}
        </p>
        <p style={{ fontSize: 12, color: "var(--chalk)" }}>
          {pot.contributions.length} tip{pot.contributions.length === 1 ? "" : "s"} from the stands
        </p>
      </div>

      {!pot.payoutTxHash && (
        <div className="card">
          <h2 style={{ fontSize: 14, textTransform: "uppercase", marginBottom: 12 }}>Tip the pot</h2>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            {["0.0005", "0.001", "0.005"].map((v) => (
              <button
                key={v}
                onClick={() => setAmount(v)}
                className="scoreboard"
                style={{
                  flex: 1, padding: 8, borderRadius: 4,
                  border: amount === v ? "1px solid var(--gold)" : "1px solid rgba(255,255,255,0.15)",
                  background: amount === v ? "rgba(232,185,35,0.1)" : "transparent",
                  color: amount === v ? "var(--gold)" : "var(--floodlight)",
                }}
              >
                {v}
              </button>
            ))}
          </div>
          <button
            onClick={handleTip}
            disabled={sending}
            style={{ width: "100%", padding: 12, background: "var(--gold)", color: "var(--pitch)", border: "none", borderRadius: 4, fontWeight: 700, textTransform: "uppercase", opacity: sending ? 0.5 : 1 }}
          >
            {sending ? "Sending…" : "Send tip"}
          </button>
        </div>
      )}

      <h2 style={{ fontSize: 14, textTransform: "uppercase", marginBottom: 12 }}>Line-up of tippers</h2>
      {pot.contributions.length === 0 ? (
        <div style={{ border: "1px dashed rgba(255,255,255,0.15)", borderRadius: 4, padding: "24px 0", textAlign: "center", fontSize: 12, color: "var(--chalk)", marginBottom: 24 }}>
          No tips yet — first one gets the captain's armband
        </div>
      ) : (
        <div style={{ marginBottom: 24 }}>
          {pot.contributions.slice().reverse().map((c: any, i: number) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 4, padding: "8px 12px", marginBottom: 8, fontSize: 12 }}>
              <span className="scoreboard">{c.address.slice(0, 6)}…{c.address.slice(-4)}</span>
              <span className="scoreboard" style={{ color: "var(--gold)" }}>{c.amount} ETH</span>
            </div>
          ))}
        </div>
      )}

      <div className="chalk-rule" />

      <h2 style={{ fontSize: 14, textTransform: "uppercase", marginBottom: 12 }}>Full-time payout</h2>
      {pot.payoutTxHash ? (
        <div className="card" style={{ borderColor: "rgba(194,59,59,0.4)", background: "rgba(194,59,59,0.1)" }}>
          <p>Paid out to {pot.payoutTo?.slice(0, 6)}…{pot.payoutTo?.slice(-4)}</p>
          <p style={{ fontSize: 12, color: "var(--chalk)", marginTop: 4 }}>tx {pot.payoutTxHash}</p>
        </div>
      ) : isCreator ? (
        <>
          <input
            value={payoutAddr}
            onChange={(e) => setPayoutAddr(e.target.value)}
            placeholder="Recipient address (0x…)"
            style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", marginBottom: 12, background: "transparent", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 4, color: "var(--floodlight)" }}
          />
          <button
            onClick={handlePayout}
            disabled={sending || total === 0 || !payoutAddr.trim()}
            style={{ width: "100%", padding: 12, border: "1px solid var(--card-red)", color: "var(--card-red)", background: "transparent", borderRadius: 4, fontWeight: 700, textTransform: "uppercase", opacity: (sending || total === 0 || !payoutAddr.trim()) ? 0.4 : 1 }}
          >
            Blow the final whistle
          </button>
        </>
      ) : (
        <p style={{ fontSize: 12, color: "var(--chalk)" }}>Only the pot creator can trigger the payout.</p>
      )}

      {status && <p style={{ textAlign: "center", fontSize: 12, color: "var(--chalk)", marginTop: 24 }}>{status}</p>}
    </main>
  );
}

export default function PotPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <WalletProvider>
      <PotInner id={id} />
    </WalletProvider>
  );
}
