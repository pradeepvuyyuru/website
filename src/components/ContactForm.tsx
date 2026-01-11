"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "encrypting" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("encrypting");

    const templateParams = {
        name: formRef.current?.user_name.value,
        email: formRef.current?.user_email.value,
        message: formRef.current?.message.value,
        subject: "[SECURE TRANSMISSION] New Message from Portfolio",
    };

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(templateParams),
      });

      if (!response.ok) {
        throw new Error('Failed to send email');
      }

      setStatus("sent");
      if (formRef.current) formRef.current.reset();

      setTimeout(() => setStatus("idle"), 3000);
      
    } catch (error) {
      console.error("FAILED...", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-20 mb-32">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-green-900" />
        <h3 className="text-xl font-mono uppercase tracking-widest text-gray-400">
          Establish_Uplink // Contact
        </h3>
        <div className="h-px flex-1 bg-gradient-to-r from-green-900 to-transparent" />
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-500 uppercase">Identity (Name)</label>
            <input 
              name="user_name" // Required for EmailJS
              required
              type="text" 
              className="w-full bg-gray-900/30 border border-gray-800 p-3 text-sm text-green-500 font-mono focus:border-green-500/50 outline-none transition-colors rounded"
              placeholder="Guest_User"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-500 uppercase">Frequency (Email)</label>
            <input 
              name="user_email" // Required for EmailJS
              required
              type="email" 
              className="w-full bg-gray-900/30 border border-gray-800 p-3 text-sm text-green-500 font-mono focus:border-green-500/50 outline-none transition-colors rounded"
              placeholder="user@example.com"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-xs font-mono text-gray-500 uppercase">Transmission (Message)</label>
          <textarea 
            name="message" // Required for EmailJS
            required
            rows={4}
            className="w-full bg-gray-900/30 border border-gray-800 p-3 text-sm text-green-500 font-mono focus:border-green-500/50 outline-none transition-colors rounded resize-none"
            placeholder="Initiating handshake protocol..."
          />
        </div>

        <button
          disabled={status !== "idle"}
          className={`w-full py-4 border font-mono uppercase tracking-widest text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden ${
             status === "error" 
             ? "border-red-500/30 bg-red-500/5 text-red-500" 
             : "border-green-500/30 bg-green-500/5 hover:bg-green-500/10 text-green-500"
          }`}
        >
          {status === "idle" && <span className="relative z-10">[ ENCRYPT_AND_SEND ]</span>}
          {status === "encrypting" && <span className="relative z-10 animate-pulse">ENCRYPTING DATA PACKETS...</span>}
          {status === "sent" && <span className="relative z-10 text-white">TRANSMISSION COMPLETE</span>}
          {status === "error" && <span className="relative z-10 text-red-400">TRANSMISSION FAILED</span>}
          
          {/* Background fill effect */}
          {status === "encrypting" && (
            <motion.div 
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 bg-green-500/20"
            />
          )}
        </button>
      </form>
    </div>
  );
}