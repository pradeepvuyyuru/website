"use client";

import { motion } from "framer-motion";

export default function ResumeButton() {
  return (
    // Make sure your file is named 'resume.pdf' in the public folder
    <a href="/resume.pdf" download="Pradeep_Vuyyuru_Resume.pdf">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group relative px-6 py-3 bg-green-900/20 border border-green-500/50 text-green-500 font-mono text-sm uppercase tracking-widest overflow-hidden"
      >
        <span className="relative z-10 flex items-center gap-2">
          <svg 
            className="w-4 h-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download Resume
        </span>
        
        {/* Hover Fill Effect */}
        <div className="absolute inset-0 bg-green-500/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        
        {/* Glitch Overlay */}
        <div className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 animate-pulse" />
      </motion.button>
    </a>
  );
}