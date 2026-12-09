import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence, MotionConfig, motion, useAnimationFrame, useInView, useMotionValue,
  useReducedMotion, useScroll, useSpring, useTransform, type MotionValue,
} from "framer-motion";
import {
  ArrowUpRight, ArrowDown, Mail, Linkedin, Phone, Github, MapPin, Plus, Minus,
  Bot, Microscope, Briefcase, Cpu, Rocket, Sparkles, Database, Gauge, Network, Wrench,
  Trophy, Award, GraduationCap, BookOpen, Send, Code2, Brain, Server, Sigma,
  Command, Copy, Check, Search, CornerDownLeft, Menu, Users, Hammer,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Saksham Jain | AI Engineer, Researcher & Robotics Builder" },
      { name: "description", content: "Saksham Jain, AI Engineer Intern @ CruvixAI, Research Assistant @ NUS, Advanced Computing @ University of Sydney. The researcher who actually ships." },
      { property: "og:title", content: "Saksham Jain | The researcher who actually ships" },
      { property: "og:description", content: "Foundation models, vision-language robotics, meta-learning and full-stack engineering." },
    ],
  }),
  component: Index,
});

/* ============================== Content ============================== */
const EMAIL = "jain.saksham2006@gmail.com";
const LINKS = {
  email: `mailto:${EMAIL}`,
  linkedin: "https://linkedin.com/in/sakshamjainjpr/",
  github: "https://github.com/jainsaksham2006",
  phone: "tel:+61478242775",
};
const ease = [0.22, 1, 0.36, 1] as const;

type Icon = React.ComponentType<{ className?: string }>;

const experience: { role: string; org: string; where: string; period: string; tag: string; icon: Icon; summary: string; more: string[]; tech: string[] }[] = [
  { role: "Research Assistant", org: "National University of Singapore", where: "Singapore · Prof. Daren Ler", period: "Mar 2026 to Present", tag: "Current", icon: Microscope,
    summary: "Investigating whether a meta-learning system can automatically pick the best LLM prompting strategy (zero-shot, few-shot, RAG) for a given NLP task.",
    more: [
      "Benchmarked three strategies across 7 sentiment datasets (IMDB, SST-2, Yelp, Amazon, Emotion, Tweet, Rotten Tomatoes) using macro F1.",
      "Extracted meta-features (text length, vocab size, training-set size, class entropy, label imbalance) and trained a Random Forest meta-learner that beats trial-and-error baselines.",
    ],
    tech: ["Meta-Learning", "LLMs", "Random Forest", "Python"] },
  { role: "AI Engineer Intern", org: "CruvixAI", where: "Hyderabad, India", period: "Jun 2026 to Sep 2026", tag: "Industry", icon: Bot,
    summary: "Built a simulated warehouse in PyBullet where a custom dual-arm mobile robot uses an open vision-language model to find a requested item on cluttered shelves and deliver it to a drop-off station.",
    more: [
      "Designed the robot from scratch (custom URDF, two 6-DoF arms with grippers) and an 18-cupboard, 3-aisle warehouse holding 72 objects.",
      "Built a scan-then-fetch controller: the robot maps every shelf with the VLM once, then fetches any requested item straight from memory.",
      "Compared a large hosted VLM against lightweight local models, and analysed failure modes like confusing near-identical colours.",
    ],
    tech: ["PyBullet", "HuggingFace VLMs", "PyTorch", "Robotics"] },
  { role: "Technology Intern", org: "Deloitte", where: "Sydney", period: "Jul 2025 to Dec 2025", tag: "Industry", icon: Briefcase,
    summary: "Architected and deployed a real-time manufacturing dashboard tracking machine performance across 4 factories, with live fault detection.",
    more: [
      "Built end-to-end pipelines that ingest multi-source JSON telemetry, standardise it, and surface clean metrics for operations teams.",
      "Wrote the project proposal (UI/UX, role-based access, estimates, phased delivery), approved by senior stakeholders.",
    ],
    tech: ["Python", "Data Pipelines", "Dashboarding", "RBAC"] },
  { role: "Events Associate", org: "Google Developers Club", where: "Sydney", period: "Sep 2026 to Present", tag: "Leadership", icon: Code2,
    summary: "Part of the events team at the Google Developers Club, helping plan and run events for the student developer community.",
    more: [],
    tech: ["Events", "Developer Community"] },
  { role: "Executive Member", org: "USYD Robotics Club", where: "Sydney", period: "Aug 2025 to Dec 2025", tag: "Leadership", icon: Cpu,
    summary: "Represented USYD in RoboWars and the Autonomous Robotics Challenge with ROS, Arduino and Raspberry Pi systems.",
    more: ["Engineered the USRC × ANT61 Hackathon (100+ participants, 48 hours): a real-time satellite-threat-detection challenge in React, TypeScript and WebSockets, and judged all finals."],
    tech: ["ROS", "Arduino", "Raspberry Pi", "React"] },
  { role: "Executive Member", org: "StartupLink USYD", where: "Sydney", period: "Apr 2025 to Dec 2025", tag: "Leadership", icon: Rocket,
    summary: "Helped run Ignite, a 200+ participant flagship event on AI, MVP building and pitching: logistics, speakers and on-day execution.",
    more: ["Co-organised the StartupLink × Lyra × Build Club Hackathon around UN SDGs 3, 10 and 11."],
    tech: ["Event Ops", "Community"] },
];

const projects: { name: string; tagline: string; period: string; category: string; status?: string; icon: Icon; bullets: string[]; tech: string[]; bg: string; url?: string }[] = [
  { name: "ThinkPost", tagline: "AI-powered LinkedIn content SaaS", period: "Jan 2026 to Present", category: "AI Product · Full-stack", status: "Live", icon: Sparkles,
    bullets: [
      "Turns text, YouTube transcripts, PDFs and voice memos into structured LinkedIn posts, built on Next.js, Supabase and Groq.",
      "Post formats (Personal Story, Data Insight, Hot Take, How-To), hook-strength scoring, content calendar, drafts and analytics.",
      "Supabase auth, template system and admin dashboard, deployed on Vercel with a full marketing site.",
    ],
    tech: ["Next.js", "Supabase", "Groq API", "Vercel", "TypeScript"], bg: "linear-gradient(135deg,#f2a03d,#e0531f)", url: "https://thinkpost.ai" },
  { name: "VLM Manipulation Pipeline", tagline: "Language to action for robot arms", period: "Jun to Sep 2026 · CruvixAI", category: "Robotics · Research", status: "Research", icon: Wrench,
    bullets: [
      "A custom dual-arm mobile robot scans 18 warehouse cupboards with a vision-language model, then fetches any requested item on demand.",
      "Single-axis grasping keeps the arm from knocking neighbouring items, and the study measures how hosted and on-device VLMs cope with clutter.",
    ],
    tech: ["PyBullet", "HuggingFace", "VLM", "Python"], bg: "linear-gradient(135deg,#5b6cf0,#2c2f8f)" },
  { name: "Autonomous Tracked Robot", tagline: "Raspberry Pi-powered rover", period: "Sep 2025 to Nov 2025", category: "Robotics", icon: Bot,
    bullets: [
      "Led the build end to end: chassis, ultrasonic, infrared and camera sensors, and Python control.",
      "Autonomous navigation, real-time obstacle avoidance and remote operation through sensor fusion; mentored teammates in CV and autonomy.",
    ],
    tech: ["Raspberry Pi", "Python", "Computer Vision", "Sensor Fusion"], bg: "linear-gradient(135deg,#2fa57a,#11553f)" },
  { name: "Manufacturing Ops Dashboard", tagline: "Real-time multi-factory monitoring", period: "Jul 2025 to Dec 2025", category: "Data Engineering · Deloitte", icon: Gauge,
    bullets: [
      "Live monitoring of machine performance across 4 factories, with fault detection over multi-source JSON telemetry.",
      "Stakeholder-approved proposal covering UI/UX, RBAC, development estimates and phased delivery.",
    ],
    tech: ["Python", "ETL", "Dashboarding", "JSON Telemetry"], bg: "linear-gradient(135deg,#4a5a70,#1f2733)" },
  { name: "Strata Management Hub", tagline: "Full-stack property platform", period: "Mar 2025 to Jun 2025", category: "Full-stack · Cloud", icon: Database,
    bullets: [
      "Resident directories, levy tracking, maintenance workflows and automated notices on PHP, Neon Postgres and AWS serverless.",
      "Session auth and Lambda / SNS / API Gateway workflows that cut admin steps for building managers.",
    ],
    tech: ["PHP", "PostgreSQL", "AWS Lambda", "Vercel"], bg: "linear-gradient(135deg,#9b4d8f,#4a1f45)" },
  { name: "Mosaic", tagline: "Creative professional networking", period: "Sep 2025 · 24h hackathon", category: "Hackathon", status: "Top 4 of 150+", icon: Network,
    bullets: [
      "A networking platform blending portfolios with social discovery.",
      "React + TailwindCSS frontend and Node.js backend, designed and shipped in 24 hours.",
    ],
    tech: ["React", "TailwindCSS", "Node.js"], bg: "linear-gradient(135deg,#e0607a,#8f1f3a)" },
];

const featured = [
  { big: "Top 100", of: "Australia-wide", title: "SEEK Top 100 Future Leaders 2027", body: "Selected among Australia's Top 100 Future Leaders.", tone: "dark" },
  { big: "Top 10", of: "Finalist", title: "Quantium AI & Data Science Future Leader Award", body: "Top 10 finalist for Quantium's AI & Data Science Future Leader Award, part of the SEEK program.", tone: "orange" },
  { big: "Citizen", of: "Award", title: "Sydney Citizen Award", body: "Presented by the University of Sydney's Vice-Chancellor and President, Professor Mark Scott, and Deputy Vice-Chancellor (Community and Leadership), Professor Lucy Marshall.", tone: "light" },
];

const honors = [
  { big: "Top 4", of: "of 200+", title: "SUBAA × SUDATA Datathon", when: "Oct 2025", icon: Trophy,
    body: "Sparse, synthetic logistics data. Engineered domain features (Fuel Efficiency Index, Congestion Stress, Logistics Resilience) with TabTransformers and XGBoost." },
  { big: "Top 4", of: "of 150+", title: "SparkSoc × SoftSoc Hackathon", when: "Sep 2025", icon: Trophy,
    body: "Built Mosaic in React, TailwindCSS and Node.js within 24 hours." },
  { big: "HD", of: "average", title: "UG High Honour Roll 2025", when: "2025", icon: Award,
    body: "Recognised by the USYD School of Computer Science for a High Distinction average in CS." },
  { big: "Dalyell", of: "Scholar", title: "University of Sydney", when: "2025 to 2028", icon: GraduationCap,
    body: "Selected for USYD's elite program for outstanding academic achievement, with accelerated, enriched coursework." },
];

const certs = [
  { title: "Getting Started with Deep Learning", by: "NVIDIA Deep Learning Institute", when: "Sep to Dec 2025",
    body: "CNNs from scratch in PyTorch (MNIST, ASL), augmentation, transfer learning, fine-tuning, and BERT pipelines for QA." },
  { title: "Rapid Application Development with LLMs", by: "NVIDIA Deep Learning Institute", when: "Aug to Dec 2025",
    body: "HuggingFace embeddings, zero-shot classification and generation, CLIP and diffusion pipelines, LangChain agents." },
];

const skills: { group: string; icon: Icon; items: string[] }[] = [
  { group: "Data & ML", icon: Brain, items: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "HuggingFace", "LangChain", "SQL", "NoSQL", "Apache Spark", "Apache Airflow"] },
  { group: "Languages", icon: Code2, items: ["Python", "Java", "C", "C++", "R", "Swift (iOS)", "JavaScript", "HTML/CSS", "LaTeX"] },
  { group: "Tools & platforms", icon: Server, items: ["Git", "Unix/Linux", "Node.js", "React", "PostgreSQL", "AWS", "Vercel", "Arduino", "Raspberry Pi", "ROS"] },
  { group: "Mathematics", icon: Sigma, items: ["Multivariable Calculus", "Linear Algebra", "Differential Equations", "Statistics & Probability"] },
];

const nowItems = [
  "Running meta-learning experiments across 7 NLP datasets at NUS",
  "SEEK Top 100 Future Leaders 2027, and a Quantium Top 10 finalist",
  "Helping run developer events at the Google Developers Club",
  "Shipping ThinkPost: calendar, analytics and an admin dashboard",
  "Open to AI and robotics internships and research collaborations",
];

const sections = [
  { id: "top", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
];

/* ============================== Helpers ============================== */
const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.7, delay, ease }} className={className}>
    {children}
  </motion.div>
);

const Eyebrow = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${dark ? "border-white/15 bg-white/5 text-white/70" : "border-border bg-card text-muted-foreground"}`}>
    <span className="h-1.5 w-1.5 rounded-full bg-accent" />{children}
  </div>
);

function Words({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
          <motion.span className={`inline-block pb-[0.12em] ${className}`} initial={{ y: "110%" }} animate={{ y: 0 }}
            transition={{ duration: 0.9, ease, delay: delay + i * 0.07 }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </>
  );
}

const Chip = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${dark ? "bg-white/10 text-white/80" : "bg-secondary text-secondary-foreground/80"}`}>{children}</span>
);

function Magnetic({ href, children, className = "", target, onClick }: { href?: string; children: React.ReactNode; className?: string; target?: string; onClick?: () => void }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 14 }), sy = useSpring(y, { stiffness: 220, damping: 14 });
  return (
    <motion.a ref={ref} href={href} target={target} rel={target ? "noreferrer" : undefined} onClick={onClick} style={{ x: sx, y: sy }}
      onMouseMove={e => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className={`inline-flex cursor-pointer select-none items-center gap-2 ${className}`}>
      {children}
    </motion.a>
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0; const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1200);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function useSydneyTime() {
  const [time, setTime] = useState<string>("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Sydney", hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => setTime(f.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function useActiveSection() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => { const el = document.getElementById(s.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

/* ============================== Nav + progress ============================== */
function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <span className={`grid h-8 w-8 place-items-center rounded-full font-display text-lg italic ${light ? "bg-background text-foreground" : "bg-foreground text-background"}`}>S</span>
      <span className="text-[15px] font-semibold tracking-tight">Meet Saksham</span>
    </a>
  );
}

function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <>
      <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#f2a03d] to-accent" />
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-border bg-card/80 py-2 pl-4 pr-2 shadow-[var(--shadow-card)] backdrop-blur-xl">
          <Logo />
          <div className="hidden items-center md:flex">
            {sections.map(s => (
              <a key={s.id} href={`#${s.id}`} className="relative rounded-full px-3.5 py-2 text-sm">
                {active === s.id && <motion.span layoutId="navpill" className="absolute inset-0 rounded-full bg-secondary" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                <span className={`relative ${active === s.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>{s.label}</span>
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onOpenPalette} className="hidden items-center gap-1.5 rounded-full border border-border px-3 py-2 text-xs text-muted-foreground transition hover:border-foreground hover:text-foreground md:inline-flex" aria-label="Open command menu">
              <Command className="h-3.5 w-3.5" /> K
            </button>
            <button onClick={onOpenPalette} className="grid h-9 w-9 place-items-center rounded-full border border-border md:hidden" aria-label="Open menu">
              <Menu className="h-4 w-4" />
            </button>
            <a href={LINKS.email} className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:bg-accent">
              Say hi <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}

/* ============================== Command palette ============================== */
function Palette({ open, onClose, onCopy }: { open: boolean; onClose: () => void; onCopy: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const go = (id: string) => () => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  const items: { label: string; group: string; icon: Icon; run: () => void }[] = [
    ...sections.map(s => ({ label: s.label, group: "Jump to", icon: ArrowDown as Icon, run: go(s.id) })),
    { label: "Ask Sak (chat)", group: "Jump to", icon: Send, run: go("chat") },
    { label: "Copy email address", group: "Actions", icon: Copy, run: onCopy },
    { label: "Email Saksham", group: "Actions", icon: Mail, run: () => { window.location.href = LINKS.email; } },
    { label: "Open LinkedIn", group: "Actions", icon: Linkedin, run: () => { window.open(LINKS.linkedin, "_blank"); } },
    { label: "Open GitHub", group: "Actions", icon: Github, run: () => { window.open(LINKS.github, "_blank"); } },
  ];
  const shown = items.filter(i => i.label.toLowerCase().includes(q.toLowerCase()));
  useEffect(() => { if (open) { setQ(""); setSel(0); setTimeout(() => inputRef.current?.focus(), 30); } }, [open]);
  useEffect(() => { setSel(0); }, [q]);
  const run = (i: number) => { const it = shown[i]; if (!it) return; onClose(); setTimeout(it.run, 120); };
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-start justify-center bg-foreground/30 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div initial={{ opacity: 0, y: -12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }} onClick={e => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} placeholder="Where to?"
                onKeyDown={e => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setSel(s => Math.min(s + 1, shown.length - 1)); }
                  if (e.key === "ArrowUp") { e.preventDefault(); setSel(s => Math.max(s - 1, 0)); }
                  if (e.key === "Enter") run(sel);
                  if (e.key === "Escape") onClose();
                }}
                className="h-14 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground" />
              <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">ESC</kbd>
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {shown.length === 0 && <div className="px-3 py-6 text-center text-sm text-muted-foreground">Nothing matches that.</div>}
              {shown.map((it, i) => (
                <div key={it.label}>
                  {(i === 0 || shown[i - 1].group !== it.group) && <div className="px-3 pb-1 pt-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{it.group}</div>}
                  <button onMouseEnter={() => setSel(i)} onClick={() => run(i)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${sel === i ? "bg-secondary" : ""}`}>
                    <it.icon className="h-4 w-4 text-muted-foreground" />
                    <span className="flex-1">{it.label}</span>
                    {sel === i && <CornerDownLeft className="h-3.5 w-3.5 text-muted-foreground" />}
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================== Hero ============================== */
function IdCard() {
  const time = useSydneyTime();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0), ry = useMotionValue(0), mx = useMotionValue(50), my = useMotionValue(30);
  const srx = useSpring(rx, { stiffness: 150, damping: 15 }), sry = useSpring(ry, { stiffness: 150, damping: 15 });
  const shine = useTransform([mx, my] as MotionValue<number>[], ([x, y]: number[]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.55), transparent 45%)`);
  const rows = [
    { k: "Research", v: "Research Assistant", at: "NUS" },
    { k: "Study", v: "Advanced Computing", at: "Univ. of Sydney" },
    { k: "Honour", v: "SEEK Top 100", at: "Future Leaders" },
  ];
  return (
    <div className="relative mx-auto w-full max-w-[380px] [perspective:1200px]">
      {/* lanyard */}
      <div className="absolute -top-24 left-1/2 hidden h-24 w-6 -translate-x-1/2 bg-gradient-to-b from-transparent via-accent/70 to-accent lg:block" style={{ clipPath: "polygon(30% 0,70% 0,100% 100%,0 100%)" }} />
      <motion.div ref={ref} style={{ rotateX: srx, rotateY: sry }}
        initial={{ opacity: 0, y: 40, rotate: -6 }} animate={{ opacity: 1, y: 0, rotate: -2 }} transition={{ duration: 1, ease, delay: 0.3 }}
        onMouseMove={e => {
          const r = ref.current!.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          ry.set((px - 0.5) * 18); rx.set(-(py - 0.5) * 18); mx.set(px * 100); my.set(py * 100);
        }}
        onMouseLeave={() => { rx.set(0); ry.set(0); mx.set(50); my.set(30); }}
        className="relative overflow-hidden rounded-[1.75rem] border border-border bg-card p-6 shadow-[0_40px_80px_-40px_rgba(60,30,10,0.55)] [transform-style:preserve-3d]">
        <motion.div className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light" style={{ background: shine }} />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-br from-[#f2a03d] to-accent" />
        <div className="absolute inset-x-0 top-0 h-28 dot-bg opacity-30" />
        <div className="relative flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90">
          <span>Meet Saksham</span><span>ID · 2026</span>
        </div>
        <div className="relative mx-auto mt-4 h-28 w-28 rounded-full bg-card p-1.5" style={{ transform: "translateZ(40px)" }}>
          <img src="/saksham.jpg" alt="Saksham Jain" width={400} height={400} className="h-full w-full rounded-full object-cover" />
          <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-[3px] border-card bg-emerald-500" />
        </div>
        <div className="relative mt-4 text-center" style={{ transform: "translateZ(30px)" }}>
          <div className="font-display text-4xl leading-none">Saksham Jain</div>
          <div className="mt-2 text-sm text-muted-foreground">AI Engineer · Researcher · Builder</div>
        </div>
        <div className="relative mt-6 space-y-2.5">
          {rows.map(r => (
            <div key={r.k} className="flex items-center justify-between rounded-xl bg-surface px-3.5 py-2.5 text-sm">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{r.k}</span>
              <span className="text-right"><span className="font-medium">{r.v}</span> <span className="text-muted-foreground">@ {r.at}</span></span>
            </div>
          ))}
        </div>
        <div className="relative mt-5 flex items-center justify-between border-t border-dashed border-border pt-4 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Open to internships</span>
          <span className="tabular-nums text-muted-foreground">Sydney {time || "--:--"}</span>
        </div>
        {/* barcode */}
        <div className="relative mt-4 flex h-8 items-end gap-[3px] opacity-70">
          {Array.from({ length: 46 }, (_, i) => (
            <span key={i} className="bg-foreground" style={{ width: i % 3 === 0 ? 3 : 1.5, height: `${60 + ((i * 37) % 40)}%` }} />
          ))}
        </div>
      </motion.div>

      {[
        { t: "🏆 Sydney Citizen Award", c: "-left-16 top-24", d: 0 },
        { t: "Quantium Top 10", c: "-right-10 top-24", d: 1.2 },
        { t: "Dalyell Scholar", c: "-left-8 bottom-20", d: 0.6 },
      ].map(b => (
        <motion.div key={b.t} className={`absolute ${b.c} hidden rounded-full border border-border bg-card px-3.5 py-2 text-sm font-semibold shadow-lg xl:block`}
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
          transition={{ opacity: { delay: 1 + b.d * 0.3 }, scale: { delay: 1 + b.d * 0.3 }, y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: b.d } }}>
          {b.t}
        </motion.div>
      ))}
    </div>
  );
}

function RotatingWord() {
  const words = ["robots", "research", "products", "pipelines", "papers"];
  const [i, setI] = useState(0);
  useEffect(() => { const id = window.setInterval(() => setI(v => (v + 1) % words.length), 2000); return () => clearInterval(id); }, []);
  return (
    <span className="relative inline-flex h-[1.5em] min-w-[6.5rem] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout">
        <motion.span key={words[i]} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease }} className="font-semibold text-accent">
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-32 pb-16 md:pt-36 lg:min-h-screen"
      onMouseMove={e => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
        ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}>
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 -z-10 dot-bg opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 hidden md:block" style={{ background: "radial-gradient(500px circle at var(--x,50%) var(--y,30%), rgba(224,83,31,0.13), transparent 70%)" }} />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Eyebrow>Hello, I am Saksham 👋 · AI engineer & researcher</Eyebrow>
          </motion.div>
          <h1 className="mt-6 font-display text-[clamp(3.3rem,7.6vw,7rem)] leading-[0.92] tracking-tight">
            <Words text="The researcher" delay={0.1} />
            <br />
            <Words text="who" delay={0.25} />
            <Words text="actually ships." delay={0.32} className="italic text-gradient pr-[0.08em]" />
          </h1>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            className="mt-7 flex items-center gap-2 text-lg text-muted-foreground">
            Currently shipping <RotatingWord />
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-foreground md:text-xl">
            I build AI that sees, reasons and acts: robots that fetch what you ask for, models that pick their own strategy, and products people actually use.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
            className="mt-4 flex max-w-2xl flex-wrap gap-1.5 text-[13px]">
            {["Dalyell Scholar", "SEEK Top 100 Future Leader", "Sydney Citizen Award"].map(t => (
              <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1.5 font-medium"><Award className="h-3.5 w-3.5 text-accent" />{t}</span>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic href={LINKS.email} className="rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background shadow-lg transition-colors hover:bg-accent">
              <Mail className="h-4 w-4" /> Email me directly
            </Magnetic>
            <Magnetic href="#chat" className="rounded-full border border-border bg-card px-6 py-3.5 text-sm font-medium transition-colors hover:border-foreground">
              Or chat with Sak <ArrowDown className="h-4 w-4" />
            </Magnetic>
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <IdCard />
        </div>
      </div>

      <motion.a href="#glance" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        className="mx-auto mt-16 hidden w-fit flex-col items-center gap-2 text-xs text-muted-foreground lg:flex">
        Scroll
        <span className="relative h-10 w-6 rounded-full border border-border">
          <motion.span className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-accent" animate={{ y: [0, 14, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />
        </span>
      </motion.a>
    </section>
  );
}

/* ============================== Marquee ============================== */
function Marquee() {
  const a = ["Foundation Models", "Vision-Language Robotics", "Meta-Learning", "Agentic Systems", "PyTorch", "HuggingFace", "ROS", "Next.js", "Supabase", "AWS"];
  const b = ["SEEK Top 100 Future Leaders", "Sydney Citizen Award", "Quantium Top 10 Finalist", "Dalyell Scholar", "Google Developers Club", "Top 4 Datathon", "Top 4 Hackathon", "NVIDIA DLI ×2", "Peer-reviewed research", "UG High Honour Roll", "NUS Research Assistant", "Deloitte"];
  const Row = ({ items, reverse = false }: { items: string[]; reverse?: boolean }) => (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="flex shrink-0 gap-3 py-1.5" style={{ animation: `ticker 45s linear infinite ${reverse ? "reverse" : ""}` }}>
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={i} className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium ${reverse ? "border border-border bg-card" : "bg-foreground text-background"}`}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div className="space-y-2 py-6">
      <Row items={a} />
      <Row items={b} reverse />
    </div>
  );
}

/* ============================== Bento ============================== */
const cities = [
  { name: "Jaipur", short: "Roots", when: "Where it started", x: 70, y: 70, left: false,
    title: "Grew up here",
    points: ["Grew up in Jaipur, India", "Moved to Sydney in 2025 to study Advanced Computing at USYD"] },
  { name: "Singapore", short: "Exchange · 2026", when: "Jan to May 2026", x: 170, y: 160, left: true,
    title: "Exchange + research at NUS",
    points: ["Exchange semester in Computer Science at NUS", "Research assistant to Prof. Daren Ler on meta-learning for LLMs", "Algorithms, ML, databases and statistical learning"] },
  { name: "Sydney", short: "Main university", when: "2025 to 2028", x: 270, y: 245, left: false,
    title: "University, work and community",
    points: ["Advanced Computing at USYD as a Dalyell Scholar", "Technology Intern at Deloitte, 2025", "Google Developers Club, USYD Robotics, StartupLink", "SEEK Top 100 Future Leaders · Sydney Citizen Award"] },
];

function CitiesMap({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  return (
    <svg viewBox="0 0 420 300" className="h-full w-full">
      {[["M70 70 Q 100 150 170 160", 0.2], ["M170 160 Q 260 150 270 245", 0.8]].map(([d, delay]) => (
        <g key={d as string}>
          <path d={d as string} fill="none" stroke="var(--border)" strokeWidth="2" />
          <motion.path d={d as string} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: delay as number, ease }} />
          <circle r="3.5" fill="var(--accent)">
            <animateMotion dur="3s" repeatCount="indefinite" path={d as string} />
          </circle>
        </g>
      ))}
      {cities.map((p, i) => {
        const on = i === active;
        const tx = p.left ? p.x - 16 : p.x + 18;
        return (
          <g key={p.name} onClick={() => onPick(i)} onMouseEnter={() => onPick(i)} className="cursor-pointer">
            <circle cx={p.x} cy={p.y} r="30" fill="transparent" />
            <circle cx={p.x} cy={p.y} r="16" fill="var(--accent)" opacity="0.15">
              <animate attributeName="r" values="8;22;8" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.35;0;0.35" dur="2.6s" repeatCount="indefinite" />
            </circle>
            <circle cx={p.x} cy={p.y} r={on ? 9 : 6} fill={on ? "var(--accent)" : "var(--foreground)"} stroke="var(--card)" strokeWidth="3" style={{ transition: "all .3s" }} />
            <text x={tx} y={p.left ? p.y + 24 : p.y - 3} textAnchor={p.left ? "end" : "start"} fontSize={on ? 17 : 15} fontWeight="700"
              fill={on ? "var(--accent)" : "var(--foreground)"} style={{ transition: "all .3s" }}>{p.name}</text>
            <text x={tx} y={p.left ? p.y + 41 : p.y + 15} textAnchor={p.left ? "end" : "start"} fontSize="11.5" fill="var(--muted-foreground)">{p.short}</text>
          </g>
        );
      })}
    </svg>
  );
}

function CityStory() {
  const [active, setActive] = useState(2);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => setActive(a => (a + 1) % cities.length), 4500);
    return () => clearInterval(id);
  }, [auto]);
  const pick = (i: number) => { setAuto(false); setActive(i); };
  const c = cities[active];
  return (
    <div className="flex h-full flex-col gap-4 md:flex-row">
      <div className="flex flex-col md:w-[58%]">
        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Jaipur → Singapore → Sydney</div>
        <div className="mt-2 h-[230px] md:h-[300px]"><CitiesMap active={active} onPick={pick} /></div>
      </div>
      <div className="flex flex-col rounded-2xl bg-surface p-6 md:w-[42%]">
        <div className="flex gap-1">
          {cities.map((x, i) => (
            <button key={x.name} onClick={() => pick(i)} className={`relative h-1.5 flex-1 overflow-hidden rounded-full ${i === active ? "bg-accent/25" : "bg-border"}`} aria-label={x.name}>
              {i === active && auto && <motion.span key={active} className="absolute inset-y-0 left-0 bg-accent" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 4.5, ease: "linear" }} />}
              {i === active && !auto && <span className="absolute inset-0 bg-accent" />}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={c.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }} className="mt-5 flex-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-accent">{c.when}</div>
            <div className="mt-1 font-display text-4xl leading-none">{c.name}</div>
            <div className="mt-2 text-sm font-semibold">{c.title}</div>
            <ul className="mt-4 space-y-2.5">
              {c.points.map(pt => (
                <li key={pt} className="flex gap-2.5 text-sm leading-snug text-muted-foreground"><span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-accent" />{pt}</li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
        <div className="mt-4 text-[11px] text-muted-foreground">Tap a city to explore</div>
      </div>
    </div>
  );
}

function NowTicker() {
  const [i, setI] = useState(0);
  useEffect(() => { const id = window.setInterval(() => setI(v => (v + 1) % nowItems.length), 3200); return () => clearInterval(id); }, []);
  return (
    <div className="relative h-24 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4, ease }}
          className="font-display text-[1.6rem] leading-tight">
          {nowItems[i]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function Bento() {
  const card = "paper-card relative overflow-hidden p-6";
  return (
    <section id="glance" className="mx-auto max-w-6xl px-6 py-20">
      <Reveal className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Eyebrow>At a glance</Eyebrow>
          <h2 className="mt-4 font-display text-5xl leading-[1.02] md:text-6xl">The short version.</h2>
        </div>
        <p className="max-w-sm text-muted-foreground">Three cities, two research threads, one habit: turning open questions into things that run.</p>
      </Reveal>
      <div className="grid gap-4 md:auto-rows-[190px] md:grid-cols-4">
        <Reveal className={`${card} md:col-span-4 md:row-span-2`}>
          <CityStory />
        </Reveal>
        <Reveal delay={0.05} className={card}>
          <div className="font-display text-7xl leading-none"><CountUp to={3} /></div>
          <div className="mt-3 font-medium">Published papers</div>
          <div className="text-sm text-muted-foreground">Finance, LLMs and robotics</div>
        </Reveal>
        <Reveal delay={0.1} className={`${card} !border-transparent bg-foreground text-background`}>
          <Trophy className="h-5 w-5 text-accent" />
          <div className="mt-3 font-display text-6xl leading-none">Top <CountUp to={100} /></div>
          <div className="mt-2 text-sm text-background/70">SEEK Future Leaders 2027, across Australia</div>
        </Reveal>
        <Reveal delay={0.15} className={`${card} !border-transparent text-white`}>
          <div className="absolute inset-0 bg-gradient-to-br from-[#f2a03d] to-accent" />
          <div className="absolute inset-0 dot-bg opacity-25" />
          <div className="relative">
            <GraduationCap className="h-5 w-5" />
            <div className="mt-3 font-display text-5xl leading-none">Dalyell</div>
            <div className="mt-2 text-sm text-white/85">Scholar · USYD's elite program</div>
          </div>
        </Reveal>
        <Reveal delay={0.2} className={card}>
          <div className="font-display text-6xl leading-none">Top 4<span className="text-accent">×2</span></div>
          <div className="mt-3 font-medium">Datathon and hackathon</div>
          <div className="text-sm text-muted-foreground">Fields of 200+ and 150+</div>
        </Reveal>
        <Reveal delay={0.1} className={`${card} md:col-span-2`}>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Right now
          </div>
          <div className="mt-4"><NowTicker /></div>
        </Reveal>
        <Reveal delay={0.15} className={`${card} md:col-span-2`}>
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Daily drivers</div>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Python", "PyTorch", "HuggingFace", "LangChain", "ROS", "PyBullet", "Next.js", "Supabase", "PostgreSQL", "AWS"].map((s, i) => (
              <motion.span key={s} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.04 }}
                whileHover={{ y: -3 }} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-medium">{s}</motion.span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================== Experience timeline ============================== */
function ExpItem({ e, i }: { e: (typeof experience)[number]; i: number }) {
  const [open, setOpen] = useState(i === 0);
  return (
    <Reveal delay={0.05} className="relative pl-12 md:pl-16">
      <div className="absolute left-0 top-6 grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-accent shadow-sm md:left-1">
        <e.icon className="h-4 w-4" />
      </div>
      <div className="paper-card p-6 transition hover:border-accent/40 md:p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className={`rounded-full px-2.5 py-1 font-semibold ${e.tag === "Current" ? "bg-accent text-white" : "bg-secondary"}`}>{e.tag}</span>
          {e.period && <span className="text-muted-foreground">{e.period}</span>}
        </div>
        <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">{e.role}</h3>
        <div className="mt-1 text-sm"><span className="font-semibold">{e.org}</span> <span className="text-muted-foreground">· {e.where}</span></div>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{e.summary}</p>
        <AnimatePresence initial={false}>
          {open && e.more.length > 0 && (
            <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden">
              {e.more.map(m => <li key={m} className="mt-3 border-l-2 border-accent/50 pl-3 text-sm leading-relaxed text-muted-foreground">{m}</li>)}
            </motion.ul>
          )}
        </AnimatePresence>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">{e.tech.map(t => <Chip key={t}>{t}</Chip>)}</div>
          {e.more.length > 0 && (
            <button onClick={() => setOpen(o => !o)} className="inline-flex items-center gap-1 text-sm font-semibold hover:text-accent">
              {open ? <><Minus className="h-3.5 w-3.5" /> Less</> : <><Plus className="h-3.5 w-3.5" /> More</>}
            </button>
          )}
        </div>
      </div>
    </Reveal>
  );
}

function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Eyebrow>Experience</Eyebrow>
              <h2 className="mt-4 font-display text-5xl leading-[1.02] md:text-6xl">Where I've <em className="text-gradient pr-1">built and shipped.</em></h2>
              <p className="mt-5 text-muted-foreground">Industry, research and leadership roles across AI, robotics and data systems.</p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="paper-card p-4"><div className="font-display text-4xl"><CountUp to={6} /></div><div className="text-xs text-muted-foreground">roles</div></div>
                <div className="paper-card p-4"><div className="font-display text-4xl"><CountUp to={3} /></div><div className="text-xs text-muted-foreground">countries</div></div>
              </div>
            </Reveal>
          </div>
        </div>
        <div ref={ref} className="relative space-y-6 lg:col-span-8">
          <div className="absolute bottom-0 left-5 top-6 w-px bg-border md:left-6" />
          <motion.div style={{ scaleY }} className="absolute bottom-0 left-5 top-6 w-[2px] origin-top bg-gradient-to-b from-accent to-[#f2a03d] md:left-6" />
          {experience.map((e, i) => <ExpItem key={e.org + e.role} e={e} i={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ============================== Research demos ============================== */
function MetaDemo() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref);
  const data = ["IMDB", "SST-2", "Yelp", "Amazon", "Emotion", "Tweet", "Rotten T."];
  const strategies = ["Zero-shot", "Few-shot", "RAG"];
  const pick = [2, 0, 1, 1, 0, 2, 1];
  const [i, setI] = useState(0);
  useEffect(() => { if (!inView) return; const id = window.setInterval(() => setI(v => (v + 1) % data.length), 1700); return () => clearInterval(id); }, [inView]);
  const dy = (k: number) => 28 + k * 44;
  const sy = (k: number) => 90 + k * 80;
  return (
    <div>
      <svg ref={ref} viewBox="0 0 540 340" className="w-full">
        {data.map((d, k) => {
          const path = `M108 ${dy(k)} C 160 ${dy(k)}, 160 170, 205 170`;
          const on = k === i;
          return (
            <g key={d}>
              <path d={path} fill="none" stroke={on ? "#e0531f" : "rgba(255,255,255,0.14)"} strokeWidth={on ? 2.5 : 1.2} style={{ transition: "all .4s" }} />
              {on && <circle r="4" fill="#f2a03d"><animateMotion dur="0.9s" repeatCount="indefinite" path={path} /></circle>}
              <rect x="8" y={dy(k) - 15} width="100" height="30" rx="15" fill={on ? "#e0531f" : "rgba(255,255,255,0.06)"} stroke="rgba(255,255,255,0.15)" style={{ transition: "all .4s" }} />
              <text x="58" y={dy(k) + 4.5} textAnchor="middle" fontSize="12.5" fontWeight="600" fill="white">{d}</text>
            </g>
          );
        })}
        <rect x="205" y="132" width="112" height="76" rx="16" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.2)" />
        <text x="261" y="164" textAnchor="middle" fontSize="13" fontWeight="700" fill="white">Meta-features</text>
        <text x="261" y="184" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.55)">length · vocab · entropy</text>
        <path d="M317 170 L 350 170" stroke="#e0531f" strokeWidth="2.5" />
        <circle r="4" fill="#f2a03d"><animateMotion dur="0.7s" repeatCount="indefinite" path="M317 170 L 350 170" /></circle>
        <rect x="350" y="132" width="86" height="76" rx="16" fill="#e0531f" />
        <text x="393" y="164" textAnchor="middle" fontSize="13" fontWeight="700" fill="white">Random</text>
        <text x="393" y="181" textAnchor="middle" fontSize="13" fontWeight="700" fill="white">Forest</text>
        {strategies.map((s, k) => {
          const on = pick[i] === k;
          const path = `M436 170 C 460 170, 455 ${sy(k)}, 470 ${sy(k)}`;
          return (
            <g key={s}>
              <path d={path} fill="none" stroke={on ? "#e0531f" : "rgba(255,255,255,0.14)"} strokeWidth={on ? 2.5 : 1.2} style={{ transition: "all .4s" }} />
              <rect x="470" y={sy(k) - 16} width="64" height="32" rx="16" fill={on ? "white" : "rgba(255,255,255,0.06)"} stroke="rgba(255,255,255,0.2)" style={{ transition: "all .4s" }} />
              <text x="502" y={sy(k) + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={on ? "#1a1714" : "white"}>{s}</text>
            </g>
          );
        })}
      </svg>
      <div className="mt-3 flex items-center justify-between text-xs text-white/50">
        <span>Dataset <span className="font-semibold text-white">{data[i]}</span> → predicted <span className="font-semibold text-accent">{strategies[pick[i]]}</span></span>
        <span>Illustrative</span>
      </div>
    </div>
  );
}

type P = [number, number];
const BASE: P = [194, 268], L1 = 122, L2 = 116;
const H: P = [270, 140], A: P = [50, 132], G: P = [50, 168], LF: P = [50, 118], BN: P = [366, 205];
const easeIO = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const mix = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const seg = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
function armTarget(t: number): P {
  if (t < 0.12) return H;
  if (t < 0.3) return mix(H, A, easeIO(seg(t, 0.12, 0.3)));
  if (t < 0.38) return mix(A, G, easeIO(seg(t, 0.3, 0.38)));
  if (t < 0.44) return G;
  if (t < 0.52) return mix(G, LF, easeIO(seg(t, 0.44, 0.52)));
  if (t < 0.72) return mix(LF, BN, easeIO(seg(t, 0.52, 0.72)));
  if (t < 0.78) return BN;
  return mix(BN, H, easeIO(seg(t, 0.78, 1)));
}
function ik(T: P) {
  const [bx, by] = BASE;
  let dx = T[0] - bx, dy = T[1] - by;
  let d = Math.hypot(dx, dy);
  const max = L1 + L2 - 1;
  if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  const c2 = Math.min(1, Math.max(-1, (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
  let best: { e: P; w: P } | null = null;
  for (const a2 of [Math.acos(c2), -Math.acos(c2)]) {
    const a1 = Math.atan2(dy, dx) - Math.atan2(L2 * Math.sin(a2), L1 + L2 * Math.cos(a2));
    const e: P = [bx + L1 * Math.cos(a1), by + L1 * Math.sin(a1)];
    const w: P = [e[0] + L2 * Math.cos(a1 + a2), e[1] + L2 * Math.sin(a1 + a2)];
    if (!best || e[1] < best.e[1]) best = { e, w };
  }
  return best!;
}

function RobotDemo() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const tRef = useRef(0.02);
  const [t, setT] = useState(0.4);
  useAnimationFrame((_, delta) => {
    if (!inView || reduce) return;
    tRef.current = (tRef.current + Math.min(delta, 50) / 9500) % 1;
    setT(tRef.current);
  });
  const { e, w } = ik(armTarget(t));
  const gripping = t >= 0.38 && t < 0.72;
  const open = gripping ? 9 : 13;
  const instr = "pick the red bottle on the left";
  const typed = instr.slice(0, Math.round(instr.length * seg(t, 0, 0.1)));
  const showBoxes = t > 0.06 && t < 0.44;
  const phase = t < 0.06 ? "Parsing instruction" : t < 0.12 ? "Grounding with VLM" : t < 0.38 ? "Planning grasp" : t < 0.44 ? "Grasping" : t < 0.78 ? "Placing in bin" : "Done · next task";
  return (
    <div>
      <svg ref={ref} viewBox="0 0 430 310" className="w-full">
        <rect x="10" y="8" width="410" height="30" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" />
        <text x="24" y="28" fontSize="13" fontFamily="Geist Mono, monospace" fill="#f2a03d">{">"}</text>
        <text x="40" y="28" fontSize="13" fontFamily="Geist Mono, monospace" fill="white">{typed}{t < 0.12 && <tspan fill="#e0531f">▍</tspan>}</text>
        {/* shelf */}
        <rect x="14" y="200" width="156" height="6" rx="3" fill="rgba(255,255,255,0.3)" />
        <rect x="22" y="206" width="6" height="84" fill="rgba(255,255,255,0.15)" />
        <rect x="156" y="206" width="6" height="84" fill="rgba(255,255,255,0.15)" />
        {/* bottles */}
        {t < 0.44 && <g><rect x="42" y="166" width="16" height="34" rx="5" fill="#ef4444" /><rect x="46" y="160" width="8" height="8" rx="2" fill="#ef4444" /></g>}
        <rect x="82" y="166" width="16" height="34" rx="5" fill="#3b82f6" /><rect x="86" y="160" width="8" height="8" rx="2" fill="#3b82f6" />
        <rect x="122" y="166" width="16" height="34" rx="5" fill="#ef4444" /><rect x="126" y="160" width="8" height="8" rx="2" fill="#ef4444" />
        {/* VLM grounding boxes */}
        {showBoxes && (
          <g>
            <rect x="35" y="153" width="30" height="53" rx="4" fill="none" stroke="#f2a03d" strokeWidth="2" strokeDasharray="5 3" />
            <rect x="16" y="128" width="88" height="20" rx="5" fill="#e0531f" />
            <text x="60" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="white">red · left · 0.94</text>
            <rect x="115" y="153" width="30" height="53" rx="4" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="130" y="146" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.5)">0.31</text>
          </g>
        )}
        {/* bin */}
        <path d="M335 240 L 400 240 L 392 290 L 343 290 Z" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.3)" />
        {t >= 0.72 && <g><rect x="360" y="252" width="16" height="34" rx="5" fill="#ef4444" /><rect x="364" y="246" width="8" height="8" rx="2" fill="#ef4444" /></g>}
        {/* floor + base */}
        <line x1="10" y1="290" x2="420" y2="290" stroke="rgba(255,255,255,0.2)" />
        <rect x="170" y="266" width="48" height="24" rx="6" fill="rgba(255,255,255,0.18)" />
        {/* arm */}
        <line x1={BASE[0]} y1={BASE[1]} x2={e[0]} y2={e[1]} stroke="#f5f0e6" strokeWidth="13" strokeLinecap="round" />
        <line x1={e[0]} y1={e[1]} x2={w[0]} y2={w[1]} stroke="#f5f0e6" strokeWidth="10" strokeLinecap="round" />
        <circle cx={BASE[0]} cy={BASE[1]} r="9" fill="#e0531f" />
        <circle cx={e[0]} cy={e[1]} r="7.5" fill="#e0531f" />
        {/* carried bottle */}
        {gripping && t >= 0.44 && <g><rect x={w[0] - 8} y={w[1] - 4} width="16" height="34" rx="5" fill="#ef4444" /><rect x={w[0] - 4} y={w[1] - 10} width="8" height="8" rx="2" fill="#ef4444" /></g>}
        {/* gripper */}
        <line x1={w[0] - open} y1={w[1] - 6} x2={w[0] + open} y2={w[1] - 6} stroke="#f5f0e6" strokeWidth="5" strokeLinecap="round" />
        <line x1={w[0] - open} y1={w[1] - 6} x2={w[0] - open} y2={w[1] + 12} stroke="#f5f0e6" strokeWidth="4" strokeLinecap="round" />
        <line x1={w[0] + open} y1={w[1] - 6} x2={w[0] + open} y2={w[1] + 12} stroke="#f5f0e6" strokeWidth="4" strokeLinecap="round" />
        <circle cx={w[0]} cy={w[1] - 6} r="4" fill="#e0531f" />
      </svg>
      <div className="mt-3 flex items-center justify-between text-xs text-white/50">
        <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" /> <span className="font-semibold text-white">{phase}</span></span>
        <span>Simplified sketch of the PyBullet task</span>
      </div>
    </div>
  );
}

function Research() {
  const threads = [
    { n: "01", label: "Meta-learning", where: "NUS · with Prof. Daren Ler", title: "Picking the right LLM strategy, automatically",
      body: "Benchmark zero-shot, few-shot and RAG across 7 sentiment datasets, extract task meta-features, then train a Random Forest meta-learner to predict the best strategy for a new task.",
      points: ["7 datasets, macro F1", "5 meta-features per task", "Beats trial-and-error baselines"], demo: <MetaDemo /> },
    { n: "02", label: "VLM robotics", where: "CruvixAI", title: "Teaching a robot to fetch what you ask for",
      body: "A custom dual-arm robot drives through a simulated warehouse, asks a vision-language model what is on each shelf, and builds an inventory map. Name an item and it drives straight there, grasps it without disturbing its neighbours, and drops it at the station.",
      points: ["18 cupboards, 3 aisles, 72 objects", "Scan-then-fetch controller", "Hosted vs on-device VLM trade-off", "Main failure: near-identical colours"], demo: <RobotDemo /> },
  ];
  const [tab, setTab] = useState(0);
  const th = threads[tab];
  const pubs = [
    { status: "Published", year: "2024", title: "Optimizing Portfolio Management using Mean-Variance Optimization in Python", venue: "Innovative Research Thoughts · peer-reviewed", href: "https://www.researchgate.net/publication/374937334_Optimizing_Portfolio_Management_using_Mean-Variance_Optimization_in_Python" },
    { status: "Published", year: "2026", title: "Meta-Learning for Automatic LLM Strategy Selection", venue: "NUS research assistantship", href: "" },
    { status: "Published", year: "2026", title: "Language-Conditioned Robotic Pick-and-Place in Cluttered Warehouse Shelves Using Open Vision-Language Models", venue: "CruvixAI · simulation study · PDF", href: "/papers/vlm-warehouse-pick-and-place.pdf" },
  ];
  return (
    <section id="research" className="relative overflow-hidden bg-foreground py-28 text-background">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-accent/25 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow dark>Research</Eyebrow>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] md:text-7xl">Two threads, <em className="text-gradient pr-1">one north star.</em></h2>
          <p className="mx-auto mt-5 max-w-xl text-white/60">AI that picks the right strategy for a new problem, and then acts on it in the real world. Both demos below are live.</p>
        </Reveal>

        <div className="mt-12 flex justify-center">
          <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-1">
            {threads.map((x, k) => (
              <button key={x.n} onClick={() => setTab(k)} className="relative rounded-full px-5 py-2 text-sm font-medium">
                {tab === k && <motion.span layoutId="rtab" className="absolute inset-0 rounded-full bg-background" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                <span className={`relative ${tab === k ? "text-foreground" : "text-white/60"}`}>{x.n} · {x.label}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease }}
            className="mt-10 grid items-center gap-8 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="text-xs font-medium uppercase tracking-wider text-accent">Thread {th.n} · {th.where}</div>
              <h3 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{th.title}</h3>
              <p className="mt-5 leading-relaxed text-white/65">{th.body}</p>
              <ul className="mt-6 space-y-2.5">
                {th.points.map(p => (
                  <li key={p} className="flex items-center gap-3 text-sm"><span className="grid h-5 w-5 place-items-center rounded-full bg-accent/20 text-accent"><Check className="h-3 w-3" /></span>{p}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 md:p-7 lg:col-span-3">{th.demo}</div>
          </motion.div>
        </AnimatePresence>

        <Reveal className="mt-16">
          <div className="mb-4 text-xs font-medium uppercase tracking-wider text-white/50">Publications</div>
          <div className="divide-y divide-white/10 rounded-3xl border border-white/10">
            {pubs.map(p => (
              <a key={p.title} href={p.href || undefined} target={p.href ? "_blank" : undefined} rel="noreferrer" className={`group flex flex-col gap-2 p-5 transition hover:bg-white/[0.04] md:flex-row md:items-center md:gap-6 md:p-6 ${p.href ? "cursor-pointer" : ""}`}>
                <span className={`w-fit rounded-full px-2.5 py-1 text-xs font-semibold ${p.status === "Published" ? "bg-emerald-400/15 text-emerald-300" : "bg-accent/20 text-[#f2a03d]"}`}>{p.status}</span>
                <div className="flex-1">
                  <div className="font-display text-2xl leading-snug">{p.title}</div>
                  <div className="text-sm text-white/50">{p.venue}</div>
                </div>
                <div className="flex items-center gap-3 text-sm text-white/50">{p.year}{p.href && <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition group-hover:border-accent group-hover:bg-accent group-hover:text-white"><ArrowUpRight className="h-4 w-4" /></span>}</div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================== Projects (stacked) ============================== */
function StackCard({ p, i, n, progress }: { p: (typeof projects)[number]; i: number; n: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.035]);
  return (
    <div className="md:sticky" style={{ top: 110 + i * 26 }}>
      <motion.div style={{ scale, transformOrigin: "top center" }}
        className="paper-card grid overflow-hidden md:min-h-[420px] md:grid-cols-5">
        <div className="flex flex-col p-7 md:col-span-3 md:p-9">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span>{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {p.category}</span>
            {p.status && <span className="rounded-full bg-foreground px-2.5 py-1 font-semibold text-background">{p.status}</span>}
          </div>
          <h3 className="mt-5 font-display text-4xl leading-none md:text-6xl">{p.name}</h3>
          <div className="mt-3 text-sm"><span className="font-medium">{p.tagline}</span> <span className="text-muted-foreground">· {p.period}</span></div>
          <ul className="mt-5 flex-1 space-y-2.5">
            {p.bullets.map(b => <li key={b} className="flex gap-2.5 text-[15px] leading-relaxed text-muted-foreground"><span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-accent" />{b}</li>)}
          </ul>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">{p.tech.map(t => <Chip key={t}>{t}</Chip>)}</div>
            {p.url && (
              <a href={p.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:bg-accent">
                Visit {p.url.replace("https://", "")} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
        <div className="relative hidden min-h-[220px] overflow-hidden md:col-span-2 md:block" style={{ background: p.bg }}>
          <div className="absolute inset-0 dot-bg opacity-30" />
          <div className="absolute -bottom-10 -right-10 h-56 w-56 rounded-full bg-white/10" />
          <div className="absolute -left-8 top-10 h-32 w-32 rounded-full bg-white/10" />
          <div className="absolute inset-0 grid place-items-center">
            <motion.div whileHover={{ rotate: -8, scale: 1.08 }} className="grid h-28 w-28 place-items-center rounded-[2rem] border border-white/30 bg-white/15 text-white backdrop-blur-md">
              <p.icon className="h-12 w-12" />
            </motion.div>
          </div>
          <div className="absolute bottom-5 left-6 font-display text-2xl italic text-white/90">{p.name}</div>
        </div>
      </motion.div>
    </div>
  );
}

function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal className="mb-14 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Eyebrow>What I'm building</Eyebrow>
          <h2 className="mt-4 font-display text-5xl leading-[1.02] md:text-7xl">Where the work <em className="text-gradient pr-1">actually lives.</em></h2>
        </div>
        <p className="max-w-sm text-muted-foreground">Six things I designed, built and shipped, from a live SaaS to a robot that drives itself.</p>
      </Reveal>
      <div ref={ref} className="space-y-6 md:space-y-[14vh]">
        {projects.map((p, i) => <StackCard key={p.name} p={p} i={i} n={projects.length} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}

/* ============================== Recognition ============================== */
function Recognition() {
  return (
    <section className="border-y border-border bg-surface/70 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto mb-14 max-w-3xl text-center">
          <Eyebrow>Recognition</Eyebrow>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] md:text-7xl">Less slides, <em className="text-gradient pr-1">more building.</em></h2>
        </Reveal>
        <div className="mb-4 grid gap-4 lg:grid-cols-3">
          {featured.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <motion.div whileHover={{ y: -6 }}
                className={`relative h-full overflow-hidden rounded-[1.25rem] p-7 shadow-[var(--shadow-card)] ${f.tone === "dark" ? "bg-foreground text-background" : f.tone === "orange" ? "text-white" : "paper-card"}`}>
                {f.tone === "orange" && <div className="absolute inset-0 bg-gradient-to-br from-[#f2a03d] to-accent" />}
                {f.tone !== "light" && <div className="absolute inset-0 dot-bg opacity-20" />}
                <div className="relative">
                  <Award className={`h-6 w-6 ${f.tone === "dark" ? "text-accent" : f.tone === "orange" ? "text-white" : "text-accent"}`} />
                  <div className="mt-6 font-display text-7xl leading-none">{f.big}</div>
                  <div className={`text-sm ${f.tone === "light" ? "text-muted-foreground" : "opacity-75"}`}>{f.of}</div>
                  <div className="mt-6 text-lg font-semibold leading-snug">{f.title}</div>
                  <p className={`mt-2 text-sm leading-relaxed ${f.tone === "light" ? "text-muted-foreground" : "opacity-80"}`}>{f.body}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {honors.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.07}>
              <motion.div whileHover={{ y: -6 }} className="paper-card group h-full p-6">
                <div className="flex items-center justify-between text-xs text-muted-foreground"><h.icon className="h-5 w-5 text-accent" />{h.when}</div>
                <div className="mt-6 font-display text-6xl leading-none transition-colors group-hover:text-accent">{h.big}</div>
                <div className="text-sm text-muted-foreground">{h.of}</div>
                <div className="mt-5 font-semibold">{h.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.body}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {certs.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.07}>
              <div className="paper-card flex h-full gap-5 p-6">
                <div className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-[#76b900]/15 text-[#4f7d00]"><BookOpen className="h-5 w-5" /></div>
                <div>
                  <div className="text-xs text-muted-foreground">{c.by} · {c.when}</div>
                  <div className="mt-1 font-display text-2xl leading-tight">{c.title}</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================== Chat + build with me ============================== */
type Msg = { from: "bot" | "me"; text: React.ReactNode };
type ChatNode = { say: React.ReactNode[]; options?: { label: string; next: string }[] };
const link = "font-medium text-accent underline underline-offset-2";
const tree: Record<string, ChatNode> = {
  start: { say: ["Hey! I'm Sak, a tiny scripted version of Saksham.", "Who is this for?"],
    options: [{ label: "I'm hiring", next: "hire" }, { label: "Research collab", next: "research" }, { label: "Just curious", next: "curious" }] },
  hire: { say: ["Nice. I'm looking for AI, ML and robotics internships.", "Short version: NUS (meta-learning research), CruvixAI (VLM robotics), Deloitte (real-time data pipelines). Python, PyTorch, HuggingFace, ROS, Next.js."],
    options: [{ label: "Show me the work", next: "work" }, { label: "How do I reach you?", next: "contact" }] },
  research: { say: ["Love that. Three published papers so far, across finance, LLMs and robotics.", "Main threads: meta-learning that picks the best LLM prompting strategy per task, and robots that use vision-language models to find and fetch objects."],
    options: [{ label: "See the live demos", next: "researchLink" }, { label: "How do I reach you?", next: "contact" }] },
  curious: { say: [<>Fair! SEEK Top 100 Future Leader, Sydney Citizen Award, Dalyell Scholar, and I'm building <a href="https://thinkpost.ai" target="_blank" rel="noreferrer" className={link}>ThinkPost</a>, an AI LinkedIn content tool.</>, "Pro tip: press ⌘K (or Ctrl+K) anywhere on this site."],
    options: [{ label: "Show me the work", next: "work" }, { label: "Who are you, really?", next: "about" }] },
  work: { say: [<>Scroll to <a href="#projects" className={link}>What I'm building</a>. The cards stack as you scroll.</>], options: [{ label: "Start over", next: "start" }] },
  researchLink: { say: [<>Head to <a href="#research" className={link}>Research</a>. Both demos are live, and the robot arm is driven by real inverse kinematics.</>], options: [{ label: "Start over", next: "start" }] },
  about: { say: [<>Engineer, researcher, builder, organiser. <a href="#about" className={link}>Here's the longer version.</a></>], options: [{ label: "Start over", next: "start" }] },
  contact: { say: [<>Email is fastest: <a href={LINKS.email} className={link}>{EMAIL}</a>. I usually reply within a day.</>, <>Or find me on <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className={link}>LinkedIn</a>.</>],
    options: [{ label: "Start over", next: "start" }] },
};

function ChatBox() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [options, setOptions] = useState<ChatNode["options"]>([]);
  const [typing, setTyping] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const inView = useInView(boxRef, { once: true, margin: "-120px" });
  const timers = useRef<number[]>([]);
  const play = (key: string) => {
    const node = tree[key];
    setOptions([]);
    node.say.forEach((line, i) => {
      timers.current.push(window.setTimeout(() => setTyping(true), i * 900));
      timers.current.push(window.setTimeout(() => {
        setTyping(false);
        setMsgs(m => [...m, { from: "bot", text: line }]);
        if (i === node.say.length - 1) setOptions(node.options);
      }, i * 900 + 650));
    });
  };
  useEffect(() => { if (inView) play("start"); }, [inView]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => { const el = boxRef.current; if (el) el.scrollTop = el.scrollHeight; }, [msgs, typing, options]);
  const pick = (o: { label: string; next: string }) => {
    setMsgs(m => [...m, { from: "me", text: o.label }]);
    if (o.next === "start") setTimeout(() => { setMsgs([]); play("start"); }, 300);
    else play(o.next);
  };
  return (
    <div className="paper-card flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-3">
          <img src="/saksham.jpg" alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
          <div>
            <div className="text-sm font-semibold">Chat with Sak</div>
            <div className="text-xs text-muted-foreground">Usually knows the answer</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Live
        </span>
      </div>
      <div ref={boxRef} className="h-[380px] space-y-3 overflow-y-auto bg-surface px-5 py-5 lg:h-auto lg:min-h-[380px] lg:flex-1 lg:basis-0">
        <AnimatePresence initial={false}>
          {msgs.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.from === "me" ? "rounded-br-md bg-foreground text-background" : "rounded-bl-md border border-border bg-card"}`}>{m.text}</div>
            </motion.div>
          ))}
        </AnimatePresence>
        {typing && (
          <div className="flex">
            <div className="flex gap-1 rounded-2xl rounded-bl-md border border-border bg-card px-4 py-3.5">
              {[0, 1, 2].map(d => <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: `${d * 120}ms` }} />)}
            </div>
          </div>
        )}
        {!!options?.length && !typing && (
          <div className="flex flex-wrap justify-end gap-2 pt-1">
            {options.map(o => (
              <button key={o.label} onClick={() => pick(o)} className="rounded-full border border-accent/40 bg-card px-3.5 py-1.5 text-sm font-medium text-accent transition hover:bg-accent hover:text-white">{o.label}</button>
            ))}
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 border-t border-border px-5 py-3 text-sm text-muted-foreground">
        <span className="flex-1">Pick an option above, or</span>
        <a href={LINKS.email} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 font-medium text-foreground hover:bg-accent hover:text-white"><Send className="h-3.5 w-3.5" /> email the real one</a>
      </div>
    </div>
  );
}

function ChatSection() {
  const cards = [
    { tag: "Internship", title: "Build your AI or robotics team", cta: "Talk hiring", subject: "Internship opportunity" },
    { tag: "Research", title: "Build a research project", cta: "Propose a collab", subject: "Research collaboration" },
    { tag: "Side quest", title: "Build your idea", cta: "Pitch me", subject: "Let's build something" },
  ];
  return (
    <section id="chat" className="mx-auto max-w-6xl px-6 py-28">
      <div className="grid items-stretch gap-10 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <Eyebrow>One-to-one</Eyebrow>
          <h2 id="bwm" className="mt-4 font-display text-5xl leading-[1.02] md:text-[3.4rem] lg:whitespace-nowrap lg:text-[2.9rem] xl:text-[3.25rem]">What can you <em className="text-gradient whitespace-nowrap pr-1">build with me?</em></h2>
          <p className="mt-5 max-w-md text-muted-foreground">Pick a lane, or ask Sak first. Every card opens an email with the subject already filled in.</p>
          <div className="mt-8 space-y-3">
            {cards.map(c => (
              <a key={c.title} href={`${LINKS.email}?subject=${encodeURIComponent(c.subject)}`}
                className="paper-card group flex items-center justify-between gap-4 p-5 transition hover:-translate-y-0.5 hover:border-accent/50">
                <div>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium">{c.tag}</span>
                  <div className="mt-2 font-display text-2xl leading-tight">{c.title}</div>
                </div>
                <span className="grid h-11 w-11 flex-none place-items-center rounded-full border border-border transition group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="h-full"><ChatBox /></Reveal>
      </div>
    </section>
  );
}

/* ============================== About ============================== */
function About() {
  const selves = [
    { name: "The engineer", icon: Code2, body: "Ships production systems: real-time dashboards at Deloitte, ThinkPost on Next.js and Supabase, serverless AWS backends." },
    { name: "The researcher", icon: Microscope, body: "Asks why things fail. Meta-learning at NUS, VLM robotics at CruvixAI, and three published papers across finance, LLMs and robotics." },
    { name: "The builder", icon: Hammer, body: "Robots, rovers and hackathon MVPs. If it can be prototyped in a weekend, it probably has been." },
    { name: "The organiser", icon: Users, body: "Runs events at the Google Developers Club, and ran 100 to 200+ person events at USYD Robotics and StartupLink." },
  ];
  const edu = [
    { school: "University of Sydney", when: "Feb 2025 to Nov 2028", what: "Bachelor of Advanced Computing · Majors in Computer Science & Computational Data Science · Dalyell Scholar · UG High Honour Roll 2025",
      course: "Applied Data Science · Software Engineering & Design · Network Platforms · Operating Systems · Discrete Maths · Programming Languages · Computer Architecture" },
    { school: "National University of Singapore", when: "Jan 2026 to May 2026", what: "Exchange student, Computer Science, with a concurrent research assistantship under Prof. Daren Ler",
      course: "Algorithms · Machine Learning · Databases · Statistical Learning · Data Engineering" },
  ];
  const [sg, setSg] = useState(0);
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal className="mx-auto mb-14 max-w-3xl text-center">
        <Eyebrow>Who I am</Eyebrow>
        <h2 className="mt-5 font-display text-5xl leading-[1.02] md:text-7xl">Four selves, <em className="text-gradient pr-1">one practice.</em></h2>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">Research-first, engineering-honest. Tight loops between papers, code and the systems they run on.</p>
      </Reveal>
      <div className="mb-4 grid gap-4 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="relative h-full overflow-hidden rounded-[1.25rem] bg-foreground text-background">
            <div className="relative h-72 overflow-hidden">
              <motion.img src="/saksham-singapore.jpg" alt="Saksham at Marina Bay, Singapore" width={720} height={960} loading="lazy"
                initial={{ scale: 1.15 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease }}
                className="h-full w-full object-cover object-[center_42%]" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-foreground" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white backdrop-blur"><MapPin className="h-3 w-3" /> Marina Bay, Singapore · NUS exchange</span>
            </div>
            <div className="relative p-8 pt-2">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl" />
            <p className="relative font-display text-4xl leading-[1.1] md:text-[2.6rem]">
              I like problems that start as a <em className="text-gradient pr-1">research question</em> and end as something people can <em className="text-gradient pr-1">actually use.</em>
            </p>
            <div className="relative mt-10 grid grid-cols-2 gap-3 text-sm">
              {[["From", "Jaipur, India"], ["Based in", "Sydney"], ["Exchange", "NUS, Singapore"], ["Open to", "Internships"]].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-white/[0.06] px-3.5 py-3"><div className="text-xs text-background/50">{k}</div><div className="mt-0.5 font-medium">{v}</div></div>
              ))}
            </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-3">
          <div className="paper-card flex h-full flex-col justify-center p-8 md:p-10">
            <p className="font-display text-3xl leading-snug md:text-[2.1rem]">
              I'm Saksham, an AI engineer from Jaipur who likes building things that <em className="text-gradient pr-1">think, see and act.</em>
            </p>
            <div className="mt-6 space-y-5 text-[16px] leading-relaxed text-muted-foreground">
              <p>I moved to Sydney for a <span className="font-medium text-foreground">Bachelor of Advanced Computing</span> at the <span className="font-medium text-foreground">University of Sydney</span>, majoring in Computer Science and Computational Data Science as a Dalyell Scholar. A 2026 exchange semester at <span className="font-medium text-foreground">NUS</span> in Singapore turned into a research assistantship with Prof. Daren Ler, teaching models to choose their own best strategy for a new task.</p>
              <p>I'm happiest where research meets engineering. At <span className="font-medium text-foreground">CruvixAI</span> I built a dual-arm warehouse robot that uses vision-language models to find and fetch items off cluttered shelves. At <span className="font-medium text-foreground">Deloitte</span> in Sydney I built a live dashboard tracking machines across four factories. And on the side I'm building <a href="https://thinkpost.ai" target="_blank" rel="noreferrer" className="font-medium text-accent underline underline-offset-2">ThinkPost</a>, an AI tool that turns rough ideas into LinkedIn posts.</p>
              <p>Outside of code I help run events at the Google Developers Club, and I've organised hackathons for 100+ students.</p>
            </div>
            <div className="mt-7 border-t border-border pt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Honours</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {["SEEK Top 100 Future Leaders", "Quantium Top 10 Finalist", "Sydney Citizen Award", "Dalyell Scholar"].map((t, i) => (
                <motion.span key={t} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.08 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-sm font-medium text-background"><Award className="h-3.5 w-3.5 text-accent" />{t}</motion.span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {selves.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.06}>
            <div className="paper-card group relative h-full overflow-hidden p-6">
              <div className="absolute inset-0 translate-y-full bg-foreground transition-transform duration-500 ease-out group-hover:translate-y-0" />
              <div className="relative">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white"><s.icon className="h-5 w-5" /></div>
                <div className="mt-6 font-display text-3xl italic transition-colors duration-500 group-hover:text-background">{s.name}</div>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-background/70">{s.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {edu.map(e => (
          <Reveal key={e.school}>
            <div className="paper-card h-full p-7">
              <div className="flex items-center gap-2 text-xs font-medium text-accent"><GraduationCap className="h-4 w-4" /> {e.when}</div>
              <h3 className="mt-3 font-display text-3xl leading-tight">{e.school}</h3>
              <p className="mt-2 text-sm font-medium">{e.what}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.course}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-4">
        <div className="paper-card p-7">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h3 className="font-display text-3xl">The toolkit</h3>
            <div className="flex flex-wrap gap-1 rounded-full border border-border bg-surface p-1">
              {skills.map((g, k) => (
                <button key={g.group} onClick={() => setSg(k)} className="relative rounded-full px-4 py-1.5 text-sm font-medium">
                  {sg === k && <motion.span layoutId="skilltab" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />}
                  <span className={`relative inline-flex items-center gap-1.5 ${sg === k ? "text-background" : "text-muted-foreground"}`}><g.icon className="h-3.5 w-3.5" />{g.group}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 flex min-h-[90px] flex-wrap content-start gap-2">
            <AnimatePresence mode="popLayout">
              {skills[sg].items.map((s, i) => (
                <motion.span key={skills[sg].group + s} layout initial={{ opacity: 0, scale: 0.85, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ delay: i * 0.03 }} className="rounded-xl border border-border bg-surface px-3.5 py-2 text-sm font-medium">{s}</motion.span>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ============================== Closing + footer ============================== */
function Closing({ onCopy, copied }: { onCopy: () => void; copied: boolean }) {
  return (
    <section id="contact" className="px-4 pb-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-foreground px-6 py-24 text-center text-background md:py-32">
        <div className="absolute -top-32 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-accent/40 blur-[110px]" />
        <Reveal className="relative">
          <div className="text-sm text-background/60">AI engineer, researcher and robotics builder</div>
          <h2 className="mx-auto mt-5 max-w-4xl font-display text-5xl leading-[1] md:text-8xl">
            Let's build something that <em className="text-gradient pr-2">reasons and acts.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-background/70">Open to research collaborations, AI and robotics internships, and good conversations about where intelligent machines go next.</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Magnetic href={LINKS.email} className="rounded-full bg-background px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-accent hover:text-white">
              <Mail className="h-4 w-4" /> Email me
            </Magnetic>
            <button onClick={onCopy} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-medium transition hover:border-white/60">
              {copied ? <><Check className="h-4 w-4 text-emerald-400" /> Copied</> : <><Copy className="h-4 w-4" /> {EMAIL}</>}
            </button>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-medium transition hover:border-white/60">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const reach = [
    { icon: Mail, label: "Email", href: LINKS.email },
    { icon: Linkedin, label: "LinkedIn", href: LINKS.linkedin },
    { icon: Github, label: "GitHub", href: LINKS.github },
    { icon: Phone, label: "+61 478 242 775", href: LINKS.phone },
  ];
  return (
    <footer className="mx-auto max-w-6xl overflow-hidden px-6 pt-14">
      <div className="grid gap-10 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> Sydney · Singapore · Jaipur</p>
          <p className="mt-2 text-sm text-muted-foreground">Press <kbd className="rounded border border-border bg-card px-1.5 text-xs">⌘K</kbd> to jump anywhere.</p>
        </div>
        <div>
          <div className="text-sm font-semibold">Sitemap</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {sections.map(s => <li key={s.id}><a href={`#${s.id}`} className="hover:text-foreground">{s.label}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">How to reach me</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {reach.map(r => (
              <li key={r.label}><a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="inline-flex items-center gap-2 hover:text-foreground"><r.icon className="h-3.5 w-3.5" /> {r.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-12 flex flex-col justify-between gap-2 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row">
        <span>© 2026 Saksham Jain. All rights reserved.</span>
        <span>Designed and built in Sydney.</span>
      </div>
      <motion.div initial={{ y: "40%", opacity: 0 }} whileInView={{ y: "0%", opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease }}
        className="select-none whitespace-nowrap text-center font-display text-[15vw] italic leading-[0.8] tracking-tight text-foreground/[0.07] lg:text-[13.5rem]">
        Saksham Jain
      </motion.div>
    </footer>
  );
}

/* ============================== Page ============================== */
function Index() {
  const [palette, setPalette] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette(p => !p); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const copy = () => {
    navigator.clipboard?.writeText(EMAIL).catch(() => {});
    setCopied(true); setToast("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
    setTimeout(() => setToast(null), 2200);
  };
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen overflow-x-clip bg-background text-foreground">
        <Nav onOpenPalette={() => setPalette(true)} />
        <Hero />
        <Marquee />
        <Bento />
        <Experience />
        <Research />
        <Projects />
        <Recognition />
        <ChatSection />
        <About />
        <Closing onCopy={copy} copied={copied} />
        <Footer />
        <Palette open={palette} onClose={() => setPalette(false)} onCopy={copy} />
        <AnimatePresence>
          {toast && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background shadow-xl">
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-emerald-400" /> {toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
