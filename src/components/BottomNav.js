"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Calculator, Zap, BookOpen } from "lucide-react";

const TABS = [
  { name: "Alerts", href: "/", icon: Bell },
  { name: "Reality Check", href: "/reality-check", icon: Calculator },
  { name: "5-Min Dose", href: "/daily-dose", icon: Zap },
  { name: "Study Vault", href: "/study-vault", icon: BookOpen },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-md items-center justify-around py-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-1 px-3 py-1 text-xs font-medium transition ${
                isActive
                  ? "text-blue-600"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? "stroke-[2.5]" : ""}`} />
              <span>{tab.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
