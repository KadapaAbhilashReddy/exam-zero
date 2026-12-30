"use client";

import { useDomain } from "@/context/DomainContext";
import { RefreshCw } from "lucide-react";

export default function TopHeader() {
  const { selectedDomain, resetDomain } = useDomain();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white/95 px-4 py-3 backdrop-blur">
      <span className="text-base font-extrabold tracking-tight text-slate-900">
        Exam<span className="text-blue-600">Zero</span>
      </span>

      {selectedDomain && (
        <button
          onClick={resetDomain}
          className="flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
        >
          <span>{selectedDomain}</span>
          <RefreshCw className="h-3 w-3" />
        </button>
      )}
    </header>
  );
}
