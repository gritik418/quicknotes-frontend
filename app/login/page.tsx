"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoginSchema, type LoginInput } from "@/schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowRightIcon, Eye, EyeOff, Lock, LogIn, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { useAuth } from "@/hooks/use-auth";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

export default function LoginPage() {
  const { isLoading: isAuthLoading, checkAuth } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);


  const {
    register,
    handleSubmit,
    setError: setFormFieldError,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.post("/auth/login", data);
      
      if (response.data.success) {
        toast.success(response.data.message || "Welcome back!");
        await checkAuth();
        setTimeout(() => {
          router.push("/");
        }, 1000);
      }
    } catch (err: any) {
      const apiResponse = err?.response?.data;
      
      if (apiResponse?.errors) {
        Object.entries(apiResponse.errors).forEach(([field, message]) => {
          setFormFieldError(field as keyof LoginInput, {
            type: "server",
            message: message as string,
          });
        });
        setError("Please fix the errors below.");
      } else {
        const errorMessage = apiResponse?.message || "Invalid credentials. Please try again.";
        setError(errorMessage);
        toast.error(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isAuthLoading) return null;
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-[#020617] overflow-hidden transition-colors duration-500">
      {/* Background Orbs */}
      <div className="absolute top-0 -left-4 w-96 h-96 bg-indigo-200 dark:bg-indigo-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
      <div className="absolute top-0 -right-4 w-96 h-96 bg-violet-200 dark:bg-violet-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-blue-200 dark:bg-blue-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md px-6"
      >
        <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-2xl border border-white/50 dark:border-slate-800/50 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] p-8 md:p-12 transition-all duration-300">
          <div className="mb-10 text-center">
            <motion.div
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-gradient-to-br from-indigo-600 to-violet-600 mb-6 shadow-xl relative group"
            >
              <LogIn className="w-10 h-10 text-white" />
              <div className="absolute -inset-2 bg-indigo-500/20 rounded-[2.2rem] blur-xl group-hover:blur-2xl transition-all duration-300 -z-10" />
            </motion.div>
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">
              QuickNotes
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Secure access to your notes
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
           

            <div className="space-y-4">
              <div className="relative group/field">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within/field:text-indigo-600 dark:group-focus-within/field:text-indigo-400 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <Input
                  {...register("email")}
                  type="email"
                  placeholder="Email address"
                  className="pl-14 h-14 rounded-2xl bg-white/50 dark:bg-slate-950/50 border-slate-200/50 dark:border-slate-800/50 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all text-base"
                  error={errors.email?.message}
                />
              </div>

              <div className="relative group/field">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within/field:text-indigo-600 dark:group-focus-within/field:text-indigo-400 transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <Input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="pl-14 pr-12 h-14 rounded-2xl bg-white/50 dark:bg-slate-950/50 border-slate-200/50 dark:border-slate-800/50 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all text-base"
                  error={errors.password?.message}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-14 text-base font-bold rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-lg shadow-indigo-600/20 border-0 transition-all hover:scale-[1.02] active:scale-[0.98]"
              isLoading={isLoading}
            >
              Sign In
              <ArrowRightIcon className="ml-2 w-5 h-5" />
            </Button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              New to QuickNotes?{" "}
              <Link
                href="/signup"
                className="font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Decorative Footer */}
      <div className="absolute bottom-8 text-center w-full text-sm text-zinc-400 dark:text-zinc-500 font-medium tracking-wide uppercase">
        © 2026 QuickNotes • Secure Note Taking
      </div>

      <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 10s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>

    </div>
  );
}
