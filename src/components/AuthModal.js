"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import { supabase } from "@/lib/supabase";
import { X, Mail, CheckCircle2, Flame } from "lucide-react";

export default function AuthModal() {
  const { showAuthModal, setShowAuthModal, streak } = useUser();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  if (!showAuthModal) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr("");
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin },
    });
    setLoading(false);
    if (error) setErr(error.message);
    else setSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <button
          onClick={() => { setShowAuthModal(false); setSent(false); }}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-1.5 text-xs font-bold text-orange-600">
          <Flame className="h-4 w-4 fill-orange-500" />
          <span>Save Your {streak}-Day Streak</span>
        </div>

        <h2 className="mt-1 text-lg font-extrabold text-slate-900">
          Sync Your Exam Profile
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          No password needed. We will send a 1-tap login link to your email.
        </p>

        {sent ? (
          <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-center">
            <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-600" />
            <p className="mt-2 text-xs font-bold text-emerald-900">
              Magic link sent to {email}!
            </p>
            <p className="mt-1 text-[11px] text-emerald-700">
              Open your inbox and tap the link to sign in automatically.
            </p>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="mt-4 space-y-3">
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            {err && <p className="text-xs text-rose-600">{err}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Sending Link..." : "Send 1-Tap Login Link"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
