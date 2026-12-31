"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

const UserContext = createContext();

function getTodayStr() {
  return new Date().toISOString().split("T")[0];
}

function getYesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [streak, setStreak] = useState(0);
  const [lastQuizDate, setLastQuizDate] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Load local streak immediately (works even before sign-in)
  useEffect(() => {
    const savedStreak = parseInt(localStorage.getItem("ez_streak") || "0", 10);
    const savedDate = localStorage.getItem("ez_last_date");
    const today = getTodayStr();
    const yesterday = getYesterdayStr();

    if (savedDate === today || savedDate === yesterday) {
      setStreak(savedStreak);
      setLastQuizDate(savedDate);
    } else {
      setStreak(0);
      localStorage.setItem("ez_streak", "0");
    }

    // Check active Supabase session
    supabase.auth.getSession().then(({ data }) => {
      if (data?.session?.user) {
        setUser(data.session.user);
        syncProfile(data.session.user);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user || null;
      setUser(currentUser);
      if (currentUser) syncProfile(currentUser);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  async function syncProfile(authUser) {
    const domain = localStorage.getItem("exam_pwa_domain") || "UPSC";
    const localStreak = parseInt(localStorage.getItem("ez_streak") || "0", 10);
    const localDate = localStorage.getItem("ez_last_date");

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", authUser.id)
      .single();

    if (!data) {
      await supabase.from("profiles").insert({
        id: authUser.id,
        email: authUser.email,
        domain,
        streak: localStreak,
        last_quiz_date: localDate,
      });
    } else {
      const bestStreak = Math.max(data.streak || 0, localStreak);
      setStreak(bestStreak);
      localStorage.setItem("ez_streak", String(bestStreak));
      await supabase
        .from("profiles")
        .update({ domain, streak: bestStreak })
        .eq("id", authUser.id);
    }
  }

  const recordQuizCompletion = async () => {
    const today = getTodayStr();
    const yesterday = getYesterdayStr();

    if (lastQuizDate === today) return streak; // Already counted today!

    const newStreak = lastQuizDate === yesterday ? streak + 1 : 1;
    setStreak(newStreak);
    setLastQuizDate(today);
    localStorage.setItem("ez_streak", String(newStreak));
    localStorage.setItem("ez_last_date", today);

    if (user) {
      const domain = localStorage.getItem("exam_pwa_domain") || "UPSC";
      await supabase
        .from("profiles")
        .update({ streak: newStreak, last_quiz_date: today, domain })
        .eq("id", user.id);
    }

    return newStreak;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        streak,
        recordQuizCompletion,
        showAuthModal,
        setShowAuthModal,
        signOut,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
