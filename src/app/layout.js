import "./globals.css";
import { DomainProvider } from "@/context/DomainContext";
import BottomNav from "@/components/BottomNav";
import DomainModal from "@/components/DomainModal";
import TopHeader from "@/components/TopHeader";
import PWARegister from "@/components/PWARegister";

export const metadata = {
  title: "ExamZero | Zero-Fluff Competitive Exam PWA",
  description: "Official alerts, eligibility check, daily MCQs, and study vault.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <PWARegister />
        <DomainProvider>
          <DomainModal />
          <div className="mx-auto min-h-screen max-w-md bg-white shadow-sm pb-20">
            <TopHeader />
            <main className="p-4">{children}</main>
          </div>
          <BottomNav />
        </DomainProvider>
      </body>
    </html>
  );
}
