"use client";

import { motion } from "framer-motion";

const history = [
  {
    role: "Information Technology Support Specialist",
    company: "Jiva Health",
    date: "June 2024 – Sept. 2024",
    location: "Walnut Creek, CA",
    desc: "Hardened and secured servers across multiple clinic locations, deploying firewalls and antivirus protocols to protect HIPAA-regulated healthcare data. Applied encryption protocols for data-at-rest and in-transit, ensuring 100% compliance with internal security baselines.",
    type: "work",
  },
  {
    role: "Software Development Intern",
    company: "Green Tree Capital",
    date: "June 2024 – Sept. 2024",
    location: "Wilmette, IL",
    desc: "Developed secure RESTful APIs to facilitate authenticated communication between a crowdsourcing platform and Microsoft SharePoint. Enhanced front-end UI/UX using React.js, focusing on secure user authentication workflows and improved navigation for 100+ platform users.",
    type: "work",
  },
  {
    role: "Software Engineering Intern",
    company: "CTI Accelerate",
    date: "June 2023 – Jan. 2024",
    location: "Pleasant Hill, CA",
    desc: "Collaborated with industry professionals to solve weekly coding challenges and optimize software performance. Gained insights into full-stack development best practices.",
    type: "work",
  },
  {
    role: "BS, Computer Science",
    company: "UC Santa Cruz",
    date: "Expected May 2026",
    location: "Santa Cruz, CA",
    // Removed GPA mention here
    desc: "Specializing in Network Security. Relevant Coursework: CSE 150 (Networks), CSE 130 (Systems).",
    type: "edu",
  },
];

export default function ExperienceTimeline() {
  return (
    <div className="w-full max-w-4xl mx-auto mb-32">
       <div className="flex items-center gap-4 mb-12">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gray-800" />
        <h3 className="text-xl font-mono uppercase tracking-widest text-gray-400">
          Career_Trajectory // Professional Experience
        </h3>
        <div className="h-px flex-1 bg-gradient-to-r from-gray-800 to-transparent" />
      </div>

      <div className="relative border-l border-gray-800 ml-3 md:ml-6 space-y-12">
        {history.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className="relative pl-8 md:pl-12"
          >
            {/* Timeline Dot */}
            <div className={`absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full border ${item.type === 'work' ? 'bg-green-500 border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-gray-600 border-gray-600 bg-black'}`} />
            
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-1">
              <h4 className="text-lg font-bold text-white">
                {item.role} <span className="text-green-500">@ {item.company}</span>
              </h4>
              <span className="font-mono text-xs text-gray-500 uppercase tracking-widest">{item.date}</span>
            </div>
            <div className="mb-2 text-xs font-mono text-gray-600 uppercase tracking-wider">{item.location}</div>
            
            <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}