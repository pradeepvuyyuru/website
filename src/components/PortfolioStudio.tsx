"use client";

import { createContext, useContext, useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { featuredProjects, systemsProjects, softwareProjects, reports, profile, journey, type Project } from "../app/content";
import { SplittingText } from "./animate-ui/splitting-text";
import { Tilt, TiltContent } from "./animate-ui/tilt";
import { Icon, type IconName } from "./studio-icons";
import ContactForm from "./ContactForm";

const views = ["overview", "work", "journey", "notes", "contact"] as const;
type View = (typeof views)[number];
const colors = ["#F94144", "#F3722C", "#F8961E", "#F9844A", "#F9C74F", "#90BE6D", "#43AA8B", "#4D908E", "#577590", "#277DA1"];
const CalmContext = createContext(false);
function useCalmMotion() {
  const calm = useContext(CalmContext);
  const reduced = useReducedMotion();
  return calm || reduced;
}
const spring = { type: "spring", stiffness: 280, damping: 30 } as const;
const projects = [featuredProjects[0], featuredProjects[1], ...systemsProjects, ...softwareProjects];
const projectThemes = [
  { color: "#277DA1", tint: "#e0eef0", label: "Distributed systems", phrase: "A direct connection.", kind: "network" },
  { color: "#43AA8B", tint: "#e5efe4", label: "Full-stack development", phrase: "Built around people.", kind: "platform" },
  { color: "#F3722C", tint: "#fbebde", label: "Network engineering", phrase: "Every packet has a path.", kind: "network" },
  { color: "#577590", tint: "#e5eaf1", label: "Network analysis", phrase: "Find the signal.", kind: "signal" },
  { color: "#F9C74F", tint: "#f7f0d9", label: "Decentralized systems", phrase: "Trust, linked together.", kind: "ledger" },
  { color: "#F9844A", tint: "#f8e7df", label: "Hardware & software", phrase: "Code meets the real world.", kind: "hardware" },
  { color: "#4D908E", tint: "#e0ece9", label: "Creative development", phrase: "A space of my own.", kind: "portfolio" },
];

function readView(): View {
  const value = window.location.hash.slice(1);
  return views.includes(value as View) ? value as View : "overview";
}
function subscribeView(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}
function ColorStrip({ className = "" }: { className?: string }) {
  return <div className={`color-strip ${className}`} aria-hidden="true">{colors.map(color => <span key={color} style={{ background: color }} />)}</div>;
}
function TextReveal({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduced = useCalmMotion();
  return <span className={className} aria-label={text}><SplittingText aria-hidden="true" text={text} type={text.includes(" ") ? "words" : "chars"} stagger={reduced ? 0 : 0.04} delay={reduced ? 0 : delay} disableAnimation={!!reduced} initial={{ y: 22, opacity: 0, filter: "blur(5px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} /></span>;
}
function SceneHeading({ number, label, title, children }: { number: string; label: string; title: string; children?: ReactNode }) {
  return <div className="scene-heading"><div><p className="eyebrow"><span>{number}</span> {label}</p><h1><TextReveal text={title} /></h1></div>{children}</div>;
}

// Abstract architectural diagrams describe the project, rather than simulate a live product.
function ProjectVisual({ index, compact = false }: { index: number; compact?: boolean }) {
  const theme = projectThemes[index];
  const kind = theme.kind;
  return <div className={`project-art art-${kind} ${compact ? "art-compact" : ""}`} style={{ "--project-color": theme.color, "--project-tint": theme.tint } as CSSProperties} aria-hidden="true">
    <div className="art-grid" />
    <div className="art-corner">PV / {String(index + 1).padStart(2, "0")}</div>
    {kind === "network" ? <div className="network-system">
      <div className="network-server"><Icon name="layers" /><span>{index === 0 ? "Discovery server" : "POX controller"}</span></div>
      <div className="network-branches" />
      <div className="network-peers"><div className="network-node"><Icon name="code" /><span>{index === 0 ? "Peer A" : "Source"}</span></div><div className="network-wire"><i /><i /></div><div className="network-node"><Icon name="code" /><span>{index === 0 ? "Peer B" : "Destination"}</span></div></div>
      <div className="network-caption">{index === 0 ? "DISCOVER. CONNECT. COMMUNICATE." : "INSPECT. ROUTE. PROTECT."}</div>
    </div> : kind === "platform" ? <div className="platform-system"><div className="platform-brand"><span>g.</span> green tree</div><div className="platform-flow"><div><Icon name="overview" /><span>React interface</span></div><b>↓</b><div><Icon name="layers" /><span>Authenticated API</span></div><b>↓</b><div><Icon name="globe" /><span>SharePoint</span></div></div></div>
    : kind === "signal" ? <div className="signal-system"><div className="signal-bars">{[24,35,28,50,72,58,34,90,120,76,43,32,64,100,88,53,28,40,23,18].map((height, i) => <span key={i} style={{ height, animationDelay: `${i * 0.06}s` }} />)}</div><span>OBSERVE / ANALYZE / UNDERSTAND</span></div>
    : kind === "ledger" ? <div className="ledger-system">{["Block 01", "Block 02", "Block 03"].map((block, i) => <div key={block} style={{ transform: `translateY(${(i - 1) * -20}px)` }}><Icon name="layers" /><span>{block}</span><small>Linked data</small></div>)}</div>
    : kind === "hardware" ? <div className="hardware-system"><div className="hardware-chip"><Icon name="code" /><strong>Python</strong><span>CONTROL LOGIC</span></div><div className="network-wire"><i /></div><div className="hardware-chip"><Icon name="layers" /><strong>GPIO</strong><span>HARDWARE I/O</span></div></div>
    : <div className="portfolio-system"><strong>pv<span>.</span></strong><ColorStrip /><span>IDEAS → INTERACTIONS</span></div>}
    <div className="art-footer"><span>{theme.label}</span><span>ENGINEERING EXPLORATION ↗</span></div>
  </div>;
}

function Overview({ navigate, openProject }: { navigate: (view: View) => void; openProject: (index: number) => void }) {
  const reduced = useCalmMotion();
  return <section className="overview-scene">
    <div className="overview-topline"><span className="eyebrow"><i className="status-dot" /> A LITTLE CORNER OF THE INTERNET</span><span className="edition">PORTFOLIO / 2026</span></div>
    <div className="overview-main">
      <div className="intro-copy"><p className="hello-label">Hello, I’m</p><h1><TextReveal text="Pradeep" /><br /><TextReveal text="Vuyyuru." className="surname" delay={120} /></h1><p className="intro-description">A software engineer with a curious mind.<br />Building thoughtful systems. Exploring what’s next.</p><div className="intro-actions"><button className="button button-dark" onClick={() => navigate("work")}>Step into my work <Icon name="arrow" /></button><a className="quiet-link" href="/resume.pdf" download="Pradeep_Vuyyuru_Resume.pdf">Résumé <Icon name="download" /></a></div><div className="intro-footnote"><span className="mini-mark">↳</span> Software at heart. Security in mind.</div></div>
      <div className="featured-space"><div className="floating-caption"><span className="caption-line" /> a glimpse into my work</div><Tilt maxTilt={reduced ? 0 : 5} className="featured-tilt"><TiltContent><button className="overview-project" onClick={() => openProject(0)} aria-label="Explore Hybrid P2P Chat"><ProjectVisual index={0} /><div className="overview-project-footer"><div><span>FEATURED EXPLORATION</span><h2>Hybrid P2P Chat</h2></div><span className="round-button"><Icon name="arrow" /></span></div></button></TiltContent></Tilt><div className="project-stamp"><span>01 — 07</span><span>Ideas in the making</span></div></div>
    </div>
    <div className="overview-bottom">
      <button className="snapshot-card" onClick={() => navigate("journey")}><span className="snapshot-label"><i style={{ background: "#F3722C" }} /> RIGHT NOW <Icon name="arrow" /></span><h3>Learning never stops.</h3><p>MSSE at San José State.<br />UCSC Computer Science, completed.</p></button>
      <button className="snapshot-card" onClick={() => navigate("journey")}><span className="snapshot-label"><i style={{ background: "#43AA8B" }} /> ON MY RADAR <Icon name="arrow" /></span><h3>What’s next?</h3><p>Cloud security. AI security.<br />Security+ in progress.</p></button>
      <button className="snapshot-card snapshot-note" onClick={() => navigate("notes")}><span className="snapshot-label"><i style={{ background: "#F9C74F" }} /> OPEN NOTEBOOK <Icon name="arrow" /></span><h3>Follow the curiosity.</h3><p>Experiments, observations,<br />and a few things I’ve learned.</p></button>
    </div>
  </section>;
}

function Work({ index, setIndex, openDetail }: { index: number; setIndex: (index: number) => void; openDetail: (project: Project) => void }) {
  const [mode, setMode] = useState<"gallery" | "collection">("gallery");
  const [direction, setDirection] = useState(1);
  const reduced = useCalmMotion();
  const select = (next: number) => { setDirection(next >= index ? 1 : -1); setIndex((next + projects.length) % projects.length); };
  const project = projects[index];
  return <section>
    <SceneHeading number="01" label="THE WORKBENCH" title="A collection of curiosity."><div className="segmented" aria-label="Project display">{(["gallery", "collection"] as const).map(value => <button key={value} aria-pressed={mode === value} onClick={() => setMode(value)}>{mode === value && <motion.span layoutId="work-mode" transition={spring} />}<Icon name={value === "gallery" ? "gallery" : "grid"} /><span>{value === "gallery" ? "Gallery" : "Collection"}</span></button>)}</div></SceneHeading>
    {mode === "gallery" ? <div className="work-layout">
      <aside className="project-index"><p className="eyebrow">SELECT AN EXPLORATION</p>{projects.map((item, i) => <button key={item.id} aria-pressed={i === index} onClick={() => select(i)}><span className="project-index-number">0{i + 1}</span><span>{item.title}<small>{projectThemes[i].label}</small></span><i style={{ background: projectThemes[i].color }} />{i === index && <motion.span className="project-selection" layoutId="selected-project" transition={spring} />}</button>)}<p className="index-hint">Different problems.<br />The same curiosity.</p></aside>
      <div className="gallery-stage" role="region" aria-label="Project gallery. Use the left and right arrow keys to browse." tabIndex={0} onKeyDown={event => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); select(index + (event.key === "ArrowRight" ? 1 : -1)); } }}>
        <div className="gallery-perspective"><div className="gallery-backing backing-one" /><div className="gallery-backing backing-two" /><AnimatePresence mode="wait" custom={direction}><motion.div key={project.id} custom={direction} initial={reduced ? { opacity: 0 } : { opacity: 0, x: direction * 45, rotateY: direction * 5, scale: 0.97 }} animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }} exit={reduced ? { opacity: 0 } : { opacity: 0, x: direction * -35, scale: 0.97 }} transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }} drag={reduced ? false : "x"} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.14} onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 55) select(index + (info.offset.x < 0 ? 1 : -1)); }} className="gallery-card"><ProjectVisual index={index} /><div className="gallery-card-copy"><div><span className="eyebrow">{projectThemes[index].phrase}</span><h2>{project.title}</h2><p>{project.desc}</p></div><button className="round-button" onClick={() => openDetail(project)} aria-label={`Read about ${project.title}`}><Icon name="arrow" /></button></div></motion.div></AnimatePresence></div>
        <div className="gallery-controls"><span className="gallery-counter" aria-live="polite">{String(index + 1).padStart(2, "0")} <span>/ 07</span></span><span className="swipe-hint">Drag to explore</span><div className="gallery-arrows"><button className="round-button" onClick={() => select(index - 1)} aria-label="Previous project"><Icon name="left" /></button><button className="round-button" onClick={() => select(index + 1)} aria-label="Next project"><Icon name="right" /></button></div></div>
      </div>
    </div> : <motion.div className="collection-grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{projects.map((item, i) => <motion.button className="collection-card" key={item.id} whileHover={reduced ? {} : { y: -6 }} transition={spring} onClick={() => openDetail(item)}><ProjectVisual index={i} compact /><div><span>0{i + 1} / {projectThemes[i].label}</span><h2>{item.title}<Icon name="arrow" /></h2></div></motion.button>)}</motion.div>}
  </section>;
}

function Journey() {
  const [chapter, setChapter] = useState(0);
  const reduced = useCalmMotion();
  const item = journey[chapter];
  return <section><SceneHeading number="02" label="THE PERSON BEHIND THE PROJECTS" title="Still becoming." /><div className="journey-layout">
    <div className="chapter-list" aria-label="Journey chapters">{journey.map((entry, i) => <button key={entry.place} onClick={() => setChapter(i)} aria-pressed={chapter === i}><span className="chapter-dot" style={{ background: chapter === i ? entry.accent : undefined }}>{chapter === i ? <Icon name="right" /> : String(i + 1).padStart(2, "0")}</span><span><small>{entry.period}</small>{entry.label}</span>{chapter === i && <motion.i layoutId="chapter-selection" transition={spring} />}</button>)}</div>
    <div className="chapter-stage"><AnimatePresence mode="wait"><motion.article key={chapter} className="chapter-card" style={{ "--chapter-accent": item.accent } as CSSProperties} initial={{ opacity: 0, y: reduced ? 0 : 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -10 }} transition={{ duration: reduced ? 0 : 0.28 }}><div className="chapter-card-top"><span className="eyebrow">CHAPTER 0{chapter + 1}</span><span className="chapter-status">{item.period}</span></div><div className="chapter-monogram" aria-hidden="true">{["SJSU", "UCSC", "JH", "GT", "CTI"][chapter]}<span>↗</span></div><h2>{item.place}</h2><p className="chapter-role">{item.role}</p><p className="chapter-description">{item.description}</p><div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></motion.article></AnimatePresence><div className="chapter-navigation"><span>Every chapter adds something.</span><button onClick={() => setChapter((chapter + 1) % journey.length)}>{chapter === journey.length - 1 ? "Back to now" : "Next chapter"}<Icon name="right" /></button></div></div>
  </div><div className="toolbelt"><span>THINGS I BUILD WITH</span><p>Python <i /> React <i /> Next.js <i /> TypeScript <i /> Linux <i /> Wireshark <i /> C++</p></div></section>;
}

function Notes() {
  const [active, setActive] = useState(0);
  const reduced = useCalmMotion();
  const report = reports[active];
  return <section><SceneHeading number="03" label="THE OPEN NOTEBOOK" title="Look a little closer." /><div className="notebook-layout"><aside className="notebook-index"><p>Things I’ve taken apart<br />to understand a little better.</p>{reports.map((item, i) => <button key={item.id} aria-pressed={active === i} onClick={() => setActive(i)}><span>NOTE 0{i + 1} <Icon name="arrow" /></span><h2>{item.title}</h2><small>{item.date}</small></button>)}<span className="notebook-footnote">A notebook, always in progress.</span></aside><AnimatePresence mode="wait"><motion.article className="notebook-page" key={report.id} initial={{ opacity: 0, x: reduced ? 0 : 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.25 }}><div className="notebook-meta"><span>RESEARCH / NETWORKS</span><span>{report.date}</span></div><h2>{report.title}</h2><p className="note-intro">{report.summary}</p><div className="note-rule" /><h3>Under the surface</h3><p>{report.analysis}</p><div className="note-signature">Pradeep Vuyyuru <span>↗</span></div></motion.article></AnimatePresence></div></section>;
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setCopyError(false); if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(() => setCopied(false), 2500); }
    catch { setCopyError(true); }
  }
  return <section><SceneHeading number="04" label="THE NEXT CONVERSATION" title="Good things start here." /><div className="contact-layout"><div className="contact-intro"><div className="contact-word" aria-hidden="true">hello<span>↗</span></div><h2>Let’s connect the dots.</h2><p>I’m looking toward opportunities in cybersecurity, particularly cloud and AI security. Have a role, a project, or a good question? I’d love to hear it.</p><div className="email-row"><a href={`mailto:${profile.email}`}>{profile.email}</a><button className="round-button" onClick={copyEmail} aria-label={copied ? "Email copied" : "Copy email address"}><Icon name={copied ? "check" : "copy"} /></button></div><p className="copy-feedback" role="status">{copied ? "Email copied." : copyError ? "Please select the email address to copy it." : " "}</p><div className="social-links"><a href="https://linkedin.com/in/pradeepvuyyuru" target="_blank" rel="noreferrer">LinkedIn <Icon name="arrow" /></a><a href="https://github.com/pradeepvuyyuru" target="_blank" rel="noreferrer">GitHub <Icon name="arrow" /></a></div></div><div className="contact-form-card"><div className="form-card-heading"><span className="eyebrow">A NOTE TO MY INBOX</span><Icon name="contact" /></div><ContactForm /></div></div></section>;
}

function ProjectDialog({ project, close }: { project: Project; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduced = useCalmMotion();
  const index = projects.findIndex(item => item.id === project.id);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const dialog = ref.current;
    dialog?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { dialog?.close(); document.body.style.overflow = overflow; previous?.focus(); };
  }, []);
  return <dialog ref={ref} className="project-dialog" aria-labelledby="project-detail-title" onCancel={close} onClick={event => { if (event.target === event.currentTarget) close(); }}><motion.div initial={{ opacity: 0, y: reduced ? 0 : 25 }} animate={{ opacity: 1, y: 0 }} transition={spring}><button className="dialog-close round-button" onClick={close} aria-label="Close project details" autoFocus><Icon name="close" /></button><ProjectVisual index={index} compact /><div className="project-dialog-body"><p className="eyebrow">{project.role}</p><h2 id="project-detail-title">{project.title}</h2><p>{project.fullDesc}</p><div className="tags">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div><div className="project-dialog-footer"><span>{project.stats}</span><a href="https://github.com/pradeepvuyyuru" target="_blank" rel="noreferrer">GitHub profile <Icon name="arrow" /></a></div></div></motion.div></dialog>;
}

export default function PortfolioStudio() {
  const view = useSyncExternalStore(subscribeView, readView, () => "overview" as View);
  const [projectIndex, setProjectIndex] = useState(0);
  const [detail, setDetail] = useState<Project | null>(null);
  const [calm, setCalm] = useState(false);
  const reduced = useCalmMotion();
  const contentRef = useRef<HTMLDivElement>(null);
  const focusOnArrival = useRef(false);
  const navigate = useCallback((next: View) => {
    if (readView() === next) { contentRef.current?.focus(); return; }
    focusOnArrival.current = true;
    window.location.hash = next;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);
  const openProject = (index: number) => { setProjectIndex(index); navigate("work"); };
  const scene = view === "overview" ? <Overview navigate={navigate} openProject={openProject} /> : view === "work" ? <Work index={projectIndex} setIndex={setProjectIndex} openDetail={setDetail} /> : view === "journey" ? <Journey /> : view === "notes" ? <Notes /> : <Contact />;
  return <CalmContext.Provider value={calm}><MotionConfig reducedMotion={calm ? "always" : "user"} transition={spring}><div className={`studio ${calm ? "calm-mode" : ""}`}>
    <a className="skip-link" href="#studio-content" onClick={event => { event.preventDefault(); contentRef.current?.focus(); }}>Skip to content</a>
    <header className="studio-header"><a className="brand" href="#overview" onClick={event => { event.preventDefault(); navigate("overview"); }} aria-label="Pradeep Vuyyuru, overview"><span className="brand-symbol">p<span>v</span><i /></span><span>Pradeep Vuyyuru<small>SOFTWARE / SYSTEMS / CURIOSITY</small></span></a><div className="header-right"><span className="header-location"><i className="status-dot" /> Based in California</span><a className="header-resume" href="/resume.pdf" target="_blank" rel="noreferrer">Résumé <Icon name="arrow" /></a></div></header>
    <main className="studio-main" id="studio-content" ref={contentRef} tabIndex={-1}><AnimatePresence mode="wait" initial={false}><motion.div key={view} className="scene" onAnimationComplete={() => { if (focusOnArrival.current) { contentRef.current?.focus({ preventScroll: true }); focusOnArrival.current = false; } }} initial={{ opacity: 0, y: reduced || calm ? 0 : 18, filter: reduced || calm ? "none" : "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: reduced || calm ? 0 : -12, filter: reduced || calm ? "none" : "blur(3px)" }} transition={{ duration: reduced || calm ? 0 : 0.24 }}>{scene}</motion.div></AnimatePresence></main>
    <footer className="studio-footer"><span>Made of many interests.</span><ColorStrip /><button className="motion-toggle" onClick={() => setCalm(!calm)} aria-pressed={!!(calm || reduced)}><span className={`motion-indicator ${calm || reduced ? "paused" : ""}`} />{calm || reduced ? "Motion reduced" : "Motion on"}</button></footer>
    <div className="dock-wrapper"><LayoutGroup id="studio-nav"><nav className="studio-dock" aria-label="Explore portfolio">{views.map((item, i) => <button key={item} className={view === item ? "active" : ""} aria-current={view === item ? "page" : undefined} onClick={() => navigate(item)}>{view === item && <motion.span className="dock-active" layoutId="dock-active" transition={spring} />}<Icon name={item as IconName} /><span>{item === "overview" ? "Overview" : item === "work" ? "Work" : item === "journey" ? "Journey" : item === "notes" ? "Notes" : "Contact"}</span><small>0{i}</small></button>)}</nav></LayoutGroup></div>
    <span className="sr-only" role="status">Viewing {view}</span>
    {detail && <ProjectDialog project={detail} close={() => setDetail(null)} />}
  </div></MotionConfig></CalmContext.Provider>;
}
