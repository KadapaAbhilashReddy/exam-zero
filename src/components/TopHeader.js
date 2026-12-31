"use client";

import { useDomain } from "@/context/DomainContext";
import { useUser } from "@/context/UserContext";
import { RefreshCw, Flame, UserCheck, LogIn } from "lucide-react";

export default function TopHeader() {
  const { selectedDomain, resetDomain } = useDomain();
  const { user, streak, setShowAuthModal, signOut } = useUser();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white/95 px-4 py-3 backdrop-blur">
      <span className="text-base font-extrabold tracking-tight text-slate-900">
        Exam<span className="text-blue-600">Zero</span>
      </span>

      <div className="flex items-center gap-2">
        {/* Snapchat-Style Streak Badge */}
        <div
          title="Daily Quiz Streak"
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold ${
            streak > 0
              ? "bg-orange-50 text-orange-600 border border-orange-200"
              : "bg-slate-100 text-slate-400"
          }`}
        >
          <Flame className={`h-3.5 w-3.5 ${streak > 0 ? "fill-orange-500 text-orange-500" : ""}`} />
          <span>{streak}</span>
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
