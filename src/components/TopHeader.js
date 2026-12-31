"use client";

import { useState, useEffect, useRef } from "react";
import { useDomain } from "@/context/DomainContext";
import { useUser } from "@/context/UserContext";
import { RefreshCw, Flame, UserCheck, LogIn } from "lucide-react";

export default function TopHeader() {
  const { selectedDomain, resetDomain } = useDomain();
  const { user, streak, setShowAuthModal, signOut } = useUser();
  const [showTip, setShowTip] = useState(false);
  const tipRef = useRef(null);

  // Close streak tooltip when tapping anywhere outside on mobile
  useEffect(() => {
    const handleOutside = (e) => {
      if (tipRef.current && !tipRef.current.contains(e.target)) {
        setShowTip(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white/95 px-4 py-3 backdrop-blur">
      <span className="text-base font-extrabold tracking-tight text-slate-900">
        Exam<span className="text-blue-600">Zero</span>
      </span>

      <div className="flex items-center gap-2">
        {/* Interactive Streak Badge (Hover + Mobile Tap) */}
        <div
          ref={tipRef}
          onMouseEnter={() => setShowTip(true)}
          onMouseLeave={() => setShowTip(false)}
          className="relative"
        >
          <button
            type="button"
            onClick={() => setShowTip((prev) => !prev)}
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold transition ${
              streak > 0
                ? "border border-orange-200 bg-orange-50 text-orange-600"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            <Flame
              className={`h-3.5 w-3.5 ${
                streak > 0 ? "fill-orange-500 text-orange-500" : "text-slate-400"
              }`}
            />
            <span>{streak}</span>
          </button>

          {showTip && (
            <div className="absolute right-0 top-9 z-50 w-56 rounded-xl border border-slate-200 bg-slate-900 p-3 text-left text-[11px] leading-relaxed text-white shadow-lg">
              <div className="font-bold text-orange-400">
                🔥 {streak}-Day Study Streak
              </div>
              <p className="mt-0.5 text-slate-300">
                Complete your <strong>Daily 5-Min Dose</strong> every day to keep your flame alive!
              </p>
            </div>
          )}
        </div>

        {/* Sign-In / Profile Button */}
        {user ? (
          <button
            onClick={signOut}
            title={`Signed in as ${user.email} (Tap to sign out)`}
            className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700"
          >
            <UserCheck className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            onClick={() => setShowAuthModal(true)}
            className="flex items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <LogIn className="h-3 w-3" />
            <span>Sign In</span>
          </button>
        )}

        {/* Active Exam Domain Switcher */}
        {selectedDomain && (
          <button
            onClick={resetDomain}
            className="flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100"
          >
            <span>{selectedDomain}</span>
            <RefreshCw className="h-3 w-3" />
          </button>
        )}
      </div>
    </header>
  );
}
