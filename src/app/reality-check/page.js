"use client";

import { useState } from "react";
import { useDomain } from "@/context/DomainContext";
import { CheckCircle2, XCircle, TrendingUp, ShieldCheck } from "lucide-react";

const RULES = {
  UPSC: [
    { name: "UPSC Civil Services (IAS/IPS)", min: 21, max: 32, q: "Graduate", c: { GEN: ["87.9", "87.9", "75.4", "88.2", "87.5"], OBC: ["87.2", "87.2", "74.7", "87.5", "84.8"], EWS: ["85.9", "85.9", "68.0", "82.8", "80.1"], SC: ["79.0", "79.0", "59.2", "74.0", "75.4"], ST: ["74.2", "74.2", "47.8", "69.3", "70.7"] } },
    { name: "UPSC CDS (Combined Defence)", min: 19, max: 25, q: "Graduate", nr: true, c: { GEN: ["145", "142", "138", "136", "145"], OBC: ["145", "142", "138", "136", "145"], EWS: ["145", "142", "138", "136", "145"], SC: ["145", "142", "138", "136", "145"], ST: ["145", "142", "138", "136", "145"] } },
  ],
  Bank: [
    { name: "IBPS PO (Probationary Officer)", min: 20, max: 30, q: "Graduate", c: { GEN: ["54.2", "48.5", "54.2", "49.7", "50.5"], OBC: ["54.2", "48.5", "54.2", "49.7", "50.5"], EWS: ["54.2", "48.5", "54.2", "49.7", "50.5"], SC: ["49.5", "44.0", "49.5", "46.7", "44.5"], ST: ["43.0", "38.2", "43.0", "40.7", "38.0"] } },
    { name: "SBI Clerk (Junior Associate)", min: 20, max: 28, q: "Graduate", c: { GEN: ["78.5", "76.0", "77.2", "75.5", "74.7"], OBC: ["76.2", "74.5", "75.0", "73.7", "72.5"], EWS: ["77.0", "75.2", "76.0", "74.5", "73.2"], SC: ["68.5", "66.0", "67.2", "65.5", "64.0"], ST: ["61.0", "59.5", "60.2", "58.0", "57.2"] } },
  ],
  SSC: [
    { name: "SSC CGL (Graduate Level)", min: 18, max: 30, q: "Graduate", c: { GEN: ["153.1", "153.1", "150.0", "114.2", "130.1"], OBC: ["146.2", "146.2", "145.9", "114.2", "117.8"], EWS: ["142.0", "142.0", "143.4", "102.3", "109.6"], SC: ["126.6", "126.6", "126.6", "89.0", "94.5"], ST: ["118.1", "118.1", "118.1", "77.5", "81.5"] } },
    { name: "SSC CHSL (10+2 Level)", min: 18, max: 27, q: "12th Pass", c: { GEN: ["157.3", "157.3", "153.9", "157.7", "140.1"], OBC: ["156.6", "156.6", "152.2", "153.2", "140.1"], EWS: ["150.5", "150.5", "151.0", "151.0", "131.4"], SC: ["139.6", "139.6", "136.4", "135.4", "112.8"], ST: ["130.6", "130.6", "124.5", "125.7", "104.7"] } },
  ],
  Defence: [
    { name: "AFCAT (Flying & Ground)", min: 20, max: 26, q: "Graduate", nr: true, c: { GEN: ["148", "146", "151", "157", "165"], OBC: ["148", "146", "151", "157", "165"], EWS: ["148", "146", "151", "157", "165"], SC: ["148", "146", "151", "157", "165"], ST: ["148", "146", "151", "157", "165"] } },
    { name: "Agniveer General Duty", min: 17.5, max: 21, q: "10th Pass", nr: true, c: { GEN: ["156", "154", "150", "148", "145"], OBC: ["156", "154", "150", "148", "145"], EWS: ["156", "154", "150", "148", "145"], SC: ["156", "154", "150", "148", "145"], ST: ["156", "154", "150", "148", "145"] } },
  ],
  Police: [
    { name: "State Police Sub-Inspector", min: 21, max: 27, q: "Graduate", c: { GEN: ["132", "129", "127", "124", "121"], OBC: ["126", "124", "121", "118", "116"], EWS: ["125", "122", "120", "117", "115"], SC: ["114", "112", "110", "108", "105"], ST: ["108", "105", "103", "101", "99"] } },
    { name: "State Police Constable", min: 18, max: 24, q: "12th Pass", c: { GEN: ["118", "115", "112", "109", "106"], OBC: ["112", "109", "107", "104", "101"], EWS: ["110", "108", "105", "102", "99"], SC: ["98", "95", "93", "90", "88"], ST: ["92", "89", "87", "84", "82"] } },
  ],
};

const YEARS = ["2025", "2024", "2023", "2022", "2021"];
const QRANK = { "10th Pass": 1, "12th Pass": 2, Graduate: 3, "Post Graduate": 4 };
const RELAX = { GEN: 0, EWS: 0, OBC: 3, SC: 5, ST: 5 };

export default function RealityCheckPage() {
  const { selectedDomain } = useDomain();
  const [age, setAge] = useState("22");
  const [qual, setQual] = useState("Graduate");
  const [cat, setCat] = useState("GEN");
  const [state, setState] = useState("Andhra Pradesh");

  const exams = RULES[selectedDomain] || [];

  const getStatus = (ex) => {
    const n = parseFloat(age);
    if (isNaN(n)) return { ok: false, msg: "Enter valid age" };
    const max = ex.max + (ex.nr ? 0 : RELAX[cat] || 0);
    if (n < ex.min) return { ok: false, msg: `Min age: ${ex.min} yrs` };
    if (n > max) return { ok: false, msg: `Max age (${cat}): ${max} yrs` };
    if (QRANK[qual] < QRANK[ex.q]) return { ok: false, msg: `Requires ${ex.q}` };
    return { ok: true, msg: `Eligible (${ex.min}–${max} yrs)` };
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Reality Check</h1>
        <p className="text-xs text-slate-500">Eligibility & 5-year cut-offs for <strong>{selectedDomain || "..."}</strong></p>
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
        <div>
          <label className="text-[11px] font-bold uppercase text-slate-500">Your Age</label>
          <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold" />
        </div>
        <div>
          <label className="text-[11px] font-bold uppercase text-slate-500">Category</label>
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold">
            <option value="GEN">General (UR)</option>
            <option value="EWS">EWS</option>
            <option value="OBC">OBC (+3 yrs)</option>
            <option value="SC">SC (+5 yrs)</option>
            <option value="ST">ST (+5 yrs)</option>
          </select>
        </div>
        <div>
          <label className="text-[11px] font-bold uppercase text-slate-500">Qualification</label>
          <select value={qual} onChange={(e) => setQual(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold">
            <option>10th Pass</option>
            <option>12th Pass</option>
            <option>Graduate</option>
            <option>Post Graduate</option>
          </select>
        </div>
        <div>
          <label className="text-[11px] font-bold uppercase text-slate-500">Home State</label>
          <select value={state} onChange={(e) => setState(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold">
            <option>Andhra Pradesh</option>
            <option>Telangana</option>
            <option>Tamil Nadu</option>
            <option>Karnataka</option>
            <option>Maharashtra</option>
            <option>Other State</option>
          </select>
        </div>
      </div>

      {exams.map((ex) => {
        const st = getStatus(ex);
        return (
          <div key={ex.name} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-slate-900">{ex.name}</h2>
                <p className="text-xs text-slate-500">{st.msg} • {state}</p>
              </div>
              <span className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${st.ok ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                {st.ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                {st.ok ? "Eligible" : "Ineligible"}
              </span>
            </div>

            <div className="mt-3">
              <div className="mb-1.5 flex items-center gap-1 text-[11px] font-bold uppercase text-slate-500">
                <TrendingUp className="h-3.5 w-3.5 text-blue-600" />
                <span>5-Year Cut-Off ({cat})</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 text-center">
                {YEARS.map((yr, i) => (
                  <div key={yr} className="rounded-lg border border-slate-100 bg-slate-50 py-1.5">
                    <div className="text-[10px] text-slate-400">{yr}</div>
                    <div className="text-xs font-extrabold text-slate-900">{ex.c[cat][i]}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}

      <div className="flex items-center gap-2 rounded-lg bg-blue-50 p-3 text-[11px] text-blue-800">
        <ShieldCheck className="h-4 w-4 shrink-0 text-blue-600" />
        <span>Prelims/Tier-1 benchmarks shown. Always verify exact cut-off dates in the official notice.</span>
      </div>
    </div>
  );
}
