import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/contexts/AuthContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "DentalAI OS — AI-Powered Dental Clinic OS",
    template: "%s | DentalAI OS",
  },
  description:
    "AI-powered dental clinic management — appointments, patient records, billing, analytics, and more in one unified platform.",
  keywords: [
    "dental clinic management",
    "AI dental software",
    "dental SaaS",
    "appointment management",
    "dental EHR",
    "patient management dental",
    "clinic operating system",
  ],
  authors: [{ name: "DentalAI OS" }],
  creator: "DentalAI OS",
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="antialiased min-h-dvh">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          <AuthProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-xl focus:bg-teal-500 focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
            >
              Skip to main content
            </a>

            {children}
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
