import "./globals.css";
import { DomainProvider } from "@/context/DomainContext";
import { UserProvider } from "@/context/UserContext";
import BottomNav from "@/components/BottomNav";
import DomainModal from "@/components/DomainModal";
import AuthModal from "@/components/AuthModal";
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
        <UserProvider>
          <DomainProvider>
            <DomainModal />
            <AuthModal />
            <div className="mx-auto min-h-screen max-w-md bg-white shadow-sm pb-20">
              <TopHeader />
              <main className="p-4">{children}</main>
            </div>
            <BottomNav />
          </DomainProvider>
        </UserProvider>
      </body>
    </html>
  );
}
