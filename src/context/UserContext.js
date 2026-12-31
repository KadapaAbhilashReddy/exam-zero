"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

const UserContext = createContext();

export const todayStr = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

const yesterdayStr = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
};

function clearLocalQuizStorage() {
  Object.keys(localStorage).forEach((key) => {
    if (key.startsWith("ez_")) localStorage.removeItem(key);
  });
}

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [streak, setStreak] = useState(0);
  const [lastDate, setLastDate] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const savedStreak = parseInt(localStorage.getItem("ez_streak") || "0", 10);
    const savedDate = localStorage.getItem("ez_last_date");
    const today = todayStr();
    const yesterday = yesterdayStr();

    if (savedDate === today || savedDate === yesterday) {
      setStreak(savedStreak);
      setLastDate(savedDate);
    } else {
      setStreak(0);
      localStorage.setItem("ez_streak", "0");
    }

    supabase.auth.getSession().then(({ data }) => {
      if (data?.session?.user) {
        setUser(data.session.user);
        syncProfile(data.session.user);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      const u = session?.user || null;
      setUser(u);
      if (u) {
        syncProfile(u);
      } else if (event === "SIGNED_OUT") {
        clearLocalQuizStorage();
        setStreak(0);
        setLastDate(null);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  async function syncProfile(authUser) {
    const domain = localStorage.getItem("exam_pwa_domain") || "UPSC";
    const guestStreak = parseInt(localStorage.getItem("ez_guest_streak") || "0", 10);
    const guestDate = localStorage.getItem("ez_guest_date");
    const today = todayStr();
    const yesterday = yesterdayStr();

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", authUser.id)
      .single();

    if (!data) {
      const initialStreak = guestDate === today || guestDate === yesterday ? guestStreak : 0;
      const initialDate = initialStreak > 0 ? guestDate : null;
      await supabase.from("profiles").insert({
        id: authUser.id,
        email: authUser.email,
        domain,
        streak: initialStreak,
        last_quiz_date: initialDate,
      });
      setStreak(initialStreak);
      setLastDate(initialDate);
      localStorage.setItem("ez_streak", String(initialStreak));
      if (initialDate) localStorage.setItem("ez_last_date", initialDate);
    } else {
      const validDbStreak =
        data.last_quiz_date === today || data.last_quiz_date === yesterday ? data.streak || 0 : 0;
      const finalStreak =
        guestDate === today && validDbStreak === 0 ? Math.max(validDbStreak, guestStreak) : validDbStreak;
      const finalDate = finalStreak > 0 ? data.last_quiz_date || guestDate : null;

      setStreak(finalStreak);
      setLastDate(finalDate);
      localStorage.setItem("ez_streak", String(finalStreak));
      if (finalDate) localStorage.setItem("ez_last_date", finalDate);
      else localStorage.removeItem("ez_last_date");

      await supabase
        .from("profiles")
        .update({ domain, streak: finalStreak, last_quiz_date: finalDate })
        .eq("id", authUser.id);
    }

    localStorage.removeItem("ez_guest_streak");
    localStorage.removeItem("ez_guest_date");
  }

  const recordQuizCompletion = async () => {
    const today = todayStr();
    const yesterday = yesterdayStr();
    if (lastDate === today) return streak;

    const nextStreak = lastDate === yesterday ? streak + 1 : 1;
    setStreak(nextStreak);
    setLastDate(today);
    localStorage.setItem("ez_streak", String(nextStreak));
    localStorage.setItem("ez_last_date", today);

    if (user) {
      const domain = localStorage.getItem("exam_pwa_domain") || "UPSC";
      await supabase
        .from("profiles")
        .update({ streak: nextStreak, last_quiz_date: today, domain })
        .eq("id", user.id);
    } else {
      localStorage.setItem("ez_guest_streak", String(nextStreak));
      localStorage.setItem("ez_guest_date", today);
    }

    return nextStreak;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    clearLocalQuizStorage();
    setUser(null);
    setStreak(0);
    setLastDate(null);
  };

  const switchAccount = async () => {
    await signOut();
    setShowAuthModal(true);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        streak,
        lastDate,
        recordQuizCompletion,
        showAuthModal,
        setShowAuthModal,
        signOut,
        switchAccount,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
