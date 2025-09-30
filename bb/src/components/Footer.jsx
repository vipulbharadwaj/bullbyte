// ...existing code...
import React, { useState } from "react";
import { Mail, Twitter, Github, Linkedin, ArrowRight } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | ok

  function submit(e) {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return setStatus("invalid");
    }
    setStatus("sending");
    // mock async subscribe
    setTimeout(() => {
      setStatus("ok");
      setEmail("");
      setTimeout(() => setStatus("idle"), 2200);
    }, 900);
  }

  return (
    <footer className="bg-gradient-to-t from-gray-900/80 via-gray-900 to-gray-800 py-12 w-full border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
          <div className="md:col-span-1">
            <a href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center ring-1 ring-emerald-500/10">
                <svg className="w-5 h-5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3 12l4-4 4 4 6-6 4 4" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">BullByte</span>
            </a>

            <p className="mt-4 text-gray-400 text-sm">
              Research-grade signals, transparent backtests and automation — built for confident investors.
            </p>

            <div className="mt-4 flex items-center gap-3">
              <a aria-label="Twitter" href="https://twitter.com" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-gray-800/50 hover:bg-gray-800 transition">
                <Twitter className="w-4 h-4 text-gray-200" />
              </a>
              <a aria-label="GitHub" href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-gray-800/50 hover:bg-gray-800 transition">
                <Github className="w-4 h-4 text-gray-200" />
              </a>
              <a aria-label="LinkedIn" href="https://linkedin.com" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-gray-800/50 hover:bg-gray-800 transition">
                <Linkedin className="w-4 h-4 text-gray-200" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm text-gray-300 font-semibold mb-3">Product</h4>
            <nav className="flex flex-col gap-2 text-sm">
              <a href="#features" className="text-gray-400 hover:text-emerald-400 transition">Features</a>
              <a href="#pricing" className="text-gray-400 hover:text-emerald-400 transition">Pricing</a>
              <a href="#strategies" className="text-gray-400 hover:text-emerald-400 transition">Strategies</a>
              <a href="#api" className="text-gray-400 hover:text-emerald-400 transition">API</a>
            </nav>
          </div>

          <div>
            <h4 className="text-sm text-gray-300 font-semibold mb-3">Company</h4>
            <nav className="flex flex-col gap-2 text-sm">
              <a href="/about" className="text-gray-400 hover:text-emerald-400 transition">About</a>
              <a href="/careers" className="text-gray-400 hover:text-emerald-400 transition">Careers</a>
              <a href="/blog" className="text-gray-400 hover:text-emerald-400 transition">Blog</a>
              <a href="/press" className="text-gray-400 hover:text-emerald-400 transition">Press</a>
            </nav>
          </div>

          <div>
            <h4 className="text-sm text-gray-300 font-semibold mb-3">Stay in the loop</h4>
            <form onSubmit={submit} className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <div className="w-full relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
                  placeholder="Your email"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-800/60 border border-white/5 text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                  aria-label="Subscribe to newsletter"
                />
              </div>

              <button
                type="submit"
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-lg ${status === "ok" ? "bg-emerald-400 text-black" : "bg-emerald-500 hover:bg-emerald-600 text-black"} font-semibold transition`}
                aria-live="polite"
              >
                {status === "sending" ? "Subscribing..." : status === "ok" ? "Subscribed" : <>Subscribe <ArrowRight className="w-4 h-4" /></>}
              </button>
            </form>

            <p className="mt-2 text-xs text-gray-400">
              No spam. We’ll only send product updates and occasional insights.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} BullByte. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <a href="/terms" className="text-sm text-gray-400 hover:text-emerald-400 transition">Terms</a>
            <a href="/privacy" className="text-sm text-gray-400 hover:text-emerald-400 transition">Privacy</a>
            <a href="/disclaimer" className="text-sm text-gray-400 hover:text-emerald-400 transition">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
// ...existing code...