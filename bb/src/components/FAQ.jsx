import React, { useState, useRef, useEffect, useId, useCallback } from "react";
import { Search, Plus, Minus, Copy, Mail } from "lucide-react";

// ...existing code...
const FAQ_ITEMS = [
  { id: "what-is", q: "What is BullByte?", a: "BullByte is an investment platform that helps you grow your wealth through rules-based signals, transparent backtests and easy-to-follow strategies.", category: "General" },
  { id: "get-started", q: "How do I get started?", a: "Create an account, choose a plan that fits your risk profile, then activate signals or connect your broker for automation. We provide clear onboarding steps inside the app.", category: "Getting started" },
  { id: "safety", q: "Is my investment safe?", a: "We follow industry-standard security practices (encryption in transit & at rest, role-based access) and partner with reputable custody/broker providers. Investments carry risk — performance is not guaranteed.", category: "Security" },
  { id: "pricing", q: "How are returns estimated?", a: "Returns shown are illustrative estimates based on historical model backtests and current signal weights. They are not guarantees; actual performance will vary.", category: "Plans" },
  { id: "support", q: "How do I contact support?", a: "Use the in-app chat or email support@bullbyte.example for account or billing questions. We aim to respond within one business day.", category: "Support" },
];

export default function FAQ() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [openIds, setOpenIds] = useState(() => new Set());
  const [copiedId, setCopiedId] = useState(null);
  const containerRef = useRef(null);

  // debounce search input (reduces rerenders while typing)
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim().toLowerCase()), 220);
    return () => clearTimeout(t);
  }, [query]);

  // prefers-reduced-motion with safe event listener fallback
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    const setVal = () => setPrefersReducedMotion(mq?.matches ?? false);
    setVal();
    if (!mq) return;
    if (mq.addEventListener) mq.addEventListener("change", setVal);
    else mq.addListener(setVal);
    return () => {
      if (!mq) return;
      if (mq.removeEventListener) mq.removeEventListener("change", setVal);
      else mq.removeListener(setVal);
    };
  }, []);

  const filtered = FAQ_ITEMS.filter((it) => {
    if (!debouncedQuery) return true;
    const q = debouncedQuery;
    return it.q.toLowerCase().includes(q) || it.a.toLowerCase().includes(q) || it.category.toLowerCase().includes(q);
  });

  const toggle = useCallback((id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  async function copyAnswer(id, text) {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard not available");
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1600);
    } catch {
      // silent fallback: create temporary textarea
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        setCopiedId(id);
        setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1600);
      } catch {
        // ignore copy failure
      }
    }
  }

  function expandAll() {
    setOpenIds(new Set(filtered.map((f) => f.id)));
  }
  function collapseAll() {
    setOpenIds(new Set());
  }

  return (
    <section id="faq" className="py-16 w-full" aria-labelledby="faq-title">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <header className="mb-6 text-center">
            <h2 id="faq-title" className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
            <p className="text-gray-400 mt-2">Quick answers and helpful links. Can't find what you need? Contact support.</p>
          </header>

          <div className="flex items-center gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                aria-label="Search frequently asked questions"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions, keywords, or categories..."
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-800/60 border border-white/5 text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
              />
            </div>

            <div className="flex gap-2">
              <button type="button" onClick={expandAll} className="px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black font-medium">Expand all</button>
              <button type="button" onClick={collapseAll} className="px-3 py-2 rounded-lg bg-gray-800/60 hover:bg-gray-800 text-gray-200">Collapse</button>
            </div>
          </div>

          <div ref={containerRef} className="space-y-3">
            {filtered.length === 0 && (
              <div className="text-center py-8 text-gray-400 bg-gray-800/50 rounded-lg">No results. Try different keywords or contact support below.</div>
            )}

            {filtered.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                open={openIds.has(item.id)}
                onToggle={() => toggle(item.id)}
                onCopy={() => copyAnswer(item.id, `${item.q}\n\n${item.a}`)}
                copied={copiedId === item.id}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-sm text-gray-300">Still have questions?</div>
            <div className="flex gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black font-semibold"><Mail className="w-4 h-4" /> Contact support</a>
              <a href="#pricing" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-800 text-gray-200 hover:bg-gray-800">See pricing</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Accordion item component (improved accessibility + smooth open/close) */
function FAQItem({ item, open, onToggle, onCopy, copied, prefersReducedMotion }) {
  const contentRef = useRef(null);
  const rootRef = useRef(null);
  const id = useId();
  const headerId = `faq-header-${item.id}-${id}`;
  const panelId = `faq-panel-${item.id}-${id}`;
  const [maxH, setMaxH] = useState("0px");

  // measure and animate height when open/close
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    if (open) {
      // ensure visible on small screens
      requestAnimationFrame(() => {
        const h = el.scrollHeight;
        setMaxH(`${h}px`);
        if (!prefersReducedMotion) {
          // scroll header into view smoothly if needed
          rootRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    } else {
      if (prefersReducedMotion) setMaxH("0px");
      else {
        // animate to 0
        setMaxH("0px");
      }
    }
    // only when open changes
  }, [open, prefersReducedMotion, item.a]);

  function onKey(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  }

  return (
    <div ref={rootRef} className="bg-gradient-to-br from-gray-800/60 to-gray-800/50 ring-1 ring-white/5 rounded-lg overflow-hidden shadow-sm">
      <div className="flex items-center justify-between p-4">
        <button
          id={headerId}
          aria-controls={panelId}
          aria-expanded={open}
          onClick={onToggle}
          onKeyDown={onKey}
          className="flex-1 text-left flex items-center gap-3 focus:outline-none"
        >
          <div className="px-3 py-2 rounded-md bg-emerald-500/8 text-emerald-300 font-semibold text-sm">{item.category}</div>
          <h3 className="text-sm font-semibold text-white">{item.q}</h3>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={(e) => { e.stopPropagation(); onCopy(); }}
            aria-label="Copy answer"
            className="p-2 rounded-md bg-gray-800/40 hover:bg-gray-800 transition"
            title="Copy answer"
          >
            <Copy className="w-4 h-4 text-gray-200" />
          </button>

          <button onClick={onToggle} aria-hidden className="ml-1 p-2 rounded-md">
            {open ? <Minus className="w-5 h-5 text-emerald-300" /> : <Plus className="w-5 h-5 text-gray-300" />}
          </button>
        </div>
      </div>

      <div
        id={panelId}
        role="region"
        aria-labelledby={headerId}
        ref={contentRef}
        className="px-4 pb-4 text-gray-300 text-sm overflow-hidden"
        style={{
          maxHeight: open ? maxH : "0px",
          transition: prefersReducedMotion ? "none" : "max-height 320ms cubic-bezier(.2,.9,.2,1)",
        }}
        aria-hidden={!open}
      >
        <div className="pt-2">{item.a}</div>

        <div className="mt-3 text-xs text-gray-400 flex items-center gap-2">
          <span>Helpful?</span>
          <button className="text-xs px-2 py-1 rounded bg-gray-800/40 hover:bg-gray-800">Yes</button>
          <button className="text-xs px-2 py-1 rounded bg-gray-800/40 hover:bg-gray-800">No</button>

          <span className="ml-auto text-emerald-300 text-xs">{copied ? "Copied!" : ""}</span>
        </div>
      </div>
    </div>
  );
}
