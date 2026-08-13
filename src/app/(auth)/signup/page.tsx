// ============================================================
// Signup Page — Neon-themed registration
// ============================================================

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  UserPlus,
  Mail,
  Lock,
  User,
  Zap,
  Eye,
  EyeOff,
  UserCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import AuthBackground from "@/components/auth/AuthBackground";
import { signupSchema, SignupFormData } from "@/schemas/auth";

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (json.success) {
        toast.success("Account created! Signing you in... 🎉");
        // Auto-login after signup
        const { signIn } = await import("next-auth/react");
        const result = await signIn("credentials", {
          email: data.email,
          password: data.password,
          redirect: false,
        });

        if (result?.error) {
          router.push("/login");
        } else {
          router.push("/dashboard");
          router.refresh();
        }
      } else {
        toast.error(json.error || "Failed to create account");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestMode = () => {
    router.push("/guest");
  };

  const fields = [
    {
      name: "name" as const,
      label: "Full Name",
      type: "text",
      icon: User,
      placeholder: "John Doe",
      autoComplete: "name",
    },
    {
      name: "email" as const,
      label: "Email",
      type: "email",
      icon: Mail,
      placeholder: "you@example.com",
      autoComplete: "email",
    },
    {
      name: "password" as const,
      label: "Password",
      type: "password",
      icon: Lock,
      placeholder: "Min 6 characters",
      autoComplete: "new-password",
    },
    {
      name: "confirmPassword" as const,
      label: "Confirm Password",
      type: "password",
      icon: Lock,
      placeholder: "Re-enter password",
      autoComplete: "new-password",
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 relative">
      <AuthBackground />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-strong rounded-2xl p-8 neon-border">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Zap className="w-8 h-8 text-[var(--neon-blue)]" />
              </motion.div>
              <h1
                className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--neon-blue)] via-[var(--neon-purple)] to-[var(--neon-pink)]"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                NeonTodo
              </h1>
            </div>
            <p className="text-slate-400 text-sm">Create your account</p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {fields.map((field, index) => (
              <motion.div
                key={field.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + index * 0.1 }}
              >
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  {field.label}
                </label>
                <div className="relative">
                  <field.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    {...register(field.name)}
                    type={
                      field.type === "password"
                        ? showPassword
                          ? "text"
                          : "password"
                        : field.type
                    }
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    className="input-neon w-full pl-10 pr-12 py-3 rounded-xl text-sm"
                  />
                  {field.type === "password" && field.name === "password" && (
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
                {errors[field.name] && (
                  <p className="text-rose-400 text-xs mt-1">
                    {errors[field.name]?.message}
                  </p>
                )}
              </motion.div>
            ))}

            {/* Submit */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="pt-1"
            >
              <button
                type="submit"
                disabled={isLoading}
                className="btn-neon w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    Create Account
                  </>
                )}
              </button>
            </motion.div>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
            <span className="text-xs text-slate-500 uppercase tracking-wider">or</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
          </div>

          {/* Guest Mode */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            onClick={handleGuestMode}
            className="w-full py-3 rounded-xl text-sm font-medium glass neon-border flex items-center justify-center gap-2 text-slate-300 hover:text-[var(--neon-blue)] transition-colors"
          >
            <UserCircle className="w-4 h-4" />
            Continue as Guest
          </motion.button>

          {/* Login link */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-center text-sm text-slate-400 mt-6"
          >
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-[var(--neon-blue)] hover:text-[var(--neon-purple)] transition-colors font-medium"
            >
              Sign in
            </Link>
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}
