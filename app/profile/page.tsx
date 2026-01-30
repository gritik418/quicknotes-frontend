"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";
import { api } from "@/lib/api";
import { UpdateProfileInput, UpdateProfileSchema } from "@/schemas/profile.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowLeft, Camera, Lock, Mail, Save, ShieldCheck, User } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";

export default function ProfilePage() {
  const { user, isLoading: isAuthLoading, checkAuth } = useAuth();
  const [isUpdating, setIsUpdating] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateProfileInput>({
    resolver: zodResolver(UpdateProfileSchema),
    defaultValues: {
      name: user?.name || "",
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
      });
    }
  }, [user, reset]);

  const onSubmit = async (data: UpdateProfileInput) => {
    setIsUpdating(true);
    try {
      const payload: any = {};
      if (data.name && data.name !== user?.name) payload.name = data.name;
      if (data.password) payload.password = data.password;

      if (Object.keys(payload).length === 0) {
        toast.error("No changes detected");
        return;
      }

      const response = await api.patch("/user", payload);
      if (response.data.success) {
        toast.success("Profile updated successfully!");
        await checkAuth();
        reset({ password: "", confirmPassword: "" });
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setIsUpdating(false);
    }
  };

  if (isAuthLoading) return null;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] transition-colors duration-500 pb-24">
      <Navbar />

      <main className="container mx-auto px-6 py-12 max-w-4xl">
        <Link 
          href="/"
          className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Library
        </Link>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Side - Profile Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 lg:max-w-md"
          >
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-8 shadow-xl shadow-slate-200/50 dark:shadow-none">
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="w-full h-full rounded-[2.5rem] bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-indigo-600/30">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>

              <div className="text-center mb-8">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  {user.name}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium">
                  {user.email}
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-indigo-600" />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Account Verified</span>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-[1.5]"
          >
            <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-8 md:p-12 shadow-xl shadow-slate-200/50 dark:shadow-none">
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                Profile <span className="text-indigo-600 dark:text-indigo-400">Settings</span>
              </h1>
              <p className="text-slate-500 dark:text-slate-400 font-medium mb-10">
                Update your account information and password
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2 flex flex-col">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
                      Display Name
                    </label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                      <Input
                        {...register("name")}
                        className="pl-12 h-14 rounded-2xl bg-slate-50/50 dark:bg-slate-950/50 border-slate-200/50 dark:border-slate-800/50 text-base font-medium"
                        error={errors.name?.message}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 flex flex-col opacity-60">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        value={user.email}
                        readOnly
                        className="pl-12 h-14 rounded-2xl bg-slate-100 dark:bg-slate-900 border-slate-200/50 dark:border-slate-800/50 cursor-not-allowed text-base font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-indigo-600" />
                    Change Password
                  </h3>
                  
                  <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2 flex flex-col">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
                        New Password
                      </label>
                      <Input
                        {...register("password")}
                        type="password"
                        placeholder="••••••••"
                        className="h-14 rounded-2xl bg-slate-50/50 dark:bg-slate-950/50 border-slate-200/50 dark:border-slate-800/50 text-base font-medium"
                        error={errors.password?.message}
                      />
                    </div>

                    <div className="space-y-2 flex flex-col">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
                        Confirm New Password
                      </label>
                      <Input
                        {...register("confirmPassword")}
                        type="password"
                        placeholder="••••••••"
                        className="h-14 rounded-2xl bg-slate-50/50 dark:bg-slate-950/50 border-slate-200/50 dark:border-slate-800/50 text-base font-medium"
                        error={errors.confirmPassword?.message}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-4 pt-6">
                  <Button
                    type="submit"
                    className="h-14 px-10 text-base font-bold rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl shadow-indigo-600/20 border-0 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    isLoading={isUpdating}
                  >
                    <Save className="w-5 h-5" />
                    Save Profile Changes
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Decorative Elements */}
      <div className="fixed top-0 right-0 -z-10 w-[500px] h-[500px] bg-indigo-100/30 dark:bg-indigo-900/10 blur-[120px] rounded-full" />
      <div className="fixed bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-violet-100/30 dark:bg-violet-900/10 blur-[120px] rounded-full" />
    </div>
  );
}
