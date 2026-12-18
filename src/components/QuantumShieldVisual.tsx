import { ShieldCheck } from "lucide-react";

export function QuantumShieldVisual() {
  return (
    <div className="glass-card holo-rim hud-corners relative overflow-hidden rounded-[32px] p-6 sm:p-8">
      <span className="holo-edge" aria-hidden="true" />
      <span className="hud-corner tl" aria-hidden="true" />
      <span className="hud-corner tr" aria-hidden="true" />
      <span className="hud-corner bl" aria-hidden="true" />
      <span className="hud-corner br" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl"
      />
      <div className="grid items-center gap-8 lg:grid-cols-12">
        {/* Custom animated geometric Falcon-1024 Lattice SVG */}
        <div className="flex items-center justify-center lg:col-span-5">
          <div className="relative flex h-64 w-64 items-center justify-center">
            <svg
              viewBox="0 0 260 260"
              className="h-full w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Post-Quantum Falcon-1024 Lattice Shield Visualization"
            >
              <defs>
                <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.35" />
                  <stop offset="65%" stopColor="#10B981" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#040807" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="ringEmerald" x1="0" y1="0" x2="260" y2="260" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#34D399" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#10B981" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              <circle cx="130" cy="130" r="118" fill="url(#coreGlow)" />

              {/* Outer dashed quantum orbit */}
              <circle
                cx="130"
                cy="130"
                r="112"
                stroke="url(#ringEmerald)"
                strokeWidth="1.25"
                strokeDasharray="6 8"
              />

              {/* Mid hexagonal post-quantum lattice */}
              <polygon
                points="130,36 211,83 211,177 130,224 49,177 49,83"
                stroke="#34D399"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                fill="#071913"
                fillOpacity="0.35"
              />
              <polygon
                points="130,58 192,94 192,166 130,202 68,166 68,94"
                stroke="#F59E0B"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeDasharray="3 4"
              />

              {/* Cross-lattice vectors */}
              <line x1="130" y1="36" x2="130" y2="224" stroke="#34D399" strokeOpacity="0.16" />
              <line x1="49" y1="83" x2="211" y2="177" stroke="#34D399" strokeOpacity="0.16" />
              <line x1="211" y1="83" x2="49" y2="177" stroke="#F59E0B" strokeOpacity="0.16" />

              {/* Lattice vertices */}
              {[
                [130, 36, "#34D399"],
                [211, 83, "#FBBF24"],
                [211, 177, "#34D399"],
                [130, 224, "#FBBF24"],
                [49, 177, "#34D399"],
                [49, 83, "#FBBF24"],
              ].map(([cx, cy, color], idx) => (
                <g key={idx}>
                  <circle cx={cx as number} cy={cy as number} r="6.5" fill={color as string} fillOpacity="0.2" />
                  <circle cx={cx as number} cy={cy as number} r="3" fill={color as string} />
                </g>
              ))}
            </svg>

            {/* Center Sovereign Shield Core */}
            <div className="absolute flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-emerald-400/40 bg-[#061812]/90 shadow-2xl shadow-emerald-500/20 backdrop-blur-md">
              <ShieldCheck className="h-7 w-7 text-emerald-300" />
              <span className="mt-1 font-mono text-[9px] font-semibold tracking-wider text-amber-300">
                FALCON-1024
              </span>
            </div>
          </div>
        </div>

        {/* Cryptographic Spec Breakdown */}
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-300">
            Post-Quantum Cryptographic Architecture
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Engineered to Outlast Classical Cryptography
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            While traditional banking rails and legacy blockchains rely exclusively on
            classical elliptic-curve or RSA cryptography, FARM builds on Algorand&apos;s
            quantum-resistant State Proofs powered by NIST-selected{" "}
            <strong className="text-white">Falcon-1024</strong> lattice signatures — paired
            with simple FARM account creation and 100% non-custodial ownership.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="glass-tile rounded-2xl p-4">
              <p className="font-mono text-[10px] uppercase text-slate-300">Signature Scheme</p>
              <p className="mt-1 font-display text-base font-bold text-emerald-300">
                Falcon-1024
              </p>
              <p className="mt-1 text-[11px] text-slate-300">Lattice-based PQ security</p>
            </div>
            <div className="glass-tile rounded-2xl p-4">
              <p className="font-mono text-[10px] uppercase text-slate-300">Custody Exposure</p>
              <p className="mt-1 font-display text-base font-bold text-amber-300">
                0% Pooled
              </p>
              <p className="mt-1 text-[11px] text-slate-300">Zero bank deposits taken</p>
            </div>
            <div className="glass-tile rounded-2xl p-4">
              <p className="font-mono text-[10px] uppercase text-slate-300">Freeze Capability</p>
              <p className="mt-1 font-display text-base font-bold text-white">
                Impossible
              </p>
              <p className="mt-1 text-[11px] text-slate-300">No one can move your money</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
