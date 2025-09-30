// ...existing code...
import React, { useState, useRef } from "react";
import { Mail, CheckCircle, X, Loader2 } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", _gotcha: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error | invalid
  const [error, setError] = useState("");
  const liveRef = useRef(null);

  const validate = () => {
    if (form._gotcha) return { ok: false, msg: "Spam detected" };
    if (!form.name.trim()) return { ok: false, msg: "Please enter your name." };
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return { ok: false, msg: "Please enter a valid email." };
    if (!form.message.trim() || form.message.trim().length < 10) return { ok: false, msg: "Message must be at least 10 characters." };
    if (form.message.length > 2000) return { ok: false, msg: "Message is too long." };
    return { ok: true };
  };

  async function submit(e) {
    e.preventDefault();
    setError("");
    setStatus("idle");
    const v = validate();
    if (!v.ok) {
      setError(v.msg);
      setStatus("invalid");
      liveRef.current?.focus();
      return;
    }

    setStatus("sending");
    try {
      // Replace with real API endpoint when ready.
      // const res = await fetch("/api/contact", { method: "POST", body: JSON.stringify({ name: form.name, email: form.email, message: form.message }), headers: { "Content-Type": "application/json" } });
      // if (!res.ok) throw new Error("Network error");

      // Mock network latency
      await new Promise((r) => setTimeout(r, 900));

      setStatus("success");
      setForm({ name: "", email: "", message: "", _gotcha: "" });
      setTimeout(() => setStatus("idle"), 2200);
    } catch (err) {
      setStatus("error");
      setError("Something went wrong. Please try again later.");
    } finally {
      // Announce result for screen readers
      liveRef.current?.focus();
    }
  }

  return (
    <section id="contact" className="py-16 w-full">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-white mb-4 text-center">Contact Us</h2>
        <p className="text-gray-300 mb-8 text-center max-w-2xl mx-auto">
          Need help or have feedback? Send us a message and our team will respond within one business day.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="rounded-2xl p-6 bg-gradient-to-br from-gray-800/60 to-gray-800/40 ring-1 ring-white/5">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-emerald-300" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Support</h3>
                <p className="text-sm text-gray-400">support@bullbyte.com • Mon–Fri</p>
              </div>
            </div>

            <div className="text-gray-300 leading-relaxed">
              <p className="mb-3">Have questions about accounts, billing, or integrations? Reach out and we'll help you get set up.</p>
              <p className="mb-2">Phone: <a href="tel:+15551234567" className="text-emerald-400 hover:underline">+1-555-123-4567</a></p>
              <p className="text-xs text-gray-400">For press enquiries, use the contact form and select "Press" in the message.</p>
            </div>
          </div>

          <form
            onSubmit={submit}
            className="rounded-2xl p-6 bg-gradient-to-br from-gray-800/60 to-gray-800/40 ring-1 ring-white/5"
            aria-describedby="contact-status"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-gray-300 mb-2">Name</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-gray-900 border border-white/5 text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-gray-300 mb-2">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-gray-900 border border-white/5 text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>

            {/* honeypot for bots */}
            <label htmlFor="_gotcha" className="sr-only">Keep this empty</label>
            <input id="_gotcha" name="_gotcha" value={form._gotcha} onChange={(e) => setForm((s) => ({ ...s, _gotcha: e.target.value }))} type="text" autoComplete="off" tabIndex={-1} className="sr-only" />

            <div className="mb-3">
              <label htmlFor="message" className="block text-xs font-semibold text-gray-300 mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={form.message}
                onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg bg-gray-900 border border-white/5 text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                maxLength={2000}
                required
              />
              <div className="text-xs text-gray-400 mt-1 text-right">{form.message.length}/2000</div>
            </div>

            <div className="flex items-center gap-3 mt-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black font-semibold disabled:opacity-60"
                aria-live="polite"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                  </>
                ) : status === "success" ? (
                  <>
                    <CheckCircle className="w-4 h-4" /> Sent
                  </>
                ) : (
                  "Send Message"
                )}
              </button>

              <button
                type="button"
                onClick={() => { setForm({ name: "", email: "", message: "", _gotcha: "" }); setStatus("idle"); setError(""); }}
                className="px-4 py-2 rounded-lg bg-gray-800/60 hover:bg-gray-800 text-gray-200"
              >
                Reset
              </button>

              <div className="ml-auto text-sm text-gray-400">
                <span className="hidden sm:inline">Response time:</span> <strong className="text-gray-200">1 business day</strong>
              </div>
            </div>

            <div id="contact-status" className="mt-4">
              <p ref={liveRef} tabIndex={-1} className="sr-only" aria-live="polite">
                {status === "success" ? "Message sent" : status === "error" ? "Sending failed" : status === "invalid" ? "Validation error" : ""}
              </p>

              {error && <div className="mt-2 text-sm text-red-400">{error}</div>}
              {status === "success" && <div className="mt-2 inline-flex items-center gap-2 text-sm text-emerald-400"><CheckCircle className="w-4 h-4" /> Thanks — we'll be in touch.</div>}
              {status === "error" && <div className="mt-2 text-sm text-red-400">Unable to send. Please try again later.</div>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}