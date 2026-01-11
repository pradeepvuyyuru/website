"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  close: () => void;
  data: {
    id: string;
    title: string;
    summary: string;
    analysis: string;
    category: string;
    date: string;
  } | null;
}

export default function ReportModal({ isOpen, close, data }: ModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEsc);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { 
      document.body.style.overflow = "unset"; 
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, close]);

  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={close}
        className="absolute inset-0 bg-black/90 backdrop-blur-md cursor-pointer"
      />

      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative w-full max-w-3xl bg-[#0A0A0A] border border-gray-800 shadow-[0_0_50px_-12px_rgba(34,197,94,0.1)] overflow-hidden rounded-lg flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-gray-900/50 px-6 py-4 border-b border-gray-800 shrink-0">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-green-500 bg-green-900/30 border border-green-800/50 px-2 py-1 rounded">
              {data.id}
            </span>
            <span className="font-mono text-[10px] text-gray-400">{data.date}</span>
          </div>
          <button onClick={close} className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-700 transition-colors text-gray-500">
            &times;
          </button>
        </div>

        {/* Content */}
        <div className="p-8 md:p-10 overflow-y-auto custom-scrollbar">
          <div className="mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-green-500 mb-2 block">{data.category}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
              {data.title}
            </h2>
          </div>

          <div className="space-y-6 text-gray-300 leading-relaxed text-sm md:text-base font-light">
            <p className="italic border-l-2 border-green-500/20 pl-4">{data.summary}</p>
            <div className="h-px bg-gray-800" />
            <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest pt-2">Full Analysis</h3>
            <p>{data.analysis}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
