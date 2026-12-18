import {
  ArrowUpRight,
  Cpu,
  KeyRound,
  Mail,
  MapPin,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#030605] pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* MANDATORY PROMINENT NON-CUSTODIAL & NOT-A-BANK DISCLOSURE */}
        <div
          id="disclosure"
          className="glass-gold relative overflow-hidden rounded-[28px] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                <ShieldAlert className="h-3.5 w-3.5" />
                Important Service &amp; Non-Custodial Disclosure
              </div>

              <h3 className="mt-3.5 font-display text-xl font-bold text-white sm:text-2xl">
                FARM Is Not a Bank and Does Not Accept Deposits From Anyone
              </h3>

              <div className="mt-4 grid gap-4 text-sm leading-relaxed text-slate-200 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                  <div className="flex items-center gap-2 font-semibold text-amber-300">
                    <ShieldAlert className="h-4 w-4 shrink-0" />
                    Not a Bank · Zero Deposits
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    FARM is a decentralized software platform — <strong className="text-white">not a bank</strong>,
                    financial institution, or deposit-taking entity. FARM does{" "}
                    <strong className="text-white">not accept, hold, pool, or lend deposits</strong>{" "}
                    from anyone.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                  <div className="flex items-center gap-2 font-semibold text-emerald-300">
                    <KeyRound className="h-4 w-4 shrink-0" />
                    100% Non-Custodial Control
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Every user independently holds and controls their own private keys and
                    money directly. <strong className="text-white">No one — including FARM — can access, freeze, reverse, or do anything with your money.</strong>
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                  <div className="flex items-center gap-2 font-semibold text-emerald-300">
                    <Cpu className="h-4 w-4 shrink-0" />
                    Post-Quantum Resistant
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Built on Algorand with{" "}
                    <strong className="text-white">post-quantum resistant</strong>{" "}
                    cryptographic security — utilizing Falcon-1024 lattice signatures and
                    quantum-resistant State Proofs to protect long-term integrity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Standard footer columns */}
        <div className="mt-14 grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-black">
                <img
                  src="/app_logo.png"
                  alt="FARM Logo"
                  className="h-7 w-7 object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">FARM.AFRICA</p>
                <p className="text-xs text-emerald-300/80">A Loop of Growth</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Self-custodial payments, merchant commerce, escrow, tokenization, and Mkulima
              AI — built in Africa on post-quantum resistant Algorand infrastructure.
            </p>
          </div>

          {/* Ecosystem links */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Ecosystem
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#mkulima" className="transition hover:text-emerald-300">
                  Mkulima AI (53 Apps)
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="transition hover:text-emerald-300">
                  Lipa na FARM &amp; Payments
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="transition hover:text-emerald-300">
                  Commerce, Cargo &amp; Escrow
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="transition hover:text-emerald-300">
                  RWA Tokenization &amp; FARM Coin
                </a>
              </li>
              <li>
                <a href="#security" className="transition hover:text-emerald-300">
                  Post-Quantum Security
                </a>
              </li>
            </ul>
          </div>

          {/* Applications */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Launch FARM
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href="https://farmpay.africa"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-emerald-300"
                >
                  Web App (farmpay.africa)
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://play.google.com/store/apps/details?id=farmapp.africa"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-emerald-300"
                >
                  Android on Google Play
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="transition hover:text-emerald-300">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#disclosure" className="transition hover:text-emerald-300">
                  Non-Custodial Notice
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href="mailto:support@farmapp.africa"
                  className="inline-flex items-center gap-2 transition hover:text-emerald-300"
                >
                  <Mail className="h-4 w-4 text-emerald-400" />
                  support@farmapp.africa
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/254726102184"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  +254 726 102 184 (WhatsApp)
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amber-400" />
                Kenya · Serving Africa &amp; Beyond
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} FARM.AFRICA. All rights reserved.</p>
          <div className="inline-flex items-center gap-2 text-emerald-400/80">
            <ShieldCheck className="h-4 w-4" />
            <span>100% Non-Custodial · Not a Bank · Post-Quantum Resistant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
