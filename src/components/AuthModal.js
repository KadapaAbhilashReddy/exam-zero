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
  const [googleLoading, setGoogleLoading] = useState(false);
  const [err, setErr] = useState("");

  if (!showAuthModal) return null;

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    setErr("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) {
      setErr(error.message);
      setGoogleLoading(false);
    }
  };

  const handleEmailLogin = async (e) => {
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
          onClick={() => {
            setShowAuthModal(false);
            setSent(false);
            setErr("");
          }}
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
          Track your daily quiz streak and saved exam preferences across devices.
        </p>

        {sent ? (
          <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-center">
            <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-600" />
            <p className="mt-2 text-xs font-bold text-emerald-900">
              Magic link sent to {email}!
            </p>
            <p className="mt-1 text-[11px] text-emerald-700">
              Check your inbox (or spam folder) and tap the link to sign in instantly.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {/* Primary 1-Tap Google Sign-In */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={googleLoading || loading}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white py-2.5 text-sm font-bold text-slate-800 shadow-2xs transition hover:bg-slate-50 active:scale-[0.99] disabled:opacity-50"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>{googleLoading ? "Connecting to Google..." : "Continue with Google"}</span>
            </button>

            {/* Clean Divider */}
            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-200" />
              <span className="mx-3 shrink text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Or use email
              </span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            {/* Secondary Email Magic Link */}
            <form onSubmit={handleEmailLogin} className="space-y-2.5">
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              {err && <p className="text-xs text-rose-600">{err}</p>}

              <button
                type="submit"
                disabled={loading || googleLoading}
                className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Sending Link..." : "Send 1-Tap Login Link"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
