"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React, { useRef } from "react";

interface ProjectProps {
  id: string;
  title: string;
  role: string;
  desc: string;
  tech: string[];
  onClick: () => void;
}

export default function ProjectCard({
  id,
  title,
  role,
  desc,
  tech,
  onClick,
}: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Mouse Physics for 3D Tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    x.set(clientX - left - width / 2);
    y.set(clientY - top - height / 2);
  }

  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  // Calculate rotation based on mouse position
  const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
  const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: 1.02 }}
      className="relative h-72 w-full cursor-pointer rounded-xl border border-gray-800 bg-gray-900/40 p-6 backdrop-blur-sm transition-all duration-300 hover:border-green-500/50 hover:shadow-2xl hover:shadow-green-900/20 group perspective-1000"
    >
      {/* Floating 3D Content Layer */}
      <div
        style={{ transform: "translateZ(30px)" }}
        className="relative z-10 flex flex-col h-full justify-between pointer-events-none"
      >
        {/* Header */}
        <div>
          <div className="flex justify-between items-start mb-4">
            <span className="font-mono text-[10px] text-green-500 tracking-widest border border-green-900 bg-green-900/10 px-2 py-1 rounded">
              CASE_ID: {id}
            </span>
            <span className="font-mono text-[10px] text-gray-500 uppercase tracking-wider">
              {role}
            </span>
          </div>
          
          <h3 className="text-2xl font-bold text-white group-hover:text-green-400 transition-colors mb-2">
            {title}
          </h3>
          
          <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
            {desc}
          </p>
        </div>

        {/* Tech Stack Footer */}
        <div className="flex flex-wrap gap-2 mt-4">
          {tech.slice(0, 3).map((t) => (
            <span
              key={t}
              className="text-[10px] font-mono text-gray-400 bg-black/50 border border-gray-800 px-2 py-1 rounded shadow-sm"
            >
              {t}
            </span>
          ))}
          {tech.length > 3 && (
            <span className="text-[10px] font-mono text-gray-500 px-2 py-1">
              +{tech.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Cyber Grid Background Effect (Inside the card) */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] rounded-xl" />
      
      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-green-500/0 via-green-500/0 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}