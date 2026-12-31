"use client";

import { useDomain } from "@/context/DomainContext";
import { VAULT_DATA } from "@/lib/vaultData";
import { supabase } from "@/lib/supabase";
import { BookOpen, FileCheck2, ExternalLink, Sparkles } from "lucide-react";

export default function StudyVaultPage() {
  const { selectedDomain } = useDomain();
  const domain = selectedDomain || "UPSC";
  const vault = VAULT_DATA[domain] || VAULT_DATA.UPSC;

  const trackSponsorClick = () => {
    supabase
      .from("sponsor_clicks")
      .insert({ domain, sponsor_name: vault.sponsor.title })
      .then(() => {});
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Study Vault</h1>
        <p className="text-xs text-slate-500">
          Official syllabi & PYQs for <strong className="text-slate-700">{domain}</strong>
        </p>
      </div>

      <section className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
          <BookOpen className="h-4 w-4 text-blue-600" />
          <span>Official Syllabi</span>
        </div>

        {vault.syllabus.map((item, i) => (
          <a
            key={i}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs transition hover:border-blue-500"
          >
            <div>
              <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                {item.tag}
              </span>
              <h2 className="mt-1 text-xs font-bold text-slate-900">{item.title}</h2>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
          </a>
        ))}
      </section>

      <section className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
          <FileCheck2 className="h-4 w-4 text-emerald-600" />
          <span>Previous Year Papers (PYQs)</span>
        </div>

        {vault.pyqs.map((item, i) => (
          <a
            key={i}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs transition hover:border-emerald-500"
          >
            <div>
              <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                {item.year}
              </span>
              <h2 className="mt-1 text-xs font-bold text-slate-900">{item.title}</h2>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
          </a>
        ))}
      </section>

      <section className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4">
        <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{vault.sponsor.badge}</span>
        </div>
        <h3 className="mt-1 text-sm font-bold text-slate-900">{vault.sponsor.title}</h3>
        <p className="mt-0.5 text-xs text-slate-600">{vault.sponsor.desc}</p>
        <a
          href={vault.sponsor.url}
          onClick={trackSponsorClick}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800"
        >
          <span>{vault.sponsor.cta}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </section>
    </div>
  );
}
