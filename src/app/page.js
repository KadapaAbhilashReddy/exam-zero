"use client";

import { useEffect, useState } from "react";
import { useDomain } from "@/context/DomainContext";
import { supabase } from "@/lib/supabase";
import { ExternalLink, Calendar, FileText, Loader2 } from "lucide-react";

const CATEGORIES = ["All", "Notification", "Admit Card", "Result"];

export default function AlertsPage() {
  const { selectedDomain } = useDomain();
  const [alerts, setAlerts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedDomain) return;

    async function fetchAlerts() {
      setLoading(true);
      const { data, error } = await supabase
        .from("alerts")
        .select("*")
        .eq("domain", selectedDomain)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setAlerts(data);
      }
      setLoading(false);
    }

    fetchAlerts();
  }, [selectedDomain]);

  const filteredAlerts =
    activeCategory === "All"
      ? alerts
      : alerts.filter((item) => item.category === activeCategory);

  const badgeStyle = (cat) => {
    if (cat === "Notification") return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (cat === "Admit Card") return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-purple-50 text-purple-700 border-purple-200";
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-lg font-bold text-slate-900">Alerts & Direct Links</h1>
        <p className="text-xs text-slate-500">
          Verified official PDFs for <span className="font-semibold text-slate-700">{selectedDomain || "..."}</span>
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              activeCategory === cat
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Feed Content */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-12 text-slate-400">
          <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
          <p className="mt-2 text-xs">Fetching official links...</p>
        </div>
      ) : filteredAlerts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center">
          <FileText className="mx-auto h-8 w-8 text-slate-300" />
          <p className="mt-2 text-sm font-medium text-slate-700">No updates yet</p>
          <p className="text-xs text-slate-400">
            No {activeCategory !== "All" ? activeCategory.toLowerCase() : "alerts"} posted for {selectedDomain}.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-slate-300"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${badgeStyle(
                    alert.category
                  )}`}
                >
                  {alert.category}
                </span>
                {alert.last_date && (
                  <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    {alert.last_date}
                  </span>
                )}
              </div>

              <h2 className="mt-2.5 text-sm font-bold leading-snug text-slate-900">
                {alert.title}
              </h2>

              <a
                href={alert.official_pdf_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 active:scale-[0.99]"
              >
                <span>Open Official PDF / Portal</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
