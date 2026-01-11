"use client";

import { motion } from "framer-motion";

const skills = [
  {
    category: "Network Security",
    items: [
      { name: "Stateful Firewalls (OpenFlow)", level: 90 },
      { name: "TCP/IP & Packet Analysis", level: 95 },
      { name: "SSL/TLS Encryption", level: 85 },
      { name: "Penetration Testing", level: 75 },
    ],
  },
  {
    category: "System Engineering",
    items: [
      { name: "Linux (Ubuntu) / Bash", level: 90 },
      { name: "Python Automation", level: 95 },
      { name: "Mininet / Virtualization", level: 85 },
      { name: "Wireshark Diagnostics", level: 90 },
    ],
  },
  {
    category: "Full Stack Development",
    items: [
      { name: "React.js / Next.js", level: 80 },
      { name: "RESTful APIs", level: 85 },
      { name: "C++ / Memory Management", level: 70 },
      { name: "SQL / Database", level: 75 },
    ],
  },
];

export default function SkillMatrix() {
  return (
    <div className="w-full max-w-5xl mx-auto border border-gray-800 bg-gray-900/20 rounded-xl overflow-hidden p-8 backdrop-blur-sm">
      <div className="flex items-center gap-4 mb-8 border-b border-gray-800 pb-4">
        <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
        <h3 className="text-xl font-mono uppercase tracking-widest text-gray-400">
          System_Diagnostics // Skill Matrix
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skills.map((group, i) => (
          <div key={group.category} className="space-y-6">
            <h4 className="text-green-500 font-mono text-sm uppercase tracking-wider border-l-2 border-green-500 pl-3">
              {group.category}
            </h4>
            <div className="space-y-4">
              {group.items.map((skill, j) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono text-gray-500">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.2 + j * 0.1 }}
                      className="h-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}