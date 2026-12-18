import { FarmCoinGlyph, FarmLogoMark } from "./BrandMark";
import {
  Bot,
  Download,
  Fingerprint,
  Lock,
  QrCode,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Layers,
  Cpu,
} from "lucide-react";
import { QuantumMeshCanvas } from "./QuantumMeshCanvas";

const architecturalPillars = [
  { value: "100%", label: "Non-Custodial", detail: "Every user holds their own money" },
  { value: "Zero", label: "Deposits Taken", detail: "Software, never a bank" },
  { value: "Falcon-1024", label: "Post-Quantum", detail: "Algorand lattice security" },
  { value: "53 Apps", label: "Mkulima Connect", detail: "Built-in SI integrations" },
  { value: "16 Modules", label: "Live Ecosystem", detail: "Payments to tokenization" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <QuantumMeshCanvas />

      {/* Subtle grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(52,211,153,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(52,211,153,0.4) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial hero column */}
          <div className="lg:col-span-7">
            <div className="glass-pill inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-200">
                100% Non-Custodial · Falcon-1024 Post-Quantum · Algorand
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[64px] lg:leading-[1.04]">
              Your Money. Always Yours.{" "}
              <span className="text-holo">
                Post-Quantum Ready.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              FARM is Africa&apos;s non-custodial fintech, commerce, and SI ecosystem. Move
              value with <strong className="font-semibold text-white">Lipa na FARM</strong>,
              protect deals with smart escrow, tokenize real-world assets, and automate work
              with <strong className="font-semibold text-white">Mkulima SI</strong>. Just
              create your FARM account — no seed phrases to write down or manage — and stay
              100% non-custodial, holding your money directly where no one, including FARM,
              can access, freeze, or move it.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="https://play.google.com/store/apps/details?id=farmapp.africa"
                target="_blank"
                rel="noreferrer"
                className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-[#03120B] sm:text-base"
              >
                <Download className="h-4 w-4" />
                Download the FARM App
              </a>

              <a
                href="#app-only"
                className="btn-glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white sm:text-base"
              >
                <Smartphone className="h-4 w-4 text-emerald-300" />
                App-Only Access
              </a>

              <a
                href="#security"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-emerald-300/90 transition hover:text-emerald-200"
              >
                <ShieldCheck className="h-4 w-4" />
                Not a bank — see why
              </a>
            </div>

            {/* App-only security note */}
            <div
              id="app-only"
              className="glass-card mt-7 flex max-w-2xl items-start gap-3.5 rounded-3xl px-4 py-3.5 sm:px-5"
            >
              <div className="glass-tile flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-emerald-300">
                <Fingerprint className="h-5 w-5" />
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                <strong className="font-semibold text-white">
                  For security purposes, FARM is accessed exclusively through the official
                  FARM mobile app.
                </strong>{" "}
                Your account stays bound to your device and protected by biometric unlock,
                with no browser login exposure.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Fingerprint className="h-3.5 w-3.5 text-emerald-400" />
                Simple account creation · no seed phrases
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-amber-400" />
                No deposits accepted or pooled
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-emerald-400" />
                Quantum-resistant cryptography
              </span>
            </div>
          </div>

          {/* Right interactive floating curved-glass app preview */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-[440px]">
              {/* Top-right floating Lipa na FARM pill */}
              <div className="animate-float-reverse glass-card absolute -top-11 -right-3 z-20 hidden items-center gap-2.5 rounded-3xl px-3.5 py-2.5 sm:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                  <QrCode className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Lipa na FARM</p>
                  <p className="font-mono text-[10px] text-emerald-300">
                    Instant QR · Non-Custodial
                  </p>
                </div>
              </div>

              {/* Main curved-glass FARM app mockup */}
              <div className="glass-card holo-rim hud-corners relative overflow-hidden rounded-[32px] p-5 sm:p-6">
                <span className="holo-edge" aria-hidden="true" />
                <span className="hud-corner tl" aria-hidden="true" />
                <span className="hud-corner tr" aria-hidden="true" />
                <span className="hud-corner bl" aria-hidden="true" />
                <span className="hud-corner br" aria-hidden="true" />
                {/* Ambient top rim light */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl"
                />

                {/* App header bar */}
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/30 bg-black">
                      <FarmLogoMark className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-white">FARM Wallet</p>
                      <p className="font-mono text-[10px] text-slate-300">
                        Official FARM Mobile App
                      </p>
                    </div>
                  </div>
                  <div className="glass-pill inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-200">
                    <ShieldCheck className="h-3 w-3 text-emerald-300" />
                    FALCON-1024
                  </div>
                </div>

                {/* Non-custodial card */}
                <div className="glass-tile relative mt-5 overflow-hidden rounded-3xl p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-emerald-300/80">
                        Non-Custodial Account
                      </p>
                      <div className="mt-2 flex items-center gap-2.5">
                        <FarmCoinGlyph className="h-7 w-auto" />
                        <span className="font-display text-2xl font-bold tracking-tight text-white">
                          Only You
                        </span>
                      </div>
                    </div>
                    <span className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-2 py-1 font-mono text-[10px] text-amber-300">
                      ALGORAND
                    </span>
                  </div>

                  <div className="glass-tile-dark mt-4 flex items-center justify-between rounded-2xl px-3 py-2">
                    <span className="font-mono text-[11px] text-slate-300">
                      Simple Sign-Up · No Seed Phrase
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Zero Freeze Risk
                    </span>
                  </div>

                  {/* Quick actions */}
                  <div className="mt-4 grid grid-cols-4 gap-2">
                    {[
                      { label: "Lipa QR", icon: QrCode },
                      { label: "Escrow", icon: Lock },
                      { label: "Tokenize", icon: Layers },
                      { label: "Mkulima", icon: Bot },
                    ].map((action) => (
                      <div
                        key={action.label}
                        className="glass-tile flex flex-col items-center gap-1.5 rounded-2xl py-2.5 text-center"
                      >
                        <action.icon className="h-4 w-4 text-emerald-300" />
                        <span className="text-[10px] font-medium text-slate-200">
                          {action.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live ecosystem modules inside card */}
                <div className="mt-4 space-y-2.5">
                  <div className="glass-tile flex items-center justify-between rounded-2xl px-3.5 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-300">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">Mkulima SI Workspace</p>
                        <p className="text-[11px] text-slate-400">
                          15 Agents · Voice &amp; Video · 53 Connected Apps
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-emerald-300">ACTIVE</span>
                  </div>

                  <div className="glass-tile flex items-center justify-between rounded-2xl px-3.5 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-300">
                        <ShieldCheck className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">
                          Smart Escrow &amp; Cargo Tracking
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Shopify · WooCommerce · Double-Entry BI Books
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-amber-300">VERIFIED</span>
                  </div>
                </div>
              </div>

              {/* Bottom-left floating Mkulima SI chip */}
              <div className="animate-float-slow glass-card mt-3 flex items-center gap-3 rounded-3xl px-4 py-3 sm:absolute sm:-bottom-12 sm:-left-6 sm:mt-0 sm:max-w-[290px]">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-[#03120B] shadow-lg shadow-emerald-500/30">
                  <Bot className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">
                    @Mkulima · Continuous SI
                  </p>
                  <p className="truncate text-[11px] text-slate-300">
                    Synced Shopify orders &amp; escrow ledger
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom verified architectural pillars strip */}
        <div className="mt-16 grid grid-cols-2 gap-3 sm:mt-20 sm:grid-cols-3 lg:grid-cols-5">
          {architecturalPillars.map((pillar) => (
            <div
              key={pillar.label}
              className="glass-card glass-card-hover rounded-3xl px-4 py-4 text-left"
            >
              <p className="font-display text-lg font-bold text-white sm:text-xl">
                {pillar.value}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-emerald-300">
                {pillar.label}
              </p>
              <p className="mt-1 text-[11px] text-slate-300">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
