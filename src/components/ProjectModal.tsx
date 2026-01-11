"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  close: () => void;
  data: {
    id: string;
    title: string;
    fullDesc: string;
    tech: string[];
    stats?: string;
    // NEW: Technical Deep Dive Content
    architecture?: string; 
    challenge?: string;
  } | null;
}

export default function ProjectModal({ isOpen, close, data }: ModalProps) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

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
        layoutId={`card-${data.id}`}
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative w-full max-w-4xl bg-black border border-green-500/30 shadow-[0_0_50px_-12px_rgba(34,197,94,0.2)] overflow-hidden rounded-lg flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-gray-900/80 px-6 py-4 border-b border-gray-800 shrink-0">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/20" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="font-mono text-[10px] text-green-500 tracking-[0.2em] uppercase">
            CLASSIFIED_FILE // {data.id}
          </span>
        </div>

        {/* Content */}
        <div className="p-8 md:p-10 overflow-y-auto custom-scrollbar">
          <div className="mb-10">
            <motion.h2 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
              {data.title}
            </motion.h2>
            <div className="h-1 w-24 bg-green-500 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left Col: Main Info */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Overview */}
              <div>
                <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-sm" /> Mission Brief
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base font-light">
                  {data.fullDesc}
                </p>
              </div>

              {/* NEW: Technical Deep Dive */}
              {(data.architecture || data.challenge) && (
                <div className="bg-gray-900/30 border border-gray-800 rounded-lg p-6 space-y-6">
                    {data.architecture && (
                        <div>
                            <h3 className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-2">
                                // System Architecture
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {data.architecture}
                            </p>
                        </div>
                    )}
                    {data.challenge && (
                        <div>
                            <h3 className="text-xs font-mono text-orange-400 uppercase tracking-widest mb-2">
                                // Core Challenge Solved
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {data.challenge}
                            </p>
                        </div>
                    )}
                </div>
              )}
            </div>

            {/* Right Col: Stats & Tech */}
            <div className="space-y-8 border-l border-gray-800 pl-8 h-fit">
               <div>
                 <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4">
                   Tech Stack
                 </h3>
                 <div className="flex flex-wrap gap-2">
                   {data.tech.map((t) => (
                     <span key={t} className="text-[10px] bg-gray-900 text-gray-300 px-3 py-1.5 rounded border border-gray-800">
                       {t}
                     </span>
                   ))}
                 </div>
               </div>
               
               {data.stats && (
                 <div>
                   <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">
                     Key Result
                   </h3>
                   <div className="text-3xl font-bold text-white font-mono tracking-tighter">
                     {data.stats}
                   </div>
                 </div>
               )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}