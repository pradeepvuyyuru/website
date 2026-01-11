"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrambleText from "../components/ScrambleText";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import Terminal from "../components/Terminal";
import SkillMatrix from "../components/SkillMatrix";
import ContactForm from "../components/ContactForm";
import ExperienceTimeline from "../components/ExperienceTimeline";
import Navbar from "../components/Navbar"; 
import CodeVault from "../components/CodeVault"; 
import MatrixRain from "../components/MatrixRain";
import ResumeButton from "../components/ResumeButton"; // NEW IMPORT
import FieldReports from "../components/FieldReports"; // NEW IMPORT

// --- DATA ---
const featuredProjects = [
  {
    id: "01",
    title: "Hybrid P2P Chat",
    role: "System Architect",
    desc: "Architected a custom application-layer protocol using Raw TCP Sockets and I/O Multiplexing.",
    fullDesc: "Architected a custom application-layer protocol using TCP Sockets and I/O Multiplexing (select) to handle non-blocking, real-time peer-to-peer messaging. Implemented a multi-threaded Rendezvous Server for peer discovery and a direct P2P data plane, reducing server overhead and improving connection speed. Developed a Client State Machine (IDLE, WAIT, CHAT) to enforce protocol logic.",
    tech: ["Python", "Raw TCP Sockets", "Threading", "I/O Multiplexing", "Linux"],
    stats: "Zero-Latency P2P",
    category: "cyber"
  },
  {
    id: "05",
    title: "Green Tree Platform",
    role: "Full Stack Engineer",
    desc: "Developed secure RESTful APIs and enhanced UI/UX for a financial crowdsourcing platform.",
    fullDesc: "Led front-end enhancements for a Crowd Sourcing Platform using React.js. Developed secure RESTful APIs to facilitate authenticated communication between the platform and Microsoft SharePoint. Built Power BI reports to monitor data flow and system health.",
    tech: ["React.js", "RESTful APIs", "SharePoint", "Power BI"],
    stats: "100+ Active Users",
    category: "swe"
  }
];

const cyberProjects = [
  {
    id: "02",
    title: "SDN Firewall & Router",
    role: "Network Engineer",
    desc: "Engineered a stateful Firewall using OpenFlow logic to enforce security policies on Layer 2-4 headers.",
    fullDesc: "Engineered a stateful Firewall using OpenFlow logic to enforce security policies by inspecting Layer 2-4 packet headers and filtering traffic based on MAC, IP, and TCP/UDP ports. Designed a Layer 3 Router using the POX SDN controller, programming dynamic IP forwarding and ARP handling logic. Validated security integrity by performing penetration tests on custom network topologies.",
    tech: ["Python", "OpenFlow", "Mininet", "POX", "Wireshark"],
    stats: "Penetration Tested"
  },
  {
    id: "03",
    title: "TCP/IP Diagnostics",
    role: "Network Analyst",
    desc: "Deep-packet analysis and Congestion Control evaluation using Wireshark.",
    fullDesc: "Conducted deep-packet analysis of TCP connections using Wireshark to dissect 3-way handshakes and retransmission mechanisms for anomaly detection. Evaluated TCP Congestion Control algorithms (Reno vs. Tahoe) in simulated lossy environments. Built a custom Python-based Traceroute utility.",
    tech: ["Wireshark", "iPerf", "Python", "ICMP/TCP"],
    stats: "Traffic Opt."
  },
  {
    id: "07",
    title: "Blockchain Ledger",
    role: "Developer Lead",
    desc: "Led development of blockchain applications focusing on decentralized data integrity.",
    fullDesc: "Led a team at DVC Developers to build blockchain applications using Python and C++. Focused on understanding decentralized ledgers and immutable data structures to ensure data integrity against tampering.",
    tech: ["Python", "C++", "Blockchain", "Cryptography"],
    stats: "Immutable Data"
  }
];

const sweProjects = [
  {
    id: "06",
    title: "IoT Remote Vehicle",
    role: "Hardware Engineer",
    desc: "Built a remote-controlled car using Python and Raspberry Pi with circuit integration.",
    fullDesc: "Designed and built a remote-controlled vehicle using Raspberry Pi. Wrote Python scripts to interface with GPIO pins and control motor drivers. Implemented secure remote control protocols for hardware actuation.",
    tech: ["Python", "Raspberry Pi", "Hardware", "GPIO"],
    stats: "Hardware Integrated"
  },
  {
    id: "08",
    title: "Secure Portfolio",
    role: "Frontend Developer",
    desc: "A Next.js portfolio featuring CLI simulation and cryptographic animations.",
    fullDesc: "Designed a high-performance portfolio using Next.js and Tailwind CSS. Implemented a simulated terminal interface, 3D tilt effects for project cards, and cryptographic scramble animations to reflect a cybersecurity identity.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    stats: "High Performance"
  }
];

export default function Home() {
  const [isHacked, setIsHacked] = useState(false);
  const [showMatrix, setShowMatrix] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  // KONAMI CODE LOGIC
  useEffect(() => {
    const konamiCode = [
      "ArrowUp", "ArrowUp", 
      "ArrowDown", "ArrowDown", 
      "ArrowLeft", "ArrowRight", 
      "ArrowLeft", "ArrowRight", 
      "b", "a"
    ];
    let cursor = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[cursor]) {
        cursor++;
        if (cursor === konamiCode.length) {
          setShowMatrix(prev => !prev); 
          cursor = 0;
        }
      } else {
        cursor = 0;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isHacked) {
      const timer = setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
      }, 10);
      return () => clearTimeout(timer);
    }
  }, [isHacked]);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-green-500/30 overflow-x-hidden relative">
      
      {/* EASTER EGG: Matrix Rain Overlay */}
      {showMatrix && <MatrixRain />}

      <AnimatePresence mode="wait">
        {!isHacked ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(15px)" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center h-screen space-y-8 relative z-50"
          >
            <div className="text-center space-y-2">
              <p className="text-green-500 font-mono text-xs tracking-[0.3em] uppercase opacity-50">
                System Authorization Required
              </p>
              <h1 className="text-4xl md:text-7xl font-bold tracking-tighter">
                <ScrambleText text="PRADEEP VUYYURU" />
              </h1>
            </div>

            <button
              onClick={() => setIsHacked(true)}
              className="group relative px-8 py-3 overflow-hidden border border-green-500/50 text-green-500 font-mono text-sm transition-all hover:border-green-400 cursor-pointer"
            >
              <div className="absolute inset-0 w-0 bg-green-500 transition-all duration-[400ms] ease-out group-hover:w-full" />
              <span className="relative group-hover:text-black transition-colors duration-300">
                [ INITIALIZE_BYPASS ]
              </span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative max-w-6xl mx-auto px-6 py-20 lg:py-32"
          >
            <Navbar />
            <div className="fixed inset-0 pointer-events-none z-[-1] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-900/10 via-black to-black" />

            {/* Hero */}
            <header className="mb-32 mt-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="inline-block mb-4 border border-green-500/30 bg-green-500/5 px-3 py-1 rounded-full">
                  <span className="text-green-500 font-mono text-xs tracking-wider uppercase">
                    OPEN FOR WORK 2026
                  </span>
                </div>
                <h1 className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter leading-[0.9]">
                  Decrypting Protocols. <br />
                  <span className="text-gray-600">Engineering Security.</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed border-l border-gray-800 pl-6 ml-1 mb-8">
                  Computer Science Student at <span className="text-white font-bold">UC Santa Cruz</span>. 
                  Turning theoretical vulnerabilities into practical defenses through <span className="text-green-500">Network Automation</span>, 
                  <span className="text-green-500"> Packet Analysis</span>, and <span className="text-green-500">Full-Stack Development</span>.
                </p>

                {/* NEW RESUME BUTTON */}
                <div className="flex gap-4 items-center">
                  <ResumeButton />
                  <p className="text-[10px] text-gray-700 font-mono uppercase tracking-widest mt-1">
                    HINT: Type "easteregg" in the Terminal...
                  </p>
                </div>
              </motion.div>
            </header>

            {/* Experience */}
            <section id="experience" className="scroll-mt-32">
                <ExperienceTimeline />
            </section>

            {/* Featured */}
            <section id="projects" className="mb-24 scroll-mt-32">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                <h3 className="text-xl font-mono uppercase tracking-widest text-white">
                  Clearance: Top_Secret // Featured
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {featuredProjects.map((p) => (
                   <ProjectCard key={p.id} {...p} onClick={() => setSelectedProject(p)} />
                ))}
              </div>
            </section>

            {/* Cyber Projects */}
            <section className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h3 className="text-sm font-mono uppercase tracking-widest text-gray-500">
                  // Cybersecurity Operations
                </h3>
                <div className="h-px flex-1 bg-gray-900" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cyberProjects.map((p) => (
                  <ProjectCard key={p.id} {...p} onClick={() => setSelectedProject(p)} />
                ))}
              </div>
            </section>

            {/* SWE Projects */}
            <section className="mb-32">
              <div className="flex items-center gap-4 mb-8">
                <h3 className="text-sm font-mono uppercase tracking-widest text-gray-500">
                  // Software Engineering & Labs
                </h3>
                <div className="h-px flex-1 bg-gray-900" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {sweProjects.map((p) => (
                   <ProjectCard key={p.id} {...p} onClick={() => setSelectedProject(p)} />
                 ))}
              </div>
            </section>

            {/* Code Vault */}
            <section className="mb-32">
              <CodeVault />
            </section>

            {/* NEW: Field Reports */}
            <section className="mb-32">
              <FieldReports />
            </section>

            {/* Skills */}
            <section id="skills" className="mb-32 scroll-mt-32">
              <SkillMatrix />
            </section>

            {/* Terminal */}
            <section id="terminal" className="mb-8 scroll-mt-32">
                 <div className="mb-8 text-center">
                    <h3 className="text-lg font-mono text-green-500 mb-2">
                        {">"} SYSTEM_TERMINAL
                    </h3>
                    <p className="text-gray-500 text-sm">
                        Execute commands to verify credentials.
                    </p>
                 </div>
                 <Terminal />
            </section>

            {/* Contact */}
            <section id="contact" className="scroll-mt-32">
                <ContactForm />
            </section>

            {/* Footer */}
            <footer className="pt-20 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-8 text-gray-600 pb-12">
              <div className="font-mono text-xs uppercase tracking-widest">
                © 2025 Pradeep Vuyyuru // All Systems Operational
              </div>
              <div className="flex gap-8 font-mono text-xs uppercase tracking-widest">
                <a href="mailto:pvuyyuru022@gmail.com" className="hover:text-green-500 transition-colors">Email</a>
                <a href="https://linkedin.com/in/pradeepvuyyuru" target="_blank" className="hover:text-green-500 transition-colors">LinkedIn</a>
                <a href="#" className="hover:text-green-500 transition-colors">GitHub</a>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            isOpen={!!selectedProject} 
            close={() => setSelectedProject(null)} 
            data={selectedProject} 
          />
        )}
      </AnimatePresence>
    </main>
  );
}