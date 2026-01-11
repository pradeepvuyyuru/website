"use client";

import { motion } from "framer-motion";

const navItems = [
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Skills", id: "skills" },
  { name: "Terminal", id: "terminal" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="fixed top-0 left-0 right-0 z-40 flex justify-center pt-6 px-4 pointer-events-none"
    >
      <nav className="pointer-events-auto bg-black/80 backdrop-blur-md border border-gray-800 rounded-full px-6 py-3 flex gap-6 shadow-2xl shadow-green-900/10">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => scrollToSection(item.id)}
            className="text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-green-500 transition-colors relative group"
          >
            <span className="relative z-10">{item.name}</span>
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-green-500 transition-all duration-300 group-hover:w-full" />
          </button>
        ))}
      </nav>
    </motion.div>
  );
}