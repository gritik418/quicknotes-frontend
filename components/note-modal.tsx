"use client";

import { CreateNoteInput, CreateNoteSchema } from "@/schemas/note.schema";
import { Note } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Save, X } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateNoteInput) => Promise<void>;
  initialData?: Note | null;
  isLoading: boolean;
}

export function NoteModal({ isOpen, onClose, onSubmit, initialData, isLoading }: NoteModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateNoteInput>({
    resolver: zodResolver(CreateNoteSchema),
  });

  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title,
        content: initialData.content,
      });
    } else {
      reset({ title: "", content: "" });
    }
  }, [initialData, reset, isOpen]);

  const handleFormSubmit = async (data: CreateNoteInput) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
          >
            <div className="flex items-center justify-between p-8 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {initialData ? "Edit Note" : "Create New Note"}
              </h2>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-500 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit(handleFormSubmit)} className="p-8 space-y-6">
              <div className="space-y-2 flex flex-col">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
                  Title
                </label>
                <Input
                  {...register("title")}
                  placeholder="Give your note a title..."
                  className="h-14 rounded-2xl bg-slate-50/50 dark:bg-slate-950/50 border-slate-200/50 dark:border-slate-800/50 text-lg font-semibold"
                  error={errors.title?.message}
                />
              </div>

              <div className="space-y-2 flex flex-col">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
                  Content
                </label>
                <textarea
                  {...register("content")}
                  placeholder="Start typing your thoughts here..."
                  rows={8}
                  className="w-full rounded-2xl bg-slate-50/50 dark:bg-slate-950/50 border border-slate-200/50 dark:border-slate-800/50 p-4 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white dark:focus:bg-slate-950 transition-all resize-none dark:text-slate-200"
                />
                {errors.content?.message && (
                  <p className="mt-1.5 text-xs font-medium text-red-500">
                    {errors.content.message}
                  </p>
                )}
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="flex-1 h-14 rounded-2xl border-slate-200 dark:border-slate-800 font-bold"
                >
                  Discard
                </Button>
                <Button
                  type="submit"
                  className="flex-[2] h-14 text-base font-bold rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-lg shadow-indigo-600/20 border-0"
                  isLoading={isLoading}
                >
                  <Save className="w-5 h-5 mr-2" />
                  {initialData ? "Save Changes" : "Create Note"}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
