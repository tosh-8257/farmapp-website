import { useState } from "react";
import { ArrowUpRight, Menu, ShieldCheck, X } from "lucide-react";

const navLinks = [
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Mkulima AI", href: "#mkulima" },
  { label: "Post-Quantum Security", href: "#security" },
  { label: "How It Works", href: "#how-it-works" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <nav className="glass-card flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
          <a href="#" className="group flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-emerald-400/25 bg-black shadow-lg shadow-emerald-950/50">
              <img
                src="/app_logo.png"
                alt="FARM Logo"
                className="h-8 w-8 object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  FARM
                </span>
                <span className="hidden rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300 sm:inline-flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" />
                  Non-Custodial
                </span>
              </div>
              <span className="text-[11px] font-medium tracking-wide text-emerald-300/70">
                A Loop of Growth
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-emerald-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="https://play.google.com/store/apps/details?id=farmapp.africa"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-400/30 hover:bg-white/[0.07]"
            >
              Google Play
            </a>
            <a
              href="https://farmpay.africa"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 px-4 py-2 text-sm font-semibold text-[#03120B] shadow-lg shadow-emerald-500/25 transition hover:brightness-110"
            >
              Launch Web App
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {open && (
          <div className="glass-card mt-2 rounded-2xl p-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.05] hover:text-emerald-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
              <a
                href="https://play.google.com/store/apps/details?id=farmapp.africa"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm font-medium text-slate-200"
              >
                Google Play
              </a>
              <a
                href="https://farmpay.africa"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 px-3 py-2.5 text-sm font-semibold text-[#03120B]"
              >
                Launch App
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
