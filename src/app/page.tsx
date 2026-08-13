// ============================================================
// Landing Page — Redirects based on auth state
// ============================================================

"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      if (session?.user?.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
    } else if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, session, router]);

  // Loading screen while checking auth
  return (
    <div className="min-h-screen flex items-center justify-center bg-animated-gradient">
      {/* Background orbs */}
      <div className="orb w-72 h-72 bg-[var(--neon-blue)] top-20 left-20 opacity-20" />
      <div className="orb w-96 h-96 bg-[var(--neon-purple)] bottom-20 right-20 opacity-15" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-4"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Zap className="w-12 h-12 text-[var(--neon-blue)]" />
        </motion.div>
        <h1
          className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)]"
          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
        >
          NeonTodo
        </h1>
        <p className="text-slate-400 text-sm">Loading...</p>
      </motion.div>
    </div>
  );
}
