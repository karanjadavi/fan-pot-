"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { WalletProvider, useWallet } from "@/lib/WalletContext";
import { createPot } from "@/lib/pots";

function HomeInner() {
  const { seed, address, balance, isNew, ready } = useWallet();
  const [showSeed, setShowSeed] = useState(isNew);
  const [potName, setPotName] = useState("");
  const [crest, setCrest] = useState("⚽");
  const [joinCode, setJoinCode] = useState("");
  const router = useRouter();

  const words = seed ? seed.split(" ") : [];

  function handleCreatePot() {
    if (!address || !potName.trim()) return;
    const pot = createPot(potName.trim(), crest, address);
    router.push(`/pot/${pot.id}`);
  }

  function handleJoin() {
    if (!joinCode.trim()) return;
    router.push(`/pot/${joinCode.trim().toUpperCase()}`);
  }

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: "40px 20px" }}>
      <p style={{ color: "var(--chalk)", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>
        Matchday Wallet
      </p>
      <h1 style={{ fontSize: 32, fontWeight: 700, textTransform: "uppercase", margin: "4px 0" }}>
        Fan Pot
      </h1>
      <div className="chalk-rule" />

      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <strong style={{ color: "var(--gold)", fontSize: 14, textTransform: "uppercase" }}>
            Your Squad Sheet
          </strong>
          <button
            onClick={() => setShowSeed((s) => !s)}
            style={{ background: "none", border: "none", color: "var(--chalk)", textDecoration: "underline" }}
          >
            {showSeed ? "Hide" : "Reveal"}
          </button>
        </div>
        <p style={{ fontSize: 13, color: "var(--chalk)", marginBottom: 12 }}>
          These 12 words <em>are</em> your wallet. No one else holds them. Write them down somewhere safe.
        </p>
        {showSeed && words.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
            {words.map((w, i) => (
              <div key={i} style={{ border: "1px solid rgba(255,255,255,0.1)", background: "var(--pitch)", borderRadius: 4, padding: "6px 8px" }}>
                <span className="scoreboard" style={{ fontSize: 10, color: "var(--chalk)", marginRight: 6 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span style={{ fontSize: 14 }}>{w}</span>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ border: "1px dashed rgba(255,255,255,0.15)", borderRadius: 4, padding: "24px 0", textAlign: "center", fontSize: 12, color: "var(--chalk)" }}>
            Tap reveal to see your recovery words
          </div>
        )}
      </div>

      <div className="card" style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontSize: 11, color: "var(--chalk)", textTransform: "uppercase" }}>Your address</p>
          <p className="scoreboard" style={{ fontSize: 14 }}>
            {address ? `${address.slice(0, 6)}…${address.slice(-4)}` : "—"}
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ fontSize: 11, color: "var(--chalk)", textTransform: "uppercase" }}>Sepolia ETH</p>
          <p className="scoreboard" style={{ fontSize: 14, color: "var(--gold)" }}>
            {ready ? balance : "…"}
          </p>
        </div>
      </div>

      <h2 style={{ fontSize: 14, textTransform: "uppercase", marginBottom: 12 }}>Start a pot</h2>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {["⚽", "🏆", "🦁", "🐐"].map((e) => (
          <button
            key={e}
            onClick={() => setCrest(e)}
            style={{
              width: 40, height: 40, borderRadius: 4, fontSize: 18,
              border: crest === e ? "1px solid var(--gold)" : "1px solid rgba(255,255,255,0.1)",
              background: crest === e ? "rgba(232,185,35,0.1)" : "transparent",
              color: "var(--floodlight)",
            }}
          >
            {e}
          </button>
        ))}
      </div>
      <input
        value={potName}
        onChange={(e) => setPotName(e.target.value)}
        placeholder="Man of the Match — Kenya v Nigeria"
        style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", marginBottom: 12, background: "transparent", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 4, color: "var(--floodlight)" }}
      />
      <button
        onClick={handleCreatePot}
        disabled={!potName.trim() || !address}
        style={{ width: "100%", padding: 12, background: "var(--gold)", color: "var(--pitch)", border: "none", borderRadius: 4, fontWeight: 700, textTransform: "uppercase", opacity: (!potName.trim() || !address) ? 0.4 : 1 }}
      >
        Kick off
      </button>

      <div className="chalk-rule" />

      <h2 style={{ fontSize: 14, textTransform: "uppercase", marginBottom: 12 }}>Join a pot</h2>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={joinCode}
          onChange={(e) => setJoinCode(e.target.value)}
          placeholder="POT CODE"
          style={{ flex: 1, padding: "10px 12px", background: "transparent", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 4, color: "var(--floodlight)", textTransform: "uppercase" }}
        />
        <button
          onClick={handleJoin}
          disabled={!joinCode.trim()}
          style={{ padding: "0 20px", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 4, background: "transparent", color: "var(--floodlight)", opacity: !joinCode.trim() ? 0.4 : 1 }}
        >
          Go
        </button>
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <WalletProvider>
      <HomeInner />
    </WalletProvider>
  );
}
