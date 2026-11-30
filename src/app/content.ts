export const featuredProjects = [
  {
    id: "01",
    title: "Hybrid P2P Chat",
    role: "System Architect",
    desc: "Architected a custom application-layer protocol using Raw TCP Sockets and I/O Multiplexing.",
    fullDesc: "Architected a custom application-layer protocol using TCP Sockets and I/O Multiplexing (select) to handle non-blocking, real-time peer-to-peer messaging. Implemented a multi-threaded Rendezvous Server for peer discovery and a direct P2P data plane, reducing server overhead and improving connection speed. Developed a Client State Machine (IDLE, WAIT, CHAT) to enforce protocol logic.",
    tech: ["Python", "Raw TCP Sockets", "Threading", "I/O Multiplexing", "Linux"],
    stats: "Direct peer connections",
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

export const systemsProjects = [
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

export const softwareProjects = [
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
    title: "Personal Portfolio",
    role: "Frontend Developer",
    desc: "A considered digital home for my work, built with Next.js and fluid motion.",
    fullDesc: "Designed and developed a responsive portfolio using Next.js, TypeScript, and Tailwind CSS, with accessible interactions and animation using Framer Motion.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    stats: "High Performance"
  }
];


export type Project = (typeof featuredProjects)[number] | (typeof systemsProjects)[number];

export const reports = [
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


export const profile = {
  name: "Pradeep Vuyyuru",
  email: "pvuyyuru022@gmail.com",
  education: "M.S. Software Engineering · San José State University",
  undergraduate: "B.S. Computer Science · UC Santa Cruz",
  certification: "CompTIA Security+ · In progress",
  focus: ["Cloud security", "AI security", "Reliable systems"],
};

export const journey = [
  { label: "The next chapter", period: "NOW", place: "San José State University", role: "M.S. in Software Engineering", description: "After completing my computer science degree at UC Santa Cruz, I’m continuing with a master’s in software engineering. I’m working toward Security+ and exploring a career in cybersecurity, with a particular interest in cloud and AI security.", tags: ["Graduate study", "Security+ in progress", "AI & cloud security"], accent: "#F3722C" },
  { label: "The foundation", period: "UNDERGRADUATE", place: "UC Santa Cruz", role: "B.S. in Computer Science · Completed", description: "My undergraduate work gave me a foundation in computer science, systems, and networks. Building peer-to-peer applications and working with software-defined networks shaped how I think about the connections between software and infrastructure.", tags: ["Computer science", "Networks", "Systems"], accent: "#277DA1" },
  { label: "Real-world infrastructure", period: "JUN — SEP 2024", place: "Jiva Health", role: "Information Technology Support Specialist", description: "Supported infrastructure across multiple clinics, deploying firewalls, antivirus protection, and encryption for healthcare systems. Working with healthcare infrastructure brought the importance of reliability and careful security practices into focus.", tags: ["Infrastructure", "Healthcare systems", "Security"], accent: "#43AA8B" },
  { label: "Building for people", period: "JUN — SEP 2024", place: "Green Tree Capital", role: "Software Development Intern", description: "Built authenticated REST APIs connecting a crowdsourcing platform with Microsoft SharePoint. Improved the React interface and navigation for a platform serving more than 100 users, and built Power BI reports to monitor data flow.", tags: ["React", "REST APIs", "Power BI"], accent: "#90BE6D" },
  { label: "Learning by doing", period: "JUN 2023 — JAN 2024", place: "CTI Accelerate", role: "Software Engineering Intern", description: "Collaborated with industry professionals on weekly coding challenges, software performance, and full-stack development practices. An early opportunity to learn from other engineers and turn ideas into working software.", tags: ["Software engineering", "Problem solving", "Collaboration"], accent: "#577590" },
];
