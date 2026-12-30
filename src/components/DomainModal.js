"use client";

import { useDomain, DOMAINS } from "@/context/DomainContext";
import { CheckCircle2 } from "lucide-react";

export default function DomainModal() {
  const { selectedDomain, chooseDomain } = useDomain();

  // Wait until localStorage check finishes to avoid screen flicker
  if (selectedDomain) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <h2 className="text-xl font-bold text-slate-900">
          Choose Your Exam Target
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Zero noise. We will filter alerts, cut-offs, and daily quizzes strictly for your goal.
        </p>

        <div className="mt-5 space-y-3">
          {DOMAINS.map((item) => (
            <button
              key={item.id}
              onClick={() => chooseDomain(item.id)}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition hover:border-blue-600 hover:bg-blue-50/50 active:scale-[0.99]"
            >
              <div>
                <div className="font-semibold text-slate-900">{item.label}</div>
                <div className="text-xs text-slate-500">{item.desc}</div>
              </div>
              <CheckCircle2 className="h-5 w-5 text-slate-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
