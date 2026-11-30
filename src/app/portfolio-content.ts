export type PortfolioProfile = {
  name: string;
  email: string;
  linkedin: string;
  github: string;
  location: string;
  intro: string;
  bio: string;
};

export type PortfolioProject = {
  id: "pki" | "cloud" | "sdn" | "tcp";
  title: string;
  category: string;
  date: string;
  summary: string;
  description: string;
  details: string[];
  stack: string[];
  outcome: string;
};

export type PortfolioExperience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
};

export type PortfolioEducation = {
  school: string;
  degree: string;
  period: string;
  coursework: string[];
};

export type PortfolioSkillGroup = {
  title: string;
  items: string[];
};

export const portfolioProfile: PortfolioProfile = {
  name: "Pradeep Vuyyuru",
  email: "pvuyyuru022@gmail.com",
  linkedin: "https://www.linkedin.com/in/pradeepvuyyuru/",
  github: "https://github.com/pradeepvuyyuru",
  location: "California",
  intro: "Software engineering, with security in mind.",
  bio: "I’m pursuing an M.S. in Software Engineering with a cybersecurity focus at San José State University. My work spans cloud infrastructure, network security, and the software that connects them.",
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "pki",
    title: "PKI & HTTPS Hardening",
    category: "Application security",
    date: "November 2026",
    summary: "A certificate chain and test suite for verifying HTTPS trust.",
    description:
      "Built a multi-tier public key infrastructure with OpenSSL and configured HTTPS for Apache Tomcat. The project pairs certificate provisioning with automated checks for the failure cases that matter: untrusted roots, revoked certificates, and mismatched hostnames.",
    details: [
      "Created a 4096-bit root CA, an intermediate signing CA, and a 2048-bit server certificate with subject alternative names.",
      "Packaged credentials in a password-protected PKCS12 keystore and implemented certificate revocation list lifecycle validation.",
      "Automated 9 end-to-end Python tests to verify TLS 1.2/1.3 enforcement and rejection of invalid certificate chains.",
    ],
    stack: ["OpenSSL", "Apache Tomcat", "Python", "TLS 1.3"],
    outcome: "9 automated verification tests",
  },
  {
    id: "cloud",
    title: "Cloud & Infrastructure Security",
    category: "Cloud infrastructure",
    date: "Fall 2026",
    summary:
      "Containerized services, repeatable provisioning, and narrowly scoped access.",
    description:
      "Deployed NGINX microservices on AWS ECS Fargate and automated Ubuntu server configuration with Ansible. The work connects infrastructure setup with least-privilege access, centralized logging, and vulnerability review.",
    details: [
      "Deployed containers within isolated VPC subnets and security groups, with least-privilege IAM execution roles and CloudWatch logs.",
      "Used modular Ansible playbooks and Jinja templates to provision, configure, and cleanly tear down multiple Ubuntu hosts over SSH.",
      "Performed SBOM vulnerability scanning, risk-based patch triage, JWT validation, and CI/CD pipeline IAM permission scoping.",
    ],
    stack: ["AWS ECS Fargate", "Docker", "Ansible", "Jenkins"],
    outcome: "Least-privilege infrastructure",
  },
  {
    id: "sdn",
    title: "SDN Firewall & Router",
    category: "Network security",
    date: "November–December 2025",
    summary:
      "Stateful traffic filtering and routing in a software-defined network.",
    description:
      "Implemented a firewall and Layer 3 router using the POX SDN controller. Custom Mininet topologies provided a controlled environment for inspecting traffic and validating policy enforcement against spoofed packets and unauthorized port scans.",
    details: [
      "Applied OpenFlow rules to Layer 2–4 headers, filtering traffic by MAC address, IP range, and TCP/UDP port.",
      "Implemented dynamic IP forwarding, ARP handling, and ICMP processing in the Layer 3 router.",
      "Validated stateful security policies against spoofed traffic and unauthorized port scans in Mininet.",
    ],
    stack: ["Python", "OpenFlow", "Mininet", "POX"],
    outcome: "Stateful policy enforcement",
  },
  {
    id: "tcp",
    title: "TCP/IP Protocol Analysis",
    category: "Network diagnostics",
    date: "July–August 2025",
    summary:
      "Following packets to understand connection behavior and network paths.",
    description:
      "Used Wireshark to inspect TCP handshakes, retransmissions, and anomalous traffic. Built a Python traceroute utility and compared congestion-control behavior under simulated packet loss.",
    details: [
      "Analyzed three-way handshakes, retransmission events, and anomalous patterns through deep-packet inspection.",
      "Parsed raw ICMP TTL-expiry messages in a custom Python traceroute utility to map end-to-end network paths.",
      "Benchmarked TCP Reno and Tahoe over simulated lossy links using iPerf.",
    ],
    stack: ["Wireshark", "iPerf", "Python", "Linux"],
    outcome: "Packet-level diagnostics",
  },
];

export const portfolioExperience: PortfolioExperience[] = [
  {
    company: "Jiva Health",
    role: "Information Technology Support Specialist",
    period: "June–September 2025",
    location: "Walnut Creek, CA",
    summary:
      "Supported and secured infrastructure across multiple clinic locations, with a focus on protecting patient data and improving day-to-day operations.",
    highlights: [
      "Hardened and monitored servers with next-generation firewalls, antivirus protocols, and IDS/IPS rules.",
      "Implemented AES-256 encryption at rest and TLS 1.3 in transit across clinic endpoints.",
      "Automated 5+ data-transfer workflows with Power Automate, reducing handling errors by 25% and saving approximately 3 hours per week.",
    ],
  },
  {
    company: "GreenTree Capital and Asset Management",
    role: "Software Development Intern",
    period: "June–September 2024",
    location: "Wilmette, IL",
    summary:
      "Built secure integrations and improved the React interface for a crowdsourcing platform used by more than 50 people.",
    highlights: [
      "Designed OAuth 2.0-authenticated REST APIs connecting the platform with cloud-hosted Microsoft SharePoint.",
      "Reduced manual data synchronization time by approximately 40%.",
      "Refactored authentication flows, JWT-based session management, and navigation in React.",
    ],
  },
];

export const portfolioEducation: PortfolioEducation[] = [
  {
    school: "San José State University",
    degree: "M.S. Software Engineering · Cybersecurity",
    period: "Expected May 2028",
    coursework: [
      "Enterprise Software Platforms",
      "Cloud Technologies",
      "Software Systems Engineering",
    ],
  },
  {
    school: "University of California, Santa Cruz",
    degree: "B.S. Computer Science",
    period: "Graduated June 2026",
    coursework: [
      "Computer Networks",
      "Network Programming",
      "Computer Architecture",
      "Data Structures & Algorithms",
    ],
  },
];

export const portfolioSkills: PortfolioSkillGroup[] = [
  {
    title: "Security",
    items: [
      "PKI / SSL / TLS",
      "CRL validation",
      "IDS/IPS",
      "Stateful firewalls",
      "SBOM scanning",
      "Penetration testing",
      "OAuth 2.0 / JWT",
      "HIPAA compliance",
    ],
  },
  {
    title: "Cloud & infrastructure",
    items: [
      "AWS ECS Fargate",
      "IAM",
      "VPC",
      "CloudWatch",
      "Docker",
      "Linux / Ubuntu",
      "Apache Tomcat",
    ],
  },
  {
    title: "Networking",
    items: [
      "TCP/IP",
      "DNS",
      "ARP / ICMP",
      "Routing & switching",
      "OpenFlow / Mininet",
      "Wireshark",
      "tcpdump",
    ],
  },
  {
    title: "Automation & development",
    items: [
      "Python",
      "Ansible",
      "Bash",
      "Jenkins",
      "Power Automate",
      "SQL",
      "C++",
      "Java",
      "React",
    ],
  },
];
