import { FarmLogoMark } from "./BrandMark";
import { useState } from "react";
import { Download, Menu, ShieldCheck, X } from "lucide-react";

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
        <nav className="glass-nav holo-rim flex items-center justify-between rounded-full py-2.5 pl-3 pr-2.5 sm:pl-4 sm:pr-3">
          <span className="holo-edge" aria-hidden="true" />
          <a href="#" className="group flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-emerald-400/25 bg-black shadow-lg shadow-emerald-950/50">
              <FarmLogoMark className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  FARM
                </span>
                <span className="glass-pill hidden rounded-full px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300 sm:inline-flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" />
                  Non-Custodial
                </span>
              </div>
              <span className="text-[11px] font-medium tracking-wide text-emerald-300/70">
                A Loop of Growth
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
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
              className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-[#03120B]"
            >
              <Download className="h-4 w-4" />
              Get the FARM App
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="btn-glass inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-100 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {open && (
          <div className="glass-nav mt-2 rounded-[28px] p-4 lg:hidden">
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
            <div className="mt-4 border-t border-white/10 pt-4">
              <a
                href="https://play.google.com/store/apps/details?id=farmapp.africa"
                target="_blank"
                rel="noreferrer"
                className="btn-primary flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-[#03120B]"
              >
                <Download className="h-4 w-4" />
                Get the FARM App on Google Play
              </a>
              <p className="mt-3 text-center text-[11px] text-slate-300">
                For security, FARM is accessed only through the official mobile app.
              </p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
