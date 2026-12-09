import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowUpRight, ArrowDown, Mail, Linkedin, Phone, Github, MapPin, Plus, Minus,
  Bot, Microscope, Briefcase, Cpu, Rocket, Sparkles, Database, Gauge, Network, Wrench,
  Trophy, Award, GraduationCap, BookOpen, Send, Code2, Brain, Server, Sigma,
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

/* ================= Content ================= */
const EMAIL = "jain.saksham2006@gmail.com";
const LINKS = {
  email: `mailto:${EMAIL}`,
  linkedin: "https://linkedin.com/in/sakshamjainjpr/",
  github: "https://github.com/jainsaksham2006",
  phone: "tel:+61478242775",
};

type Item = {
  kind: "Experience" | "Projects" | "Honors";
  title: string; org: string; period: string; tag?: string;
  summary: string; more?: string[]; tech?: string[];
  icon: React.ComponentType<{ className?: string }>;
};

const work: Item[] = [
  { kind: "Experience", title: "AI Engineer Intern", org: "CruvixAI · Hyderabad", period: "Jun 2026 to Present", tag: "Current", icon: Bot,
    summary: "Building a PyBullet simulation where a robotic arm does pick-and-place on cluttered shelves, using open-source VLMs from HuggingFace to ground natural-language instructions to specific objects.",
    more: [
      "Designing a systematic evaluation framework across instruction complexity and clutter density to find VLM failure modes: similar-object confusion, vague-instruction sensitivity, partial occlusion.",
      "Authoring a research paper on grounding-accuracy benchmarks and failure analysis at the intersection of NLP and computer vision.",
    ],
    tech: ["PyBullet", "HuggingFace VLMs", "PyTorch", "Robotics"] },
  { kind: "Experience", title: "Research Assistant", org: "National University of Singapore · Prof. Daren Ler", period: "Mar 2026 to Present", tag: "Research", icon: Microscope,
    summary: "Investigating whether a meta-learning system can automatically pick the best LLM prompting strategy (zero-shot, few-shot, RAG) for a given NLP task.",
    more: [
      "Benchmarked three strategies across 7 sentiment datasets (IMDB, SST-2, Yelp, Amazon, Emotion, Tweet, Rotten Tomatoes) using macro F1.",
      "Extracted meta-features (text length, vocab size, training-set size, class entropy, label imbalance) and trained a Random Forest meta-learner that beats trial-and-error baselines.",
    ],
    tech: ["Meta-Learning", "LLMs", "Random Forest", "Python"] },
  { kind: "Experience", title: "Technology Intern", org: "Deloitte · India", period: "Jul 2025 to Dec 2025", tag: "Industry", icon: Briefcase,
    summary: "Architected and deployed a real-time manufacturing dashboard tracking machine performance across 4 factories, with live fault detection.",
    more: [
      "Built end-to-end pipelines that ingest multi-source JSON telemetry, standardise it, and surface clean metrics for operations teams.",
      "Wrote the project proposal (UI/UX, role-based access, estimates, phased delivery), approved by senior stakeholders.",
    ],
    tech: ["Python", "Data Pipelines", "Dashboarding", "RBAC"] },
  { kind: "Experience", title: "Executive Member", org: "USYD Robotics Club", period: "Aug 2025 to Dec 2025", tag: "Leadership", icon: Cpu,
    summary: "Represented USYD in RoboWars and the Autonomous Robotics Challenge with ROS, Arduino and Raspberry Pi systems.",
    more: ["Engineered the USRC × ANT61 Hackathon (100+ participants, 48 hours): a real-time satellite-threat-detection challenge in React, TypeScript and WebSockets, and judged all finals."],
    tech: ["ROS", "Arduino", "Raspberry Pi", "React"] },
  { kind: "Experience", title: "Executive Member", org: "StartupLink USYD", period: "Apr 2025 to Dec 2025", tag: "Leadership", icon: Rocket,
    summary: "Helped run Ignite, a 200+ participant flagship event on AI, MVP building and pitching: logistics, speakers and on-day execution.",
    more: ["Co-organised the StartupLink × Lyra × Build Club Hackathon around UN SDGs 3, 10 and 11."],
    tech: ["Event Ops", "Community"] },

  { kind: "Projects", title: "ThinkPost", org: "AI LinkedIn content SaaS", period: "Jan 2026 to Present", tag: "Live", icon: Sparkles,
    summary: "Full-stack platform that turns text, YouTube transcripts, PDFs and voice memos into structured LinkedIn posts.",
    more: [
      "Multiple post formats (Personal Story, Data Insight, Hot Take, How-To), hook-strength scoring, content calendar, drafts and analytics.",
      "Supabase auth, template system and admin dashboard, deployed on Vercel with a full marketing site.",
    ],
    tech: ["Next.js", "Supabase", "Groq API", "Vercel", "TypeScript"] },
  { kind: "Projects", title: "VLM Manipulation Pipeline", org: "Language to action for robot arms", period: "Jun 2026 to Present", tag: "Research", icon: Wrench,
    summary: "PyBullet robot arm doing language-conditioned pick-and-place on cluttered shelves, grounded by open-source VLMs.",
    tech: ["PyBullet", "HuggingFace", "VLM", "Python"] },
  { kind: "Projects", title: "Autonomous Tracked Robot", org: "Raspberry Pi rover", period: "Sep 2025 to Nov 2025", icon: Bot,
    summary: "Led the build end to end: chassis, ultrasonic, infrared and camera sensors, and Python control.",
    more: ["Autonomous navigation, real-time obstacle avoidance and remote operation through sensor fusion; mentored teammates in CV and autonomy."],
    tech: ["Raspberry Pi", "Python", "Computer Vision", "Sensor Fusion"] },
  { kind: "Projects", title: "Manufacturing Ops Dashboard", org: "Deloitte", period: "Jul 2025 to Dec 2025", icon: Gauge,
    summary: "Real-time monitoring across 4 factories with live fault detection over multi-source JSON telemetry.",
    tech: ["Python", "ETL", "Dashboarding"] },
  { kind: "Projects", title: "Strata Management Hub", org: "Full-stack property platform", period: "Mar 2025 to Jun 2025", icon: Database,
    summary: "Resident directories, levy tracking, maintenance workflows and automated notices on PHP, Neon Postgres and AWS serverless.",
    more: ["Session auth, multi-page DB integrations and Lambda / SNS / API Gateway workflows that cut admin steps for building managers."],
    tech: ["PHP", "PostgreSQL", "AWS Lambda", "Vercel"] },
  { kind: "Projects", title: "Mosaic", org: "SparkSoc × SoftSoc Hackathon", period: "Sep 2025", tag: "Top 4", icon: Network,
    summary: "Creative professional networking platform blending portfolios with social discovery, shipped in 24 hours.",
    tech: ["React", "TailwindCSS", "Node.js"] },

  { kind: "Honors", title: "Top 4 of 200+ · SUBAA × SUDATA Datathon", org: "University of Sydney", period: "Oct 2025", icon: Trophy,
    summary: "Sparse, synthetic logistics data. Engineered domain features (Fuel Efficiency Index, Congestion Stress, Logistics Resilience) with TabTransformers and XGBoost." },
  { kind: "Honors", title: "Top 4 of 150+ · SparkSoc × SoftSoc Hackathon", org: "University of Sydney", period: "Sep 2025", icon: Trophy,
    summary: "Built Mosaic in React, TailwindCSS and Node.js within 24 hours." },
  { kind: "Honors", title: "UG High Honour Roll 2025", org: "USYD School of Computer Science", period: "2025", icon: Award,
    summary: "High Distinction average in Computer Science." },
  { kind: "Honors", title: "Dalyell Scholar", org: "University of Sydney", period: "2025 to 2028", icon: GraduationCap,
    summary: "Selected for USYD's elite program for outstanding academic achievement, with accelerated, enriched coursework." },
];

/* ================= Helpers ================= */
const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
    {children}
  </motion.div>
);

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
    <span className="h-1.5 w-1.5 rounded-full bg-accent" />{children}
  </div>
);

const SectionHead = ({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) => (
  <Reveal className="mx-auto mb-14 max-w-3xl text-center">
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight md:text-6xl">{title}</h2>
    {sub && <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{sub}</p>}
  </Reveal>
);

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground/80">{children}</span>
);

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0; const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1100);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* ================= Nav ================= */
function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-foreground font-display text-lg italic text-background">S</span>
      <span className="text-[15px] font-semibold tracking-tight">Build with Saksham</span>
    </a>
  );
}

function Nav() {
  const links = [
    { href: "#top", label: "Home" },
    { href: "#building", label: "What I'm building" },
    { href: "#research", label: "Research" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-border bg-card/85 py-2 pl-4 pr-2 shadow-[var(--shadow-card)] backdrop-blur-xl">
        <Logo />
        <div className="hidden items-center gap-1 md:flex">
          {links.map(l => (
            <a key={l.href} href={l.href} className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition hover:bg-secondary hover:text-foreground">{l.label}</a>
          ))}
        </div>
        <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:bg-accent">
          Follow me <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </nav>
    </header>
  );
}

/* ================= Hero ================= */
function Hero() {
  const stats = [
    { big: <CountUp to={2} />, label: "Peer-reviewed papers", sub: "One published, one in progress" },
    { big: <>Top <CountUp to={4} /></>, label: "Twice, in fields of 150+", sub: "Datathon and hackathon" },
    { big: <CountUp to={3} />, label: "Countries, one practice", sub: "Sydney · Singapore · India" },
  ];
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-20 md:pt-44">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 -z-10 dot-bg opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative mx-auto h-28 w-28">
          {/* Swap this monogram for a photo: <img src="/saksham.jpg" className="h-full w-full rounded-full object-cover" /> */}
          <div className="grid h-full w-full place-items-center rounded-full bg-gradient-to-br from-[#f2a03d] to-accent font-display text-5xl italic text-white ring-[6px] ring-card shadow-[var(--shadow-glow)]">SJ</div>
          <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-card">
            <span className="h-3 w-3 animate-pulse rounded-full bg-emerald-500" />
          </span>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-7 text-lg">
          Hello, I am <span className="font-semibold">Saksham</span>! 👋
        </motion.p>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-1 text-sm text-muted-foreground">
          An AI engineer, researcher and robotics builder
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-8 font-display text-[3.4rem] leading-[0.95] tracking-tight md:text-[6.2rem]">
          The researcher who <em className="text-gradient pr-2">actually ships.</em>
        </motion.h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mx-auto mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>I study Advanced Computing at the University of Sydney as a Dalyell Scholar, research LLM strategy selection at NUS, and build language-grounded robot arms at CruvixAI.</p>
          <p>Most of my time goes into turning open research questions into systems that run: papers, pipelines, products and the odd robot.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href={LINKS.email} className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background shadow-lg transition hover:-translate-y-0.5 hover:bg-accent">
            <Mail className="h-4 w-4" /> Email me directly
          </a>
          <a href="#chat" className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium transition hover:border-foreground">
            Or chat with Sak <ArrowDown className="h-4 w-4" />
          </a>
        </motion.div>
      </div>

      <div className="mx-auto mt-20 grid max-w-5xl gap-4 px-6 md:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={0.1 * i}>
            <div className="paper-card h-full p-6 text-left">
              <div className="font-display text-5xl leading-none">{s.big}</div>
              <div className="mt-3 font-medium">{s.label}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.sub}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================= Chat with Sak ================= */
type Msg = { from: "bot" | "me"; text: React.ReactNode };
type Node = { say: React.ReactNode[]; options?: { label: string; next: string }[] };

const tree: Record<string, Node> = {
  start: { say: ["Hey! I'm Sak, a tiny scripted version of Saksham.", "Who is this for?"],
    options: [{ label: "I'm hiring", next: "hire" }, { label: "Research collab", next: "research" }, { label: "Just curious", next: "curious" }] },
  hire: { say: ["Nice. I'm looking for AI, ML and robotics internships.", "Short version: CruvixAI (VLM robotics), NUS (meta-learning research), Deloitte (real-time data pipelines). Python, PyTorch, HuggingFace, ROS, Next.js."],
    options: [{ label: "Show me the work", next: "work" }, { label: "How do I reach you?", next: "contact" }] },
  research: { say: ["Love that. Two live threads right now:", "1. Meta-learning that picks the best LLM prompting strategy per task.", "2. Grounding natural-language instructions into robot pick-and-place with VLMs."],
    options: [{ label: "Read about the research", next: "researchLink" }, { label: "How do I reach you?", next: "contact" }] },
  curious: { say: ["Fair! Fun facts: Dalyell Scholar, Top 4 in a datathon and a hackathon, and I'm building ThinkPost, an AI LinkedIn content tool.", "Want to see what I'm building?"],
    options: [{ label: "Yes, show me", next: "work" }, { label: "Who are you, really?", next: "about" }] },
  work: { say: [<>Scroll to <a href="#building" className="font-medium text-accent underline underline-offset-2">What I'm building</a>, it's filterable by experience, projects and honors.</>],
    options: [{ label: "Start over", next: "start" }] },
  researchLink: { say: [<>Head to the <a href="#research" className="font-medium text-accent underline underline-offset-2">Research</a> section for both pipelines and my publications.</>],
    options: [{ label: "Start over", next: "start" }] },
  about: { say: [<>Engineer, researcher, builder, organiser. <a href="#about" className="font-medium text-accent underline underline-offset-2">Here's the longer version.</a></>],
    options: [{ label: "Start over", next: "start" }] },
  contact: { say: [<>Email is fastest: <a href={LINKS.email} className="font-medium text-accent underline underline-offset-2">{EMAIL}</a>. I usually reply within a day.</>, <>Or on <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="font-medium text-accent underline underline-offset-2">LinkedIn</a>.</>],
    options: [{ label: "Start over", next: "start" }] },
};

function Chat() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [options, setOptions] = useState<Node["options"]>([]);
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
    <section id="chat" className="mx-auto max-w-3xl px-6 py-16">
      <Reveal>
        <div className="paper-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-foreground font-display text-lg italic text-background">S</span>
              <div>
                <div className="text-sm font-semibold">Chat with Sak</div>
                <div className="text-xs text-muted-foreground">Usually knows the answer</div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Live
            </span>
          </div>
          <div ref={boxRef} className="h-[360px] space-y-3 overflow-y-auto bg-surface px-5 py-5">
            <AnimatePresence initial={false}>
              {msgs.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.from === "me" ? "rounded-br-md bg-foreground text-background" : "rounded-bl-md border border-border bg-card"}`}>
                    {m.text}
                  </div>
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
                  <button key={o.label} onClick={() => pick(o)} className="rounded-full border border-accent/40 bg-card px-3.5 py-1.5 text-sm font-medium text-accent transition hover:bg-accent hover:text-white">
                    {o.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 border-t border-border px-5 py-3 text-sm text-muted-foreground">
            <span className="flex-1">Pick an option above, or</span>
            <a href={LINKS.email} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 font-medium text-foreground hover:bg-accent hover:text-white">
              <Send className="h-3.5 w-3.5" /> email the real one
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ================= Across teams ================= */
function Across() {
  const groups = [
    { role: "AI Engineer", note: "Vision-language robotics", orgs: ["CruvixAI"] },
    { role: "Researcher", note: "Meta-learning for LLMs", orgs: ["NUS", "Innovative Research Thoughts"] },
    { role: "Technologist", note: "Real-time data systems", orgs: ["Deloitte"] },
    { role: "Organiser", note: "Robotics and startups", orgs: ["USYD Robotics", "StartupLink"] },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionHead eyebrow="Generalist across teams" title={<>One builder, <em className="text-gradient pr-1">four kinds of rooms.</em></>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g, i) => (
          <Reveal key={g.role} delay={i * 0.06}>
            <div className="paper-card group h-full p-6 transition hover:-translate-y-1">
              <div className="text-xs font-medium uppercase tracking-wider text-accent">0{i + 1}</div>
              <div className="mt-3 font-display text-3xl">{g.role}</div>
              <div className="mt-1 text-sm text-muted-foreground">{g.note}</div>
              <div className="mt-6 flex flex-wrap gap-2">
                {g.orgs.map(o => <span key={o} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-semibold tracking-tight">{o}</span>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================= Research ================= */
function Flow({ steps, outs }: { steps: string[]; outs: string[] }) {
  return (
    <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
        {steps.map((s, i) => (
          <span key={s} className="flex items-center gap-2">
            <span className="rounded-full border border-border bg-card px-3 py-1.5">{s}</span>
            {i < steps.length - 1 && <span className="text-accent">→</span>}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {outs.map(o => <span key={o} className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">{o}</span>)}
      </div>
    </div>
  );
}

function Research() {
  const threads = [
    { n: "01", where: "NUS · with Prof. Daren Ler", title: "Meta-learning for automatic LLM strategy selection",
      body: "Benchmark zero-shot, few-shot and RAG across 7 sentiment datasets, extract task meta-features, then train a Random Forest meta-learner to predict the best strategy. Result: a measurable lift over trial-and-error, and less manual work deploying LLMs to new tasks.",
      steps: ["Task + dataset", "Meta-features", "RF meta-learner", "Strategy"], outs: ["Zero-shot", "Few-shot", "RAG", "Fine-tuning"] },
    { n: "02", where: "CruvixAI", title: "Language-conditioned robotic manipulation with VLMs",
      body: "A PyBullet arm picks objects off cluttered shelves while open-source VLMs ground instructions like “pick the red bottle on the left”. Systematic eval across instruction complexity and clutter density exposes where grounding breaks.",
      steps: ["Instruction", "VLM grounding", "Intent parser", "Pick action"], outs: ["Similar-object confusion", "Vague instructions", "Partial occlusion"] },
  ];
  const pubs = [
    { status: "Published", year: "2024", title: "Portfolio Optimization using Mean-Variance Analysis", venue: "Innovative Research Thoughts · peer-reviewed, also on ResearchGate" },
    { status: "In progress", year: "2026", title: "Meta-Learning for Automatic LLM Strategy Selection", venue: "NUS research assistantship" },
    { status: "In progress", year: "2026", title: "Language-Conditioned Robotic Manipulation with VLMs", venue: "CruvixAI engineering research" },
  ];
  return (
    <section id="research" className="border-y border-border bg-surface/60 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead eyebrow="Research" title={<>Two threads, <em className="text-gradient pr-1">one north star.</em></>}
          sub="AI that picks the right strategy for a new problem, and then acts on it in the real world." />
        <div className="grid gap-5 lg:grid-cols-2">
          {threads.map((t, i) => (
            <Reveal key={t.n} delay={i * 0.08}>
              <div className="paper-card h-full p-7">
                <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                  <span className="text-accent">Thread {t.n}</span><span>{t.where}</span>
                </div>
                <h3 className="mt-4 font-display text-3xl leading-tight">{t.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{t.body}</p>
                <Flow steps={t.steps} outs={t.outs} />
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <div className="paper-card divide-y divide-border">
            {pubs.map(p => (
              <div key={p.title} className="flex flex-col gap-2 p-5 md:flex-row md:items-center md:gap-6 md:p-6">
                <span className={`w-fit rounded-full px-2.5 py-1 text-xs font-semibold ${p.status === "Published" ? "bg-emerald-50 text-emerald-700" : "bg-accent/10 text-accent"}`}>{p.status}</span>
                <div className="flex-1">
                  <div className="font-display text-2xl leading-snug">{p.title}</div>
                  <div className="text-sm text-muted-foreground">{p.venue}</div>
                </div>
                <div className="text-sm font-medium text-muted-foreground">{p.year}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= Build with me ================= */
function BuildWithMe() {
  const cards = [
    { time: "Internship", title: "Build your AI or robotics team", body: "Looking for AI, ML and robotics internships. I bring research depth and ship production code.", cta: "Talk hiring", subject: "Internship opportunity" },
    { time: "Research", title: "Build a research project", body: "Open to collaborations on LLMs, meta-learning, VLMs and embodied AI. Happy to run experiments and write.", cta: "Propose a collab", subject: "Research collaboration" },
    { time: "Side quest", title: "Build your idea", body: "Got an idea that needs an AI-powered MVP? I've shipped full-stack products in a weekend.", cta: "Pitch me", subject: "Let's build something" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead eyebrow="One-to-one" title={<>What can you <em className="text-gradient pr-1">build with me?</em></>} />
      <div className="grid gap-5 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <a href={`${LINKS.email}?subject=${encodeURIComponent(c.subject)}`} className="paper-card group flex h-full flex-col p-7 transition hover:-translate-y-1 hover:border-accent/50">
              <span className="w-fit rounded-full bg-secondary px-3 py-1 text-xs font-medium">{c.time}</span>
              <h3 className="mt-5 font-display text-3xl leading-tight">{c.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">{c.body}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                {c.cta} <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================= What I'm building ================= */
function WorkCard({ it }: { it: Item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="paper-card flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent"><it.icon className="h-5 w-5" /></div>
        {it.tag && <span className="rounded-full bg-foreground px-2.5 py-1 text-[11px] font-semibold text-background">{it.tag}</span>}
      </div>
      <div className="mt-5 text-xs font-medium text-muted-foreground">{it.period}</div>
      <h3 className="mt-1 font-display text-[1.75rem] leading-tight">{it.title}</h3>
      <div className="text-sm font-medium">{it.org}</div>
      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{it.summary}</p>
      <AnimatePresence initial={false}>
        {open && it.more && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            {it.more.map(m => <li key={m} className="mt-3 border-l-2 border-accent/40 pl-3 text-sm leading-relaxed text-muted-foreground">{m}</li>)}
          </motion.ul>
        )}
      </AnimatePresence>
      <div className="mt-auto pt-5">
        {it.tech && <div className="flex flex-wrap gap-1.5">{it.tech.map(t => <Chip key={t}>{t}</Chip>)}</div>}
        {it.more && (
          <button onClick={() => setOpen(o => !o)} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-accent">
            {open ? <><Minus className="h-3.5 w-3.5" /> Less</> : <><Plus className="h-3.5 w-3.5" /> More detail</>}
          </button>
        )}
      </div>
    </div>
  );
}

function Building() {
  const tabs = ["Experience", "Projects", "Honors"] as const;
  const [tab, setTab] = useState<(typeof tabs)[number]>("Experience");
  const shown = work.filter(w => w.kind === tab);
  return (
    <section id="building" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead eyebrow="What I'm building" title={<>Where the work <em className="text-gradient pr-1">actually lives.</em></>} />
      <div className="mb-10 flex justify-center">
        <div className="inline-flex rounded-full border border-border bg-card p-1">
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)} className="relative rounded-full px-5 py-2 text-sm font-medium">
              {tab === t && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
              <span className={`relative ${tab === t ? "text-background" : "text-muted-foreground"}`}>{t}</span>
            </button>
          ))}
        </div>
      </div>
      <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map(it => <WorkCard key={it.title + it.org} it={it} />)}
      </motion.div>
    </section>
  );
}

/* ================= Certifications + toolkit ================= */
function Learning() {
  const certs = [
    { title: "NVIDIA DLI · Getting Started with Deep Learning", period: "Sep to Dec 2025", body: "Trained CNNs from scratch in PyTorch (MNIST, ASL), with augmentation, transfer learning and fine-tuning. Built BERT pipelines for tokenisation and QA." },
    { title: "NVIDIA DLI · Rapid Application Development with LLMs", period: "Aug to Dec 2025", body: "LLM apps with HuggingFace (embeddings, zero-shot classification, generation), multimodal pipelines (CLIP, diffusion) and LangChain agents." },
  ];
  const skills = [
    { icon: Code2, group: "Languages", items: ["Python", "Java", "C", "C++", "R", "Swift", "JavaScript", "HTML/CSS", "LaTeX"] },
    { icon: Brain, group: "Data & ML", items: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "HuggingFace", "LangChain", "SQL", "NoSQL", "Spark", "Airflow"] },
    { icon: Server, group: "Tools & platforms", items: ["Git", "Linux", "Node.js", "React", "PostgreSQL", "AWS", "Vercel", "Arduino", "Raspberry Pi", "ROS"] },
    { icon: Sigma, group: "Mathematics", items: ["Multivariable Calculus", "Linear Algebra", "Differential Equations", "Statistics & Probability"] },
  ];
  const [showAll, setShowAll] = useState(false);
  return (
    <section className="border-y border-border bg-surface/60 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead eyebrow="Notes from learning" title={<>Less slides, <em className="text-gradient pr-1">more building.</em></>} sub="Certifications, and the toolkit I actually reach for." />
        <div className="grid gap-5 md:grid-cols-2">
          {certs.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="paper-card h-full p-7">
                <div className="flex items-center gap-2 text-xs font-medium text-accent"><BookOpen className="h-4 w-4" /> {c.period}</div>
                <h3 className="mt-3 font-display text-2xl leading-tight">{c.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {skills.slice(0, showAll ? 4 : 2).map(g => (
            <Reveal key={g.group}>
              <div className="paper-card h-full p-7">
                <div className="flex items-center gap-3"><g.icon className="h-5 w-5 text-accent" /><h3 className="font-display text-2xl">{g.group}</h3></div>
                <div className="mt-4 flex flex-wrap gap-2">{g.items.map(s => <Chip key={s}>{s}</Chip>)}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 text-center">
          <button onClick={() => setShowAll(s => !s)} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-5 py-2 text-sm font-medium hover:border-foreground">
            {showAll ? <>Show less <Minus className="h-3.5 w-3.5" /></> : <>View 2 more <Plus className="h-3.5 w-3.5" /></>}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ================= Who I am ================= */
function About() {
  const selves = [
    { name: "The engineer", body: "Ships production systems: real-time dashboards at Deloitte, ThinkPost on Next.js and Supabase, serverless AWS backends." },
    { name: "The researcher", body: "Asks why things fail. Meta-learning at NUS, VLM grounding at CruvixAI, a peer-reviewed paper on portfolio optimisation." },
    { name: "The builder", body: "Robots, rovers and hackathon MVPs. If it can be prototyped in a weekend, it probably has been." },
    { name: "The organiser", body: "Ran events for 100 to 200+ people at USYD Robotics and StartupLink, and judged the finals." },
  ];
  const edu = [
    { school: "University of Sydney", when: "Feb 2025 to Nov 2028", what: "Bachelor of Advanced Computing · Computational Data Science & Computer Science · Dalyell Scholar · UG High Honour Roll 2025",
      course: "Applied Data Science · Software Engineering & Design · Network Platforms · Operating Systems · Discrete Maths · Programming Languages · Computer Architecture" },
    { school: "National University of Singapore", when: "Jan 2026 to May 2026", what: "Exchange student, Computer Science, with a concurrent research assistantship under Prof. Daren Ler",
      course: "Algorithms · Machine Learning · Databases · Statistical Learning · Data Engineering" },
  ];
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead eyebrow="Who I am" title={<>Four selves, <em className="text-gradient pr-1">one practice.</em></>}
        sub="Research-first, engineering-honest. Tight loops between papers, code and the systems they run on." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {selves.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.06}>
            <div className="paper-card h-full p-6">
              <div className="font-display text-3xl italic">{s.name}</div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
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
    </section>
  );
}

/* ================= Closing + Footer ================= */
function Closing() {
  return (
    <section id="contact" className="px-4 pb-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-foreground px-6 py-20 text-center text-background md:py-28">
        <div className="absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-accent/40 blur-[100px]" />
        <Reveal className="relative">
          <div className="text-sm text-background/60">AI engineer, researcher and robotics builder</div>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-5xl leading-[1.02] md:text-7xl">
            Let's build something that <em className="text-gradient pr-2">reasons and acts.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-background/70">Open to research collaborations, AI and robotics internships, and good conversations about where intelligent machines go next.</p>
          <a href={LINKS.email} className="mt-10 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:bg-accent hover:text-white">
            <Mail className="h-4 w-4" /> {EMAIL}
          </a>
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
  const sitemap = [["Home", "#top"], ["What I'm building", "#building"], ["Research", "#research"], ["About", "#about"], ["Contact", "#contact"]];
  return (
    <footer className="mx-auto max-w-6xl px-6 py-14">
      <div className="grid gap-10 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> Sydney · Singapore · Jaipur</p>
        </div>
        <div>
          <div className="text-sm font-semibold">Sitemap</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {sitemap.map(([l, h]) => <li key={h}><a href={h} className="hover:text-foreground">{l}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">How to reach me</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {reach.map(r => (
              <li key={r.label}>
                <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="inline-flex items-center gap-2 hover:text-foreground">
                  <r.icon className="h-3.5 w-3.5" /> {r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">© 2026 Saksham Jain. All rights reserved.</div>
    </footer>
  );
}

/* ================= Page ================= */
function Index() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Chat />
      <Across />
      <Research />
      <BuildWithMe />
      <Building />
      <Learning />
      <About />
      <Closing />
      <Footer />
    </main>
  );
}

