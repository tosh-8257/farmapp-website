import {
  ArrowUpRight,
  KeyRound,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Open Web App or Install Android",
    desc: "Launch FARM directly in your browser at farmpay.africa or download the official Android app from Google Play.",
  },
  {
    num: "02",
    title: "Create Your Non-Custodial Wallet",
    desc: "Generate your own self-custodial wallet on Algorand. You hold your keys directly — FARM never holds or pools your money.",
  },
  {
    num: "03",
    title: "Activate Commerce & Mkulima AI",
    desc: "Turn on Lipa na FARM QR payments, sync Shopify or WooCommerce, configure smart escrow, and connect Mkulima to up to 53 built-in apps.",
  },
  {
    num: "04",
    title: "Transact, Tokenize & Grow",
    desc: "Move value globally, track cargo, automate accounting, explore tokenized real-world assets, and join the Community Hub.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
            <Rocket className="h-3.5 w-3.5" />
            Get Started in Minutes
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Simple Onboarding.{" "}
            <span className="bg-gradient-to-r from-emerald-300 to-amber-300 bg-clip-text text-transparent">
              Total Sovereignty.
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.num}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <span className="font-mono text-2xl font-bold text-emerald-400/90">
                  {step.num}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {step.desc}
                </p>
              </div>
              <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-emerald-400 to-amber-300/60" />
            </div>
          ))}
        </div>

        {/* Flagship CTA card */}
        <div className="glass-card relative mt-14 overflow-hidden rounded-[36px] p-8 sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-amber-500/15 blur-[100px]"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] text-emerald-200">
                <Sparkles className="h-3.5 w-3.5" />
                A Loop of Growth · Live Now
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Take Full Control of Your Money &amp; Business Today.
              </h2>
              <p className="mt-4 max-w-2xl text-base text-slate-300">
                Launch the FARM web app directly at{" "}
                <span className="font-mono text-emerald-300">farmpay.africa</span> or
                install the Android app on Google Play. 100% non-custodial, post-quantum
                ready, and powered by Mkulima AI.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://farmpay.africa"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300 px-6 py-3.5 text-sm font-bold text-[#03120B] shadow-xl shadow-emerald-500/25 transition hover:scale-[1.02] sm:text-base"
                >
                  Open farmpay.africa
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="https://play.google.com/store/apps/details?id=farmapp.africa"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-emerald-400/40 hover:bg-white/[0.09] sm:text-base"
                >
                  <Smartphone className="h-4 w-4 text-emerald-300" />
                  Google Play Store
                </a>

                <a
                  href="https://wa.me/254726102184"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-black/30 px-5 py-3.5 text-sm font-medium text-slate-200 transition hover:border-emerald-400/30 hover:text-emerald-200"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  WhatsApp Support
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-white/10 bg-black/45 p-5 space-y-3.5">
                <div className="flex items-center gap-3">
                  <KeyRound className="h-5 w-5 text-emerald-400 shrink-0" />
                  <p className="text-xs font-medium text-slate-200">
                    Your keys stay on your device — never held by FARM
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-amber-400 shrink-0" />
                  <p className="text-xs font-medium text-slate-200">
                    Falcon-1024 post-quantum security on Algorand
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-emerald-400 shrink-0" />
                  <p className="text-xs font-medium text-slate-200">
                    Mkulima AI with 53 built-in app connections included
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
