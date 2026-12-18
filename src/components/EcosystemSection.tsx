import { useState } from "react";
import {
  Bot,
  Briefcase,
  Coins,
  Cpu,
  Globe,
  Layers,
  Lock,
  MessageSquare,
  Mic,
  QrCode,
  Receipt,
  Repeat,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Users,
  Workflow,
  CheckCircle2,
} from "lucide-react";

type TabId = "mkulima" | "payments" | "commerce" | "tokenization" | "community";

interface EcosystemTab {
  id: TabId;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: typeof Bot;
  highlights: string[];
  badge: string;
  metrics: Array<{ label: string; value: string }>;
}

const tabs: EcosystemTab[] = [
  {
    id: "mkulima",
    label: "Mkulima AI",
    eyebrow: "AI Workspace & 53 Built-In Integrations",
    title: "Your Autonomous AI Teammate Built Right Inside FARM",
    description:
      "Mkulima brings 15 built-in and custom AI agents, @mentions, continuous chat, voice & video calls, an App Builder, scheduled automations, persistent virtual computers, and 53 built-in Connect Apps — plus Custom REST API and MCP Server connectors.",
    icon: Bot,
    badge: "53 Built-In Apps + MCP",
    highlights: [
      "15 built-in & custom agents with @mentions and continuous memory chat",
      "Call Mkulima with real-time voice & video plus document and media intelligence",
      "53 built-in Connect Apps across Communication, Productivity, Dev, Social, Commerce & CRM",
      "App Builder, automated workflows, and persistent virtual computers",
    ],
    metrics: [
      { label: "Built-In Apps", value: "53 + Open MCP" },
      { label: "AI Agents", value: "15 + Custom" },
      { label: "Interaction", value: "Chat · Voice · Video" },
    ],
  },
  {
    id: "payments",
    label: "Lipa na FARM",
    eyebrow: "Instant Non-Custodial Payments",
    title: "QR Merchant Checkout & Borderless Rails — Without Giving Up Custody",
    description:
      "Accept and send value seamlessly with Lipa na FARM QR checkout, peer-to-peer transfers, and multi-currency rails connected to mobile money, bank rails, and crypto — all anchored to self-custodial Algorand wallets.",
    icon: QrCode,
    badge: "100% Self-Custodial",
    highlights: [
      "Lipa na FARM instant QR and merchant payment links via farmpay.africa",
      "Peer-to-peer transfers and multi-currency settlement with sub-second finality",
      "On-chain withdrawals and transparent real-time wallet activity",
      "Biometric long-lived sessions while private keys stay strictly under user control",
    ],
    metrics: [
      { label: "Custody Model", value: "100% User-Held" },
      { label: "Settlement Layer", value: "Algorand" },
      { label: "Checkout", value: "QR · Web · Mobile" },
    ],
  },
  {
    id: "commerce",
    label: "Commerce, Cargo & Escrow",
    eyebrow: "End-to-End Business Operating System",
    title: "From Storefront Sync to Smart Escrow, Cargo Tracking & BI Books",
    description:
      "Run real commerce with confidence. Sync Shopify and WooCommerce stores, protect buyers and sellers with smart escrow, track live cargo deliveries, and keep audit-ready double-entry accounting automatically.",
    icon: ShoppingBag,
    badge: "Merchant + Logistics + BI",
    highlights: [
      "Native Shopify & WooCommerce store sync with a dedicated Merchant Portal",
      "Smart escrow flows that lock transaction terms transparently before release",
      "Live Cargo logistics tracking with location-aware delivery workflows",
      "Built-in double-entry BI accounting: P&L, Balance Sheet, Cash Flow & VAT",
    ],
    metrics: [
      { label: "Store Sync", value: "Shopify & Woo" },
      { label: "Accounting", value: "Double-Entry BI" },
      { label: "Protection", value: "Smart Escrow" },
    ],
  },
  {
    id: "tokenization",
    label: "RWA Tokenization",
    eyebrow: "Real-World Assets & FARM Coin",
    title: "Tokenize Real-World Projects & Agribusinesses On-Chain",
    description:
      "FARM brings transparent asset tokenization to Africa — enabling project and agribusiness tokenization, automatic on-chain tokenization upon approval, and native FAM and FARM Coin utility on Algorand.",
    icon: Coins,
    badge: "Auto-Tokenization Live",
    highlights: [
      "Real-world asset (RWA) & agribusiness project tokenization marketplace",
      "Auto-tokenization on approval for clean, verifiable on-chain issuance",
      "Native FAM and FARM Coin ecosystem architecture on Algorand",
      "Clear portfolio visibility with verifiable on-chain asset records",
    ],
    metrics: [
      { label: "Asset Standard", value: "Algorand ASA" },
      { label: "Issuance", value: "Auto on Approval" },
      { label: "Ecosystem", value: "FAM & FARM Coin" },
    ],
  },
  {
    id: "community",
    label: "Community & Campaigns",
    eyebrow: "Social Commerce & Growth Loops",
    title: "Connect, Collaborate & Launch Business Campaigns in One Hub",
    description:
      "Turn commerce into a loop of growth. Engage in Community Group Chat, launch verified promotions inside the Business Campaign Marketplace, and reward organic growth with transparent referrals.",
    icon: Users,
    badge: "Community Hub Live",
    highlights: [
      "Built-in Community Group Chat connecting builders, merchants, and users",
      "Business Campaign Marketplace for discovering and running brand campaigns",
      "Transparent referral rewards aligned with ecosystem participation",
      "Seamless handoff between community discovery, checkout, and escrow",
    ],
    metrics: [
      { label: "Messaging", value: "Group Chat Hub" },
      { label: "Growth", value: "Campaign Market" },
      { label: "Rewards", value: "Built-In Referrals" },
    ],
  },
];

const marqueeRow1 = [
  "Gmail",
  "Google Drive",
  "Google Calendar",
  "Slack",
  "GitHub",
  "Shopify",
  "WooCommerce",
  "Notion",
  "X (Twitter)",
  "WhatsApp",
  "Telegram",
  "Discord",
  "Stripe",
  "Paystack",
  "Linear",
];

const marqueeRow2 = [
  "HubSpot",
  "Figma",
  "Airtable",
  "Jira",
  "Outlook",
  "OneDrive",
  "Microsoft Teams",
  "Zoom",
  "LinkedIn",
  "Instagram",
  "TikTok",
  "Render",
  "Cloudflare",
  "Firebase",
  "Custom REST API",
  "MCP Server",
];

const bentoHighlights = [
  {
    icon: Mic,
    title: "Call Mkulima Voice & Video",
    desc: "Speak naturally with Mkulima in real time, analyze documents, and trigger connected tools hands-free.",
    accent: "emerald",
  },
  {
    icon: Lock,
    title: "Smart Escrow Protection",
    desc: "Structure high-trust commerce and service milestones with clear on-chain settlement rules.",
    accent: "amber",
  },
  {
    icon: Truck,
    title: "Live Cargo & Fulfillment",
    desc: "Coordinate shipments with map-powered location capture and delivery visibility end to end.",
    accent: "emerald",
  },
  {
    icon: Receipt,
    title: "Double-Entry BI Books",
    desc: "Automatic P&L, Balance Sheet, Cash Flow, and VAT reporting designed for modern African merchants.",
    accent: "amber",
  },
  {
    icon: Workflow,
    title: "Automations & Virtual Computers",
    desc: "Schedule recurring workflows, build custom mini-apps, and run persistent cloud workspaces.",
    accent: "emerald",
  },
  {
    icon: Globe,
    title: "Web & Android Everywhere",
    desc: "Start instantly at farmpay.africa on any browser or install the native Android app from Google Play.",
    accent: "amber",
  },
];

export function EcosystemSection() {
  const [activeId, setActiveId] = useState<TabId>("mkulima");
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];
  const ActiveIcon = active.icon;

  return (
    <section id="ecosystem" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
            <Layers className="h-3.5 w-3.5" />
            The FARM Ecosystem
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            16 Core Modules.{" "}
            <span className="bg-gradient-to-r from-emerald-300 to-amber-300 bg-clip-text text-transparent">
              One Self-Custodial Super-App.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Every layer of modern African digital finance, commerce, logistics, and AI
            automation — unified in one curved-glass interface without ever taking custody of
            your funds.
          </p>
        </div>

        {/* Interactive tab selector */}
        <div
          id="mkulima"
          className="mt-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="FARM Ecosystem modules"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(tab.id)}
                className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-400 text-[#03120B] shadow-lg shadow-emerald-500/25"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-emerald-400/30 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active interactive showcase card */}
        <div className="glass-card mt-6 overflow-hidden rounded-[32px] p-6 sm:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 font-mono text-[11px] text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                {active.eyebrow}
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">
                {active.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {active.description}
              </p>

              <ul className="mt-6 space-y-3">
                {active.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right visual telemetry / module panel */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#0A1E17] via-[#06120E] to-[#040807] p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                    <ActiveIcon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-200">
                    {active.badge}
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  {active.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3"
                    >
                      <span className="text-xs font-medium text-slate-400">{m.label}</span>
                      <span className="font-mono text-sm font-semibold text-white">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-emerald-400/15 bg-emerald-500/[0.06] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                    <ShieldCheck className="h-4 w-4" />
                    Verified Architectural Guarantee
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Every module integrates with FARM&apos;s non-custodial architecture —
                    software automation without ever surrendering control of your keys.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Animated 53-app integration marquee strip */}
          <div className="mt-10 border-t border-white/10 pt-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <Cpu className="h-4 w-4" />
                Mkulima Connect Apps — 53 Built-In Integrations + Custom REST &amp; MCP
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                OAuth 2.0 &amp; API Key Ready
              </span>
            </div>

            <div className="relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="animate-marquee-left flex w-max gap-2.5">
                {[...marqueeRow1, ...marqueeRow1].map((app, i) => (
                  <span
                    key={`r1-${app}-${i}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {app}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mt-2.5 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="animate-marquee-right flex w-max gap-2.5">
                {[...marqueeRow2, ...marqueeRow2].map((app, i) => (
                  <span
                    key={`r2-${app}-${i}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bento capability grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bentoHighlights.map((item) => {
            const Icon = item.icon;
            const isAmber = item.accent === "amber";
            return (
              <div
                key={item.title}
                className="glass-card glass-card-hover rounded-3xl p-6"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                    isAmber
                      ? "border-amber-400/25 bg-amber-500/10 text-amber-300"
                      : "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Subtle icon strip for ecosystem completeness */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5">
            <Briefcase className="h-3.5 w-3.5 text-emerald-400" />
            Merchant Portal
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5">
            <Repeat className="h-3.5 w-3.5 text-amber-400" />
            FAM &amp; FARM Coin
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5">
            <MessageSquare className="h-3.5 w-3.5 text-emerald-400" />
            Community Group Chat
          </span>
        </div>
      </div>
    </section>
  );
}
