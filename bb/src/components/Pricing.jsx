// ...existing code...
import React, { useState } from "react";
import { Star, Check, ChevronRight, TrendingUp, Sparkle } from "lucide-react";

const plans = [
  {
    id: "starter",
    name: "Starter",
    monthly: 19,
    desc: "Low-risk signals with steady returns",
    badge: null,
    features: ["Live signals", "Basic indicators", "Email support"],
    returnsPct: 10,
    icon: Star,
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 27,
    desc: "Balanced strategy — higher upside with active signals",
    badge: "Most popular",
    features: ["Backtests", "Priority alerts", "Strategy templates"],
    returnsPct: 14,
    icon: Sparkle,
  },
  {
    id: "elite",
    name: "Elite",
    monthly: 34,
    desc: "Aggressive strategies & automation for max growth",
    badge: null,
    features: ["Auto-trade API", "Dedicated support", "Custom signals"],
    returnsPct: 20,
    icon: TrendingUp,
  },
];

function MiniTrend({ value = 10 }) {
  // subtle bar representing expected return visually
  const pct = Math.min(100, Math.max(6, value * 4)); // scale for visual
  return (
    <div className="w-full h-2 bg-gray-900/40 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all"
        style={{ width: `${pct}%` }}
        aria-hidden
      />
    </div>
  );
}

export default function Pricing() {
  const [billing, setBilling] = useState("monthly"); // "monthly" | "annual"

  const priceFor = (plan) => {
    if (billing === "monthly") return `$${plan.monthly}`;
    const annual = plan.monthly * 10; // 2 months free
    return `$${annual}`;
  };

  return (
    <section id="pricing" className="py-16 w-full" aria-labelledby="pricing-title">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div>
            <h2 id="pricing-title" className="text-3xl font-extrabold text-white">
              Pricing Plans
            </h2>
            <p className="text-gray-400 mt-2 max-w-xl">
              Clear plans with expected returns — choose the risk profile that fits you.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-300">Billing</div>
            <div className="inline-flex items-center rounded-full bg-gray-800/50 p-1">
              <button
                onClick={() => setBilling("monthly")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  billing === "monthly" ? "bg-gray-900/80 text-white shadow" : "text-gray-300"
                }`}
                aria-pressed={billing === "monthly"}
              >
                Monthly
              </button>
              <button
                onClick={() => setBilling("annual")}
                className={`ml-1 px-4 py-2 rounded-full text-sm font-medium transition ${
                  billing === "annual" ? "bg-emerald-500 text-white shadow" : "text-gray-300"
                }`}
                aria-pressed={billing === "annual"}
              >
                Annual (2 months free)
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isPopular = plan.badge;
            return (
              <article
                key={plan.id}
                className={`relative overflow-hidden rounded-2xl p-8 transform transition-all duration-300
                  ${isPopular ? "scale-[1.02] shadow-[0_30px_60px_rgba(16,185,129,0.06)] ring-1 ring-emerald-500/10" : "shadow-2xl"}
                  bg-gradient-to-br from-gray-800/70 to-gray-800/50 hover:-translate-y-2`}
                aria-labelledby={`plan-${plan.id}-title`}
              >
                {plan.badge && (
                  <div className="absolute top-2 right-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-400 text-black shadow">
                      <Sparkle className="w-3 h-3" /> {plan.badge}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/8 flex items-center justify-center ring-1 ring-emerald-500/8">
                      <Icon className="w-5 h-5 text-emerald-300" />
                    </div>
                    <div>
                      <h3 id={`plan-${plan.id}-title`} className="text-lg font-semibold text-white">
                        {plan.name}
                      </h3>
                      <p className="text-xs text-gray-400">{plan.desc}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-baseline gap-2">
                      <div className="text-3xl font-extrabold text-white leading-tight">{priceFor(plan)}</div>
                      <div className="text-sm text-gray-400">{billing === "monthly" ? "/month" : "/year"}</div>
                    </div>
                    <div className="mt-1 text-sm text-emerald-300 font-medium">
                      Est. {plan.returnsPct}% return
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <MiniTrend value={plan.returnsPct} />
                </div>

                <ul className="mb-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-gray-300">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-300">
                        <Check className="w-4 h-4" />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-3">
                  <a
                    href="#get-started"
                    className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg ${
                      isPopular ? "bg-emerald-500 text-black font-semibold" : "bg-emerald-500/90 text-black font-semibold"
                    } hover:bg-emerald-600 transition`}
                  >
                    Choose
                    <ChevronRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#learn-more"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-gray-800 text-gray-300 hover:bg-gray-800 transition text-sm"
                  >
                    Demo
                  </a>
                </div>

                <div className="mt-4 text-xs text-gray-500 flex justify-between">
                  <span>Secure payments</span>
                  <span>Cancel anytime</span>
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-gray-400 text-center mt-6">
          Returns are estimated and illustrative. Investments may lose value. Past performance does not guarantee future results.
        </p>
      </div>
    </section>
  );
}
