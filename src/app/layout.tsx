// ============================================================
// Root Layout — Fonts, Providers, Toaster
// ============================================================

import type { Metadata } from "next";
import { Poppins, Montserrat } from "next/font/google";
import { Toaster } from "react-hot-toast";
import AuthProvider from "@/components/providers/AuthProvider";
import SettingsProvider from "@/components/providers/SettingsProvider";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NeonTodo — Premium Task Management",
  description:
    "A stunning neon-themed to-do application with real-time sync, priority management, and a powerful admin dashboard.",
  keywords: ["todo", "task management", "neon", "premium", "nextjs"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${montserrat.variable} dark`}
    >
      <body
        className="min-h-screen bg-[var(--bg-dark)] text-slate-200 antialiased"
        style={{ fontFamily: "var(--font-poppins), Poppins, sans-serif" }}
      >
        <AuthProvider>
          <SettingsProvider>
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: "rgba(15, 15, 35, 0.9)",
                  color: "#e2e8f0",
                  border: "1px solid rgba(0, 212, 255, 0.2)",
                  backdropFilter: "blur(20px)",
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "14px",
                },
                success: {
                  iconTheme: {
                    primary: "#00d4ff",
                    secondary: "#0a0a1a",
                  },
                },
                error: {
                  iconTheme: {
                    primary: "#f43f5e",
                    secondary: "#0a0a1a",
                  },
                },
              }}
            />
          </SettingsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
