"use client";
import { useEffect, useState } from "react";

const chars = "!@#$%^&*()_+[]{};:,.<>/?1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default function ScrambleText({ text }: { text: string }) {
  const [display, setDisplay] = useState(text); // Initialize with actual text
  const [mounted, setMounted] = useState(false); // Track if we are on the client

  useEffect(() => {
    setMounted(true);
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);

    return () => clearInterval(interval);
  }, [text]);

  // If we are still on the server, just return the plain text
  if (!mounted) return <span>{text}</span>;

  return <span className="font-mono">{display}</span>;
}