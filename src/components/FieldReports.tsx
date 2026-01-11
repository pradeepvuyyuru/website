"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReportModal from "./ReportModal"; // Import the new modal component

const reports = [
  {
    id: "REP-2025-001",
    title: "TCP Congestion Control Analysis",
    date: "Aug 15, 2025",
    category: "Network Forensics",
    summary: "A deep-dive comparative analysis of TCP Reno vs. Tahoe in lossy environments. Discovered that Reno recovers 40% faster due to Fast Recovery mechanisms, preventing full CWND reset.",
    link: "#", // You can link this to a Medium article or a PDF later
    analysis: "The experiment was conducted using Mininet to simulate a network with two hosts and a single router with a bottleneck link. iPerf was used to generate TCP traffic. By introducing packet loss on the bottleneck link, we could observe the congestion window (cwnd) of both Tahoe and Reno variants. Tahoe's aggressive approach of resetting the cwnd to 1 MSS on any loss event resulted in significant throughput degradation. In contrast, Reno's Fast Recovery mechanism, which only halves the cwnd on triple duplicate ACKs, allowed for a much quicker recovery of network bandwidth."
  },
  {
    id: "REP-2025-002",
    title: "SDN Controller Penetration Test",
    date: "Dec 02, 2025",
    category: "Vulnerability Assessment",
    summary: "Documenting the successful bypass of a stateless firewall rule set using IP spoofing, and the subsequent implementation of stateful tracking in POX to mitigate the vector.",
    link: "#",
    analysis: "The initial firewall was implemented as a simple POX component that installed flow rules to block traffic based on source IP and TCP port. By spoofing a source IP address that was allowed by the firewall rules, we were able to send malicious payloads to a protected host. The mitigation involved modifying the POX controller to maintain a state table of active TCP connections. New TCP connections are only allowed if they begin with a proper three-way handshake. This stateful inspection prevents unauthorized access from spoofed IP addresses."
  }
];

export default function FieldReports() {
  const [selectedReport, setSelectedReport] = useState<any | null>(null);

  return (
    <div className="w-full max-w-6xl mx-auto mb-32">
      <div className="flex items-center gap-4 mb-8">
        <h3 className="text-xl font-mono uppercase tracking-widest text-gray-400">
          Field_Reports // Case Studies
        </h3>
        <div className="h-px flex-1 bg-gray-800" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <motion.div
            key={report.id}
            whileHover={{ y: -5 }}
            className="group border border-gray-800 bg-gray-900/20 p-6 hover:border-green-500/50 transition-colors h-full relative overflow-hidden flex flex-col"
          >
            <div className="flex-grow">
              {/* Top Badge */}
              <div className="flex justify-between items-start mb-4">
                 <span className="text-[10px] font-mono text-green-500 bg-green-900/20 px-2 py-1 rounded border border-green-900/50">
                   {report.id}
                 </span>
                 <span className="text-[10px] font-mono text-gray-500 uppercase">
                   {report.date}
                 </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                {report.title}
              </h3>
              
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                {report.summary}
              </p>
            </div>

            <button onClick={() => setSelectedReport(report)} className="flex items-center gap-2 text-xs font-mono text-green-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0 duration-300 mt-auto">
               <span>Read Full Analysis</span>
               <span>→</span>
            </button>
            
            {/* Corner Accent */}
            <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-t-transparent border-r-[40px] border-r-gray-800 group-hover:border-r-green-900/50 transition-colors" />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedReport && (
          <ReportModal 
            isOpen={!!selectedReport}
            close={() => setSelectedReport(null)}
            data={selectedReport}
          />
        )}
      </AnimatePresence>
    </div>
  );
}