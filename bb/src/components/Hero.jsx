import { Link } from "react-router";
import React, { useId } from "react";

function Sparkline({ idPrefix = "s" }) {
  const gId = `${idPrefix}-g`;
  const fadeId = `${idPrefix}-fade`;

  return (
    <svg
      viewBox="0 0 120 60"
      className="w-full h-28"
      preserveAspectRatio="none"
      aria-hidden="true"
      role="img"
    >
      <defs>
        <linearGradient id={gId} x1="0" x2="1">
          <stop offset="0" stopColor="#34D399" stopOpacity="0.95" />
          <stop offset="1" stopColor="#10B981" stopOpacity="0.65" />
        </linearGradient>

        <linearGradient id={fadeId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#10B981" stopOpacity="0.14" />
          <stop offset="1" stopColor="#10B981" stopOpacity="0" />
        </linearGradient>
      </defs>

      <polyline
        fill="none"
        stroke={`url(#${gId})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points="0,40 12,36 24,30 36,26 48,20 60,26 72,18 84,22 96,14 108,20 120,10"
      />

      <path
        d="M0 40 L12 36 L24 30 L36 26 L48 20 L60 26 L72 18 L84 22 L96 14 L108 20 L120 10 L120 60 L0 60 Z"
        fill={`url(#${fadeId})`}
        opacity="0.95"
      />
    </svg>
  );
}

export default function Hero() {
  const id = useId();

  return (
    <section className="relative overflow-hidden pt-20 pb-24" aria-label="Hero">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/95 to-transparent" />
        <div className="absolute -left-40 -top-16 w-[520px] h-[520px] rounded-full bg-emerald-400/6 blur-3xl animate-pulse-slow" />
        <div className="absolute right-8 top-12 w-[360px] h-[360px] rounded-full bg-emerald-500/4 blur-2xl" />
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: headline + CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
              Invest confidently with{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-300 to-emerald-400">
                BullByte
              </span>
            </h1>

            <p className="max-w-2xl mx-auto lg:mx-0 text-gray-300 text-base sm:text-lg mb-6">
              Actionable signals, clear strategies, and real-time market
              insights — designed for traders who want results without the
              noise.
            </p>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 justify-center lg:justify-start mb-6">
              {/* <a
                href="#get-started"
                className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                aria-label="Get started with BullByte"
              >  Get Started
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a> */}

              <Link
                to="/auth"
                className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                aria-label="Get started with BullByte"
              >
                Get started
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14M13 5l7 7-7 7"
                  />
                </svg>
              </Link>
              <a
                href="#demo"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-gray-700 text-gray-200 hover:bg-gray-800 transition-colors duration-200"
                aria-label="Watch demo"
              >
                Watch demo
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-gray-300"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </a>
            </div>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <div className="inline-flex items-center gap-2 bg-gray-800/60 text-gray-100 px-3 py-1 rounded-full text-sm">
                <strong className="font-medium">24/7</strong>
                Market signals
              </div>
              <div className="inline-flex items-center gap-2 bg-gray-800/60 text-gray-100 px-3 py-1 rounded-full text-sm">
                <strong className="font-medium">+12.8%</strong>
                Avg weekly returns
              </div>
              <div className="inline-flex items-center gap-2 bg-gray-800/60 text-gray-100 px-3 py-1 rounded-full text-sm">
                <strong className="font-medium">Privacy-first</strong>
                No data selling
              </div>
            </div>
          </div>

          {/* Right: visual / card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/60 ring-1 ring-white/5 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm text-gray-300">Portfolio</div>
                  <div className="mt-1 text-2xl font-extrabold text-white">
                    +12.8%
                  </div>
                  <div className="text-xs text-gray-400 mt-1">This week</div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-gray-400">Balance</div>
                  <div className="text-lg font-semibold text-white">
                    $24,682
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <Sparkline idPrefix={id} />
              </div>

              <div className="mt-5 flex gap-3">
                <button
                  className="flex-1 inline-flex justify-center items-center gap-2 px-4 py-2 rounded-md bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition"
                  type="button"
                >
                  Trade
                </button>
                <button
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gray-700 text-gray-200 hover:bg-gray-800 transition"
                  type="button"
                >
                  Signal
                </button>
              </div>

              <div className="mt-4 text-xs text-gray-400 flex justify-between">
                <span>Updated 2m ago</span>
                <span>Live feed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
// ...existing code...
