"use client";

import { useState, useEffect } from "react";
import { useDomain } from "@/context/DomainContext";
import { useUser, todayStr } from "@/context/UserContext";
import { QUIZ_DATA } from "@/lib/quizData";
import { supabase } from "@/lib/supabase";
import { CheckCircle2, XCircle, Share2, RotateCcw, Flame } from "lucide-react";

export default function DailyDosePage() {
  const { selectedDomain } = useDomain();
  const { user, streak, recordQuizCompletion } = useUser();
  const domain = selectedDomain || "UPSC";
  const questions = QUIZ_DATA[domain] || QUIZ_DATA.UPSC;

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const today = todayStr();
  const storageKey = `ez_quiz_${user?.id || "guest"}_${domain}_${today}`;

  useEffect(() => {
    let active = true;

    async function loadAttempt() {
      // 1. Fast local check first
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!active) return;
        setScore(parsed.score);
        setDone(true);
        setIdx(0);
        setPicked(null);
        return;
      }

      // 2. If signed in, check Supabase for attempts completed on another device today
      if (user) {
        const { data } = await supabase
          .from("quiz_attempts")
          .select("score")
          .eq("user_id", user.id)
          .eq("domain", domain)
          .eq("attempt_date", today)
          .maybeSingle();

        if (data && active) {
          localStorage.setItem(storageKey, JSON.stringify({ score: data.score }));
          setScore(data.score);
          setDone(true);
          setIdx(0);
          setPicked(null);
          return;
        }
      }

      // 3. Otherwise start fresh for this domain
      if (active) {
        setIdx(0);
        setPicked(null);
        setScore(0);
        setDone(false);
      }
    }

    loadAttempt();
    return () => { active = false; };
  }, [storageKey, user, domain, today]);

  const q = questions[idx];

  const choose = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.a) setScore((s) => s + 1);
  };

  const next = async () => {
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setPicked(null);
    } else {
      await recordQuizCompletion();
      localStorage.setItem(storageKey, JSON.stringify({ score }));

      if (user) {
        await supabase.from("quiz_attempts").upsert(
          {
            user_id: user.id,
            domain,
            attempt_date: today,
            score,
            total: questions.length,
          },
          { onConflict: "user_id,domain,attempt_date" }
        );
      }

      setDone(true);
    }
  };

  const reset = async () => {
    localStorage.removeItem(storageKey);
    if (user) {
      await supabase
        .from("quiz_attempts")
        .delete()
        .eq("user_id", user.id)
        .eq("domain", domain)
        .eq("attempt_date", today);
    }
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  const shareWhatsApp = () => {
    const msg = `🔥 ${streak}-Day Streak! I scored ${score}/${questions.length} in today's ${domain} 5-Min Dose on ExamZero! Can you beat my score? ${window.location.origin}`;
    const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (done) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xs">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600">
          <Flame className="h-7 w-7 fill-orange-500" />
        </div>
        <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-600">
          🔥 {streak}-Day Streak Active!
        </div>
        <h2 className="mt-2 text-xl font-extrabold text-slate-900">Daily Dose Complete!</h2>
        <p className="text-xs text-slate-500">{domain} Practice Set</p>

        <div className="my-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-4">
          <div>
            <div className="text-2xl font-black text-blue-600">{score}/{questions.length}</div>
            <div className="text-[11px] font-semibold uppercase text-slate-400">Score</div>
          </div>
          <div>
            <div className="text-2xl font-black text-emerald-600">{Math.round((score / questions.length) * 100)}%</div>
            <div className="text-[11px] font-semibold uppercase text-slate-400">Accuracy</div>
          </div>
        </div>

        <button onClick={shareWhatsApp} className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-700">
          <Share2 className="h-4 w-4" />
          <span>Challenge Friends on WhatsApp</span>
        </button>

        <button onClick={reset} className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Retake Quiz</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-900">Daily 5-Min Dose</h1>
          <p className="text-xs text-slate-500">{domain} Quick Drill</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
          Q {idx + 1} / {questions.length}
        </span>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div className="h-full bg-blue-600 transition-all" style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <p className="text-sm font-bold leading-relaxed text-slate-900">{q.q}</p>
        <div className="mt-4 space-y-2">
          {q.o.map((opt, i) => {
            const answered = picked !== null;
            const correct = i === q.a;
            const isPicked = i === picked;
            let cls = "border-slate-200 bg-white text-slate-800 hover:border-blue-500";
            if (answered) {
              if (correct) cls = "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
              else if (isPicked) cls = "border-rose-500 bg-rose-50 text-rose-900";
              else cls = "border-slate-100 bg-slate-50 text-slate-400";
            }
            return (
              <button key={i} onClick={() => choose(i)} disabled={answered} className={`flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs transition ${cls}`}>
                <span>{opt}</span>
                {answered && correct && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                {answered && isPicked && !correct && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
            <strong>Note:</strong> {q.e}
          </div>
        )}
      </div>

      {picked !== null && (
        <button onClick={next} className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700">
          {idx + 1 === questions.length ? "View Final Score" : "Next Question"}
        </button>
      )}
    </div>
  );
}
