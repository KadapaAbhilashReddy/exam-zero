"use client";

import { createContext, useContext, useState, useEffect } from "react";

const DomainContext = createContext();

export const DOMAINS = [
  { id: "UPSC", label: "UPSC", desc: "Civil Services, NDA, CDS" },
  { id: "Bank", label: "Banking", desc: "IBPS PO/Clerk, SBI, RBI" },
  { id: "SSC", label: "SSC", desc: "CGL, CHSL, MTS, GD" },
  { id: "Defence", label: "Defence", desc: "Agniveer, AFCAT, Coast Guard" },
  { id: "Police", label: "State Police", desc: "SI, Constable, Home Guard" },
];

export function DomainProvider({ children }) {
  const [selectedDomain, setSelectedDomain] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("exam_pwa_domain");
    if (saved)
      setSelectedDomain(saved);
  }, []);

  const chooseDomain = (domainId) => {
    setSelectedDomain(domainId);
    localStorage.setItem("exam_pwa_domain", domainId);
  };

  const resetDomain = () => {
    setSelectedDomain(null);
    localStorage.removeItem("exam_pwa_domain");
  };

  return (
    <DomainContext.Provider
      value={{ selectedDomain, chooseDomain, resetDomain }}
    >
      {children}
    </DomainContext.Provider>
  );
}

export function useDomain() {
  return useContext(DomainContext);
}
