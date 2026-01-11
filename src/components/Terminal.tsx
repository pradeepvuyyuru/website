"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

export default function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "PV-OS [Version 1.0.2]",
    "(c) 2025 Pradeep Vuyyuru. All rights reserved.",
    "",
    "Type 'help' to see available commands.",
  ]);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    
    let response: string = "";

    switch (cmd) {
      case "help":
        response = "Available commands: about, skills, projects, contact, github, clear, easteregg";
        break;
      case "about":
        response = "Pradeep Vuyyuru. CS Student @ UCSC. Specializing in SDN, Network Security, and Automation.";
        break;
      case "skills":
        response = "CORE: Python, C++, OpenFlow, Wireshark, Mininet, Linux (Ubuntu), TCP/IP.";
        break;
      case "projects":
        response = "PROJECTS:\n- Hybrid P2P Chat\n- Green Tree Platform\n- SDN Firewall & Router\n- TCP/IP Diagnostics\n- Blockchain Ledger\n- IoT Remote Vehicle\n- Secure Portfolio";
        break;
      case "github":
        response = "Opening GitHub profile...";
        window.open("https://github.com/pradeepvuyyuru", "_blank");
        break;
      case "contact":
        response = "Opening mail client...";
        window.location.href = "mailto:pvuyyuru022@gmail.com";
        break;
      case "sudo":
        response = "USER NOT IN SUDOERS FILE. THIS INCIDENT WILL BE REPORTED.";
        break;
      case "easteregg":
        // THE REVEAL
        response = ">> DECRYPTING SEQUENCE... SUCCESS.\n>> EXECUTE ON KEYBOARD: ↑ ↑ ↓ ↓ ← → ← → B A";
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "":
        return;
      default:
        response = `Command not found: ${cmd}. Type 'help'.`;
    }

    setHistory((prev) => [...prev, `user@pv-portfolio:~$ ${input}`, response as string]);
    setInput("");
  };

  return (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full max-w-4xl mx-auto border border-gray-800 bg-black/90 rounded-lg overflow-hidden font-mono text-sm shadow-2xl shadow-green-900/10 mb-20 cursor-text"
        onClick={() => inputRef.current?.focus()} 
    >
      {/* Terminal Header */}
      <div className="bg-gray-900 px-4 py-2 flex gap-2 border-b border-gray-800 items-center">
        <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
        </div>
        <div className="ml-4 text-xs text-gray-500">user@pradeep-vuyyuru: ~</div>
      </div>

      {/* Terminal Body */}
      <div 
        ref={scrollRef}
        className="p-6 h-64 overflow-y-auto custom-scrollbar space-y-2 text-gray-300 scroll-smooth"
      >
        {history.map((line, i) => (
          <div key={i} className={`whitespace-pre-wrap break-words ${line.includes("EXECUTE ON KEYBOARD") ? "text-green-400 font-bold" : ""}`}>
            {line}
          </div>
        ))}
        
        <form onSubmit={handleCommand} className="flex gap-2 text-green-500">
          <span className="shrink-0">user@pv-portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-gray-100 placeholder-gray-600"
            autoComplete="off"
          />
        </form>
      </div>
    </motion.div>
  );
}