import React, { useState, useRef, useEffect } from "react";
import { Mail, Lock, Eye, EyeOff, Phone, User, ChevronRight, Loader2 } from "lucide-react";

/**
 * Lightweight auth component:
 * - Sign in: email + password
 * - Sign up: name, investment funds (select), email, phone, password, confirm, accept terms
 * - Client validation + mock API
 * - Minimal, modern UI that fits existing styles
 */

const FUND_OPTIONS = [
  { value: "", label: "Select starting funds" },
  { value: "<5k", label: "< $5,000" },
  { value: "5k-25k", label: "$5,000 — $25,000" },
  { value: "25k-100k", label: "$25,000 — $100,000" },
  { value: ">100k", label: "> $100,000" },
];

function mockApi(action, payload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (action === "signup") {
        if (!payload.email || payload.email.endsWith("@blocked.com")) return reject({ code: 422, message: "Invalid email domain" });
        return resolve({ ok: true, userId: "u_" + Math.random().toString(36).slice(2, 9) });
      }
      if (action === "signin") {
        if (payload.email === "user@demo.test" && payload.password === "Password1!") return resolve({ ok: true, token: "demo-token" });
        if (payload.password && payload.password.length >= 8) return resolve({ ok: true, token: "mock-token" });
        return reject({ code: 401, message: "Invalid credentials" });
      }
      return reject({ message: "Unknown action" });
    }, 800);
  });
}

export default function Authentication({ onSuccess } = {}) {
  const [mode, setMode] = useState("signin"); // signin | signup
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const liveRef = useRef(null);

  const [signInForm, setSignInForm] = useState({ email: "", password: "" });
  const [signUpForm, setSignUpForm] = useState({
    name: "",
    funds: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    acceptTerms: false,
  });

  useEffect(() => {
    if (error) liveRef.current?.focus();
  }, [error]);

  function validateSignIn() {
    if (!/^\S+@\S+\.\S+$/.test(signInForm.email)) return "Enter a valid email.";
    if (!signInForm.password) return "Enter your password.";
    return null;
  }

  function validateSignUp() {
    const f = signUpForm;
    if (!f.name.trim()) return "Please enter your full name.";
    if (!f.funds) return "Select an option for starting funds.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return "Enter a valid email.";
    if (!/^\+?[0-9 \-()]{7,20}$/.test(f.phone)) return "Enter a valid phone number.";
    if (f.password.length < 8) return "Password must be at least 8 characters.";
    if (f.password !== f.confirm) return "Passwords do not match.";
    if (!f.acceptTerms) return "You must accept the Terms and Privacy Policy.";
    return null;
  }

  async function handleSignIn(e) {
    e?.preventDefault();
    setError("");
    const v = validateSignIn();
    if (v) return setError(v);
    setLoading(true);
    try {
      const res = await mockApi("signin", signInForm);
      onSuccess?.(res);
    } catch (err) {
      setError(err?.message || "Sign in failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignUp(e) {
    e?.preventDefault();
    setError("");
    const v = validateSignUp();
    if (v) return setError(v);
    setLoading(true);
    try {
      const payload = {
        name: signUpForm.name,
        funds: signUpForm.funds,
        email: signUpForm.email,
        phone: signUpForm.phone,
        password: signUpForm.password,
      };
      const res = await mockApi("signup", payload);
      onSuccess?.(res);
      // after successful signup switch to signin with email prefilled
      setSignInForm((s) => ({ ...s, email: signUpForm.email }));
      setMode("signin");
    } catch (err) {
      setError(err?.message || "Sign up failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-gradient-to-br from-gray-800/60 to-gray-800/40 ring-1 ring-white/5 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-white">{mode === "signin" ? "Sign in" : "Create an account"}</h3>
            <p className="text-xs text-gray-400 mt-1">
              {mode === "signin" ? "Access your account" : "Fast signup — we respect your privacy"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => { setMode("signin"); setError(""); }}
              className={`px-3 py-1 rounded-md text-sm ${mode === "signin" ? "bg-emerald-500 text-black" : "bg-gray-800/50 text-gray-300"}`}
            >
              Sign in
            </button>
            <button
              onClick={() => { setMode("signup"); setError(""); }}
              className={`px-3 py-1 rounded-md text-sm ${mode === "signup" ? "bg-emerald-500 text-black" : "bg-gray-800/50 text-gray-300"}`}
            >
              Sign up
            </button>
          </div>
        </div>

        {mode === "signin" ? (
          <form onSubmit={handleSignIn} noValidate className="space-y-4">
            <div>
              <label className="text-xs text-gray-300 mb-1 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="email"
                  value={signInForm.email}
                  onChange={(e) => setSignInForm((s) => ({ ...s, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full pl-10 px-3 py-2 rounded-lg bg-gray-900 border border-white/5 text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                  aria-label="Email"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-300 mb-1 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={signInForm.password}
                  onChange={(e) => setSignInForm((s) => ({ ...s, password: e.target.value }))}
                  placeholder="Your password"
                  className="w-full pl-10 pr-12 px-3 py-2 rounded-lg bg-gray-900 border border-white/5 text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                  aria-label="Password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 p-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 text-black font-semibold hover:bg-emerald-600 disabled:opacity-60"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign in"}
              </button>

              <button
                type="button"
                onClick={() => { setMode("signup"); }}
                className="text-sm text-gray-400 hover:underline"
              >
                Create account
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSignUp} noValidate className="space-y-4">
            <div>
              <label className="text-xs text-gray-300 mb-1 block">Full name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  value={signUpForm.name}
                  onChange={(e) => setSignUpForm((s) => ({ ...s, name: e.target.value }))}
                  placeholder="Jane Doe"
                  className="w-full pl-10 px-3 py-2 rounded-lg bg-gray-900 border border-white/5 text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                  aria-label="Full name"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-300 mb-1 block">Starting funds</label>
              <select
                value={signUpForm.funds}
                onChange={(e) => setSignUpForm((s) => ({ ...s, funds: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg bg-gray-900 border border-white/5 text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
                aria-label="Starting funds"
              >
                {FUND_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value} disabled={o.value === ""}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-300 mb-1 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="email"
                    value={signUpForm.email}
                    onChange={(e) => setSignUpForm((s) => ({ ...s, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full pl-10 px-3 py-2 rounded-lg bg-gray-900 border border-white/5 text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                    aria-label="Email"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-300 mb-1 block">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    value={signUpForm.phone}
                    onChange={(e) => setSignUpForm((s) => ({ ...s, phone: e.target.value }))}
                    placeholder="+1 (555) 555-5555"
                    className="w-full pl-10 px-3 py-2 rounded-lg bg-gray-900 border border-white/5 text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                    aria-label="Phone"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-300 mb-1 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={signUpForm.password}
                    onChange={(e) => setSignUpForm((s) => ({ ...s, password: e.target.value }))}
                    placeholder="Create a strong password"
                    className="w-full pl-10 pr-12 px-3 py-2 rounded-lg bg-gray-900 border border-white/5 text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                    aria-label="Password"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-300 mb-1 block">Confirm password</label>
                <input
                  type="password"
                  value={signUpForm.confirm}
                  onChange={(e) => setSignUpForm((s) => ({ ...s, confirm: e.target.value }))}
                  placeholder="Repeat your password"
                  className="w-full px-3 py-2 rounded-lg bg-gray-900 border border-white/5 text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                  aria-label="Confirm password"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-2 text-sm text-gray-300">
                <input
                  type="checkbox"
                  checked={signUpForm.acceptTerms}
                  onChange={(e) => setSignUpForm((s) => ({ ...s, acceptTerms: e.target.checked }))}
                  className="w-4 h-4 rounded bg-gray-700 border border-white/5"
                />
                I agree to the <a href="/terms" className="text-emerald-300 hover:underline">Terms</a> and <a href="/privacy" className="text-emerald-300 hover:underline">Privacy Policy</a>
              </label>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 text-black font-semibold hover:bg-emerald-600 disabled:opacity-60"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create account"}
              </button>

              <button
                type="button"
                onClick={() => setMode("signin")}
                className="text-sm text-gray-400 hover:underline"
              >
                Have an account? Sign in
              </button>
            </div>
          </form>
        )}

        {error && (
          <div className="mt-4 text-sm text-red-400 flex items-start gap-2" role="alert" aria-live="assertive">
            <svg className="w-4 h-4 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
              <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
            </svg>
            <div>{error}</div>
          </div>
        )}

        <div tabIndex={-1} ref={liveRef} className="sr-only" aria-live="polite" aria-atomic="true" />
      </div>

      <div className="mt-3 text-center text-xs text-gray-500">
        Demo credentials: user@demo.test / Password1!
      </div>
    </div>
  );
}