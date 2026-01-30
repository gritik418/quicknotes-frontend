"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { motion } from "framer-motion";
import { LogOut } from "lucide-react";
import { Button } from "./ui/button";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/70 backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-900/70">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <Link href="/">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white cursor-pointer"
            >
              Quick<span className="text-indigo-600 dark:text-indigo-400">Notes</span>
            </motion.div>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
            <Link href="/profile" className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer text-inherit no-underline">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-none">
                  {user?.name || "Guest"}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Settings
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-600/20">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </div>
            </Link>

            <Button 
              variant="outline" 
              onClick={logout}
              className="ml-2 rounded-xl border-slate-200 dark:border-slate-800 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all duration-300"
            >
              <LogOut className="w-4 h-4 mr-2" />
              <span className="hidden lg:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
