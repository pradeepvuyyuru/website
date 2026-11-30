"use client";

import Image from "next/image";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  portfolioProfile as profile,
  portfolioProjects as projects,
  portfolioExperience as experience,
  portfolioEducation as education,
  portfolioSkills as skills,
  type PortfolioProject,
} from "../app/portfolio-content";

type IconName =
  | "plus"
  | "minus"
  | "download"
  | "copy"
  | "check"
  | "mail"
  | "github"
  | "linkedin";
function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    download: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4" />
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="12" height="13" rx="2" />
        <path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    github: (
      <>
        <path d="M9 19c-4 1-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 3.3-.4 6.5-1.6 6.5-7A5.5 5.5 0 0 0 19.5 5a5 5 0 0 0-.1-3s-1.2-.4-3.8 1.4a13 13 0 0 0-7.2 0C5.8 1.6 4.6 2 4.6 2a5 5 0 0 0-.1 3A5.5 5.5 0 0 0 3 8.5c0 5.4 3.2 6.6 6.5 7-.6.6-.6 1.2-.5 2V21" />
      </>
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7 10v7m0-10v.01M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
      </>
    ),
  };
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function ProjectVisual({ kind }: { kind: "pki" | "cloud" }) {
  if (kind === "pki")
    return (
      <div className="project-visual visual-pki" aria-hidden="true">
        <div className="diagram-caption">Certificate chain</div>
        <div className="trust-chain">
          <div className="certificate certificate-root">
            <span className="certificate-symbol">✳</span>
            <div>
              <strong>Root authority</strong>
              <span>RSA 4096</span>
            </div>
            <span className="certificate-seal" />
          </div>
          <div className="chain-connector">
            <span />
          </div>
          <div className="certificate certificate-intermediate">
            <span className="certificate-symbol">⌘</span>
            <div>
              <strong>Intermediate CA</strong>
              <span>Signing authority</span>
            </div>
            <span className="certificate-seal" />
          </div>
          <div className="chain-connector">
            <span />
          </div>
          <div className="certificate certificate-server">
            <span className="certificate-symbol">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="5" y="10" width="14" height="11" rx="2" />
                <path d="M8 10V6a4 4 0 0 1 8 0v4m-4 4v3" />
              </svg>
            </span>
            <div>
              <strong>Server certificate</strong>
              <span>TLS 1.2 / 1.3</span>
            </div>
            <span className="certificate-seal">
              <Icon name="check" />
            </span>
          </div>
        </div>
        <div className="diagram-footer">
          <span>Trust, verified at every layer.</span>
          <span>PKI / HTTPS</span>
        </div>
      </div>
    );
  return (
    <div className="project-visual visual-cloud" aria-hidden="true">
      <div className="diagram-caption">Infrastructure boundary</div>
      <div className="cloud-boundary">
        <div className="boundary-label">
          <span className="boundary-corner" />
          AWS / VPC
        </div>
        <div className="cloud-subnet">
          <span className="subnet-label">Isolated subnet</span>
          <div className="cloud-service">
            <div className="service-stack">
              <i />
              <i />
              <i />
            </div>
            <div>
              <strong>ECS Fargate</strong>
              <span>NGINX containers</span>
            </div>
          </div>
          <div className="cloud-service-rule" />
          <div className="cloud-policy">
            <span>IAM execution role</span>
            <strong>Least privilege</strong>
          </div>
        </div>
        <div className="cloud-log">
          <span className="log-connector" />
          <span>CloudWatch</span>
          <span className="log-bars">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <div className="diagram-footer">
        <span>Scoped access. Observable systems.</span>
        <span>AWS / ANSIBLE</span>
      </div>
    </div>
  );
}

function ProjectDisclosure({ project }: { project: PortfolioProject }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  return (
    <div className="project-disclosure">
      <button
        className="disclosure-button"
        aria-expanded={open}
        aria-controls={`details-${project.id}`}
        onClick={() => setOpen(!open)}
        aria-label={`${open ? "Close details" : "Project details"}: ${project.title}`}
      >
        <span>{open ? "Close details" : "Project details"}</span>
        <Icon name={open ? "minus" : "plus"} />
      </button>
      <div id={`details-${project.id}`}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: reduced ? 0 : 0.22,
                ease: [0.2, 0.7, 0.3, 1],
              }}
              className="disclosure-content"
            >
              <div className="disclosure-inner">
                <p>{project.description}</p>
                <ul>
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <div className="project-stack">{project.stack.join(" · ")}</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState("copied");
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setState("idle"), 2500);
    } catch {
      setState("error");
    }
  }
  return (
    <div className="copy-email">
      <button
        className="copy-button"
        onClick={copy}
        aria-label="Copy email address"
      >
        <Icon name={state === "copied" ? "check" : "copy"} />
      </button>
      <span className="copy-feedback" role="status">
        {state === "copied"
          ? "Email copied"
          : state === "error"
            ? "Select the email to copy it"
            : ""}
      </span>
    </div>
  );
}

const sections = ["work", "experience", "about"] as const;
function Navigation() {
  const [active, setActive] = useState("");
  useEffect(() => {
    let frame = 0;
    function updateActive() {
      if (window.scrollY < 100) {
        setActive("");
        return;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8
      ) {
        setActive("contact");
        return;
      }
      const current = [...sections, "contact"].reverse().find((id) => {
        const element = document.getElementById(id);
        return (
          element &&
          element.getBoundingClientRect().top <=
            Math.max(160, window.innerHeight * 0.32)
        );
      });
      setActive(current ?? "");
    }
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActive);
    }
    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-navigation">
          <a
            className="wordmark"
            href="#home"
            aria-label="Pradeep Vuyyuru, back to top"
          >
            Pradeep Vuyyuru<span className="wordmark-period">.</span>
          </a>
          <nav aria-label="Main navigation">
            {sections.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
              >
                {id[0].toUpperCase() + id.slice(1)}
              </a>
            ))}
            <a
              className="nav-contact"
              href="#contact"
              aria-current={active === "contact" ? "location" : undefined}
            >
              Contact
            </a>
          </nav>
        </div>
        <a
          className="resume-link"
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Résumé
          <Icon name="download" />
        </a>
      </div>
    </header>
  );
}

export default function Portfolio() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="home" className="portfolio">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navigation />
        <main id="main" tabIndex={-1}>
          <section
            id="intro"
            className="landscape-hero"
            aria-labelledby="intro-title"
          >
            <div className="landscape-media" aria-hidden="true">
              <Image
                src="/portfolio-landscape.webp"
                alt=""
                fill
                sizes="100vw"
                preload
              />
            </div>
            <div className="landscape-content page-width">
              <h1 id="intro-title">
                {profile.name}
                <br />
                <span>Software</span> &amp; security.
              </h1>
              <p className="landscape-intro">
                I’m a graduate student at San José State working on cloud
                infrastructure, networks, and the software that keeps them
                secure.
              </p>
              <a className="primary-button landscape-cta" href="#work">
                Explore my work
              </a>
            </div>
          </section>

          <section
            id="work"
            className="work-section page-width"
            aria-labelledby="work-title"
          >
            <div className="section-heading">
              <h2 id="work-title">Selected work</h2>
              <p>Security, from the network to the cloud.</p>
            </div>
            <div className="featured-projects">
              {projects.slice(0, 2).map((project) => (
                <article key={project.id} className="project-card">
                  <ProjectVisual kind={project.id as "pki" | "cloud"} />
                  <div className="project-copy">
                    <div className="project-meta">
                      <span>{project.category}</span>
                      <span>{project.date}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>
                    <p className="project-outcome">{project.outcome}</p>
                  </div>
                  <ProjectDisclosure project={project} />
                </article>
              ))}
            </div>
            <div className="network-projects">
              {projects.slice(2).map((project) => (
                <article className="network-project" key={project.id}>
                  <div className="network-project-meta">
                    <span className="small-label">{project.category}</span>
                    <span className="network-date">{project.date}</span>
                  </div>
                  <div className="network-project-content">
                    <h3>{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>
                    <div className="network-tools">
                      {project.stack.slice(0, 3).join(" / ")}
                    </div>
                    <ProjectDisclosure project={project} />
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            id="experience"
            className="experience-section page-width"
            aria-labelledby="experience-title"
          >
            <div className="section-heading">
              <h2 id="experience-title">Experience</h2>
              <p>Putting the theory to work.</p>
            </div>
            <div className="experience-list">
              {experience.map((item) => (
                <article key={item.company} className="experience-row">
                  <div className="experience-when">
                    <span>{item.period}</span>
                    <span>{item.location}</span>
                  </div>
                  <div className="experience-body">
                    <div className="company-heading">
                      <span className="company-mark" aria-hidden="true">
                        {item.company === "Jiva Health" ? "JH" : "GT"}
                      </span>
                      <h3>{item.company}</h3>
                    </div>
                    <p className="experience-role">{item.role}</p>
                    <p className="experience-summary">{item.summary}</p>
                    <ul>
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            id="about"
            className="about-section"
            aria-labelledby="about-title"
          >
            <div className="page-width">
              <div className="about-intro">
                <div>
                  <span className="small-label">A little background</span>
                  <h2 id="about-title">
                    Software is the foundation.
                    <br />
                    <span>Security is the focus.</span>
                  </h2>
                </div>
                <div className="about-copy">
                  <p>
                    I’m a computer science graduate from UC Santa Cruz, now
                    pursuing a master’s in Software Engineering with a
                    cybersecurity focus at San José State.
                  </p>
                  <p>
                    My work spans healthcare infrastructure, authenticated web
                    applications, and hands-on security projects. I’m interested
                    in how systems are built, how they connect, and where they
                    can fail.
                  </p>
                </div>
              </div>
              <div className="about-details">
                <div className="education">
                  <h3>Education</h3>
                  {education.map((item) => (
                    <article key={item.school}>
                      <h4>{item.school}</h4>
                      <p>{item.degree}</p>
                      <span>{item.period}</span>
                    </article>
                  ))}
                </div>
                <div className="skills">
                  <h3>Tools & capabilities</h3>
                  {skills.map((group) => (
                    <div className="skill-group" key={group.title}>
                      <h4>{group.title}</h4>
                      <p>{group.items.join(" · ")}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section
            id="contact"
            className="contact-section page-width"
            aria-labelledby="contact-title"
          >
            <div className="contact-copy">
              <span className="small-label">Get in touch</span>
              <h2 id="contact-title">
                Good work starts
                <br />
                with a conversation.
              </h2>
              <p>
                For opportunities in software engineering,
                <br className="desktop-break" /> cybersecurity, or a
                conversation about the work.
              </p>
            </div>
            <div className="contact-actions">
              <a className="contact-cta" href={`mailto:${profile.email}`}>
                <Icon name="mail" />
                Say hello
              </a>
              <div className="contact-email-row">
                <a className="contact-email" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <CopyEmail />
              </div>
              <div className="contact-links">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Icon name="linkedin" />
                  LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Icon name="github" />
                  GitHub
                </a>
                <a href="/resume.pdf" download="Pradeep-Vuyyuru-Resume.pdf">
                  <Icon name="download" />
                  Download résumé
                </a>
              </div>
            </div>
          </section>
        </main>
        <footer className="site-footer page-width">
          <span>© {new Date().getFullYear()} Pradeep Vuyyuru</span>
          <a href="#home">Back to top</a>
          <span>California, USA</span>
        </footer>
      </div>
    </MotionConfig>
  );
}
