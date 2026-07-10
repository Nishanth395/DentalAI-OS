"use client";

import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { useAuth } from "@/hooks/useAuth";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const isLoggedIn = !!user;

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar isLoggedIn={isLoggedIn} />
      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
