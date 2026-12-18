import { QuantumShieldVisual } from "./QuantumShieldVisual";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  KeyRound,
  Lock,
  ServerOff,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from "lucide-react";

const bankRisks = [
  "Your money is pooled onto a third-party balance sheet",
  "Accounts can be frozen, delayed, or restricted without your consent",
  "Deposits are lent out under fractional-reserve models",
  "Legacy RSA / ECDSA signatures face long-term quantum decryption threats",
];

const farmGuarantees = [
  "100% Non-Custodial: you hold your own private keys and funds directly",
  "FARM is NOT a bank and NEVER accepts, holds, or pools deposits from anyone",
  "No one — including FARM — can freeze, move, reverse, or touch your money",
  "Post-Quantum Resistant: Falcon-1024 lattice signatures & Algorand State Proofs",
];

export function SecuritySection() {
  const [view, setView] = useState<"compare" | "architecture">("compare");

  return (
    <section id="security" className="relative py-20 sm:py-28">
      {/* Subtle emerald/gold glow behind security section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-96 max-w-4xl -translate-y-1/2 rounded-full bg-emerald-500/[0.07] blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-amber-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Post-Quantum Cryptography &amp; Self-Custody
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Not a Bank.{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-amber-300 bg-clip-text text-transparent">
                Unstoppable Self-Custody.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              FARM is pure software infrastructure. We do not accept deposits from anyone.
              Every user holds their own money directly on Algorand — backed by post-quantum
              resistant Falcon-1024 security engineered for the next decades.
            </p>
          </div>

          <div className="inline-flex self-start rounded-2xl border border-white/10 bg-white/[0.03] p-1">
            <button
              type="button"
              onClick={() => setView("compare")}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                view === "compare"
                  ? "bg-emerald-500 text-[#03120B]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Banks vs. FARM
            </button>
            <button
              type="button"
              onClick={() => setView("architecture")}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                view === "architecture"
                  ? "bg-emerald-500 text-[#03120B]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Falcon-1024 Flow
            </button>
          </div>
        </div>

        {view === "compare" ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Custodial Bank column */}
            <div className="rounded-[28px] border border-red-500/20 bg-gradient-to-b from-red-950/25 via-[#0E0A0A] to-[#080808] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-red-400/25 bg-red-500/10 text-red-300">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Custodial Banks &amp; Apps
                    </h3>
                    <p className="text-xs text-red-300/80">Third-party control over your money</p>
                  </div>
                </div>
                <span className="rounded-full border border-red-400/20 bg-red-500/10 px-2.5 py-1 font-mono text-[10px] uppercase text-red-300">
                  Custodial
                </span>
              </div>

              <ul className="mt-7 space-y-4">
                {bankRisks.map((risk) => (
                  <li key={risk} className="flex items-start gap-3 text-sm text-slate-300">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FARM Non-Custodial column */}
            <div className="glass-card relative overflow-hidden rounded-[28px] border-emerald-400/30 p-7 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl"
              />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      FARM Non-Custodial
                    </h3>
                    <p className="text-xs text-emerald-300">
                      You hold your keys. Nobody can touch your funds.
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] uppercase text-emerald-200">
                  Post-Quantum
                </span>
              </div>

              <ul className="relative mt-7 space-y-4">
                {farmGuarantees.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-100">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          /* Interactive Post-Quantum Cryptographic Flow */
          <div className="glass-card mt-10 rounded-[32px] p-6 sm:p-10">
            <div className="grid items-center gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-emerald-400/25 bg-black/40 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                  <KeyRound className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                  Step 01 · Local Custody
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  Your Device Holds the Keys
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Private keys are generated and controlled solely by you. Transactions are
                  authorized directly by your signature — never by a bank teller or custodian.
                </p>
              </div>

              <div className="rounded-2xl border border-amber-400/25 bg-black/40 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300">
                  <Cpu className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-amber-300">
                  Step 02 · Lattice Cryptography
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  Falcon-1024 Post-Quantum Proofs
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Algorand&apos;s NIST-selected Falcon-1024 lattice cryptography and State Proofs
                  defend on-chain history and consensus against future quantum computing attacks.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-black/40 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                  <ServerOff className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-slate-300">
                  Step 03 · Zero Custodian Risk
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  Zero FARM Access to Funds
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  FARM servers cannot withdraw, freeze, re-route, or seize your balance. Because
                  we accept zero deposits, your wealth remains permanently sovereign.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] px-5 py-4">
              <div className="flex items-center gap-3 text-sm text-emerald-100">
                <Lock className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>
                  <strong className="font-semibold text-white">Sovereign by design:</strong>{" "}
                  Your Device <ArrowRight className="mx-1 inline h-3.5 w-3.5" /> Falcon-1024
                  Verification <ArrowRight className="mx-1 inline h-3.5 w-3.5" /> Algorand
                  On-Chain Finality
                </span>
              </div>
              <span className="font-mono text-xs text-amber-300">
                FARM Custody Access: 0%
              </span>
            </div>
          </div>
        )}

        <div className="mt-8"><QuantumShieldVisual /></div>

        {/* Prominent inline callout bar */}
        <div className="glass-gold mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <div>
              <p className="font-display text-base font-bold text-white">
                FARM Does Not Accept Deposits From Anyone
              </p>
              <p className="mt-1 text-sm text-slate-300">
                We are not a bank. You are always the sole holder of your money, keys, and
                assets — secured by post-quantum resistant infrastructure.
              </p>
            </div>
          </div>
          <a
            href="#disclosure"
            className="shrink-0 rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-400/20"
          >
            Read Full Disclosure
          </a>
        </div>
      </div>
    </section>
  );
}
