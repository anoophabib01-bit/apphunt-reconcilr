import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Suspense } from "react";
import { LoadingSpinner } from "@/components/animations";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Reconcilr — Smart Payment Reconciliation",
  description: "Stripe + Square + PayPal bank reconciliation, no QuickBooks required. Auto-match transactions, flag discrepancies.",
  keywords: ["payment reconciliation", "stripe", "square", "paypal", "bank reconciliation", "accounting", "auto-match"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 antialiased">
        <Suspense fallback={<div className="fixed inset-0 flex items-center justify-center"><LoadingSpinner size="md" /></div>}>
          <Navbar />
        </Suspense>
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
