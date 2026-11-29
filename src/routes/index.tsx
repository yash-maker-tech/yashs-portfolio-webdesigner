import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Mail,
  Phone,
  MessageCircle,
  Sparkles,
  Code2,
  Palette,
  Smartphone,
  Globe,
  ShoppingBag,
  GraduationCap,
  UtensilsCrossed,
  Cake,
  Pill,
  Search,
  Server,
  RefreshCw,
  Briefcase,
  User,
  Layers,
  Wrench,
  BarChart3,
  FolderKanban,
  MessageSquareQuote,
  CheckCircle2,
  Send,
  Github,
  Plus,
  Image as ImageIcon,
} from "lucide-react";

import anandImg from "@/assets/anand-classes.png.asset.json";
import hrImg from "@/assets/hr-classes.png.asset.json";
import yummyImg from "@/assets/yummy-cake.png.asset.json";
import vivantaImg from "@/assets/le-vivanta.png.asset.json";
import portSyncImg from "@/assets/portsync-dashboard.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yash Shinde — Website Designer & Developer" },
      {
        name: "description",
        content:
          "Portfolio of Yash Shinde — a website designer & developer crafting modern, responsive, business-focused web experiences.",
      },
      { property: "og:title", content: "Yash Shinde — Website Designer & Developer" },
      {
        property: "og:description",
        content:
          "Explore the journey, skills, services and projects of Yash Shinde, a website designer & developer building premium digital experiences.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

/* --------------------------------- Reveal --------------------------------- */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* -------------------------------- Counter --------------------------------- */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const dur = 1600;
          const start = performance.now();
          const step = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.round(eased * to));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          obs.disconnect();
        });
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/* --------------------------------- Nav ------------------------------------ */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["About", "intro"],
    ["Skills", "skills"],
    ["Services", "services"],
    ["Work", "portfolio"],
    ["Contact", "contact"],
  ];
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <nav className="glass flex items-center justify-between rounded-full px-3 py-2 pl-5">
          <a href="#top" className="flex items-center gap-2 font-bold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[color:var(--forest)] text-white text-sm">
              YS
            </span>
            <span className="hidden sm:block">Yash Shinde</span>
          </a>
          <ul className="hidden md:flex items-center gap-1">
            {links.map(([label, id]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground rounded-full hover:bg-white/40 transition"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--forest)] text-white text-sm font-semibold px-4 py-2 hover:bg-[color:var(--emerald)] transition"
          >
            Let's talk <ArrowRight className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------- Background ------------------------------- */
function FloatingOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-32 -left-20 h-[28rem] w-[28rem] rounded-full bg-[color:var(--emerald)]/30 blur-3xl animate-float-slow" />
      <div className="absolute top-1/3 -right-24 h-[32rem] w-[32rem] rounded-full bg-[color:var(--forest)]/25 blur-3xl animate-float-slower" />
      <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-emerald-200/40 blur-3xl animate-float-slow" />
      {/* Glass shards */}
      <div className="absolute top-24 right-10 h-32 w-32 rotate-12 rounded-3xl glass animate-float-slow" />
      <div className="absolute top-[60%] left-8 h-24 w-24 -rotate-6 rounded-2xl glass animate-float-slower" />
    </div>
  );
}

/* --------------------------------- Hero ----------------------------------- */
function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-20 px-4"
    >
      <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-semibold text-[color:var(--forest)]">
              <Sparkles className="h-3.5 w-3.5" /> Available for new projects
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.05]">
              Designing{" "}
              <span className="text-gradient-forest">Digital Experiences</span>{" "}
              That Help Businesses Grow
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground">
              I transform ideas into modern, responsive, and business-focused
              websites that create lasting impressions and deliver results.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--forest)] text-white font-semibold px-6 py-3 hover:bg-[color:var(--emerald)] transition shadow-lg shadow-emerald-900/20"
              >
                View My Work <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full glass-strong font-semibold px-6 py-3 hover:bg-white/80 transition text-[color:var(--forest)]"
              >
                Contact Me
              </a>
            </div>
          </Reveal>
          <Reveal delay={480}>
            <div className="mt-12 flex items-center gap-6 text-sm text-muted-foreground">
              <div>
                <div className="text-2xl font-bold text-foreground">6+</div>
                Years building
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <div className="text-2xl font-bold text-foreground">15+</div>
                Websites shipped
              </div>
              <div className="h-10 w-px bg-border hidden sm:block" />
              <div className="hidden sm:block">
                <div className="text-2xl font-bold text-foreground">100%</div>
                Client focus
              </div>
            </div>
          </Reveal>
        </div>

        {/* Glass identity card */}
        <Reveal delay={200}>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-300/50 to-[color:var(--forest)]/40 blur-2xl rounded-[2rem]" />
            <div className="relative glass-strong rounded-[2rem] p-8">
              <div className="flex items-center gap-4">
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[color:var(--forest)] to-[color:var(--emerald)] text-white text-2xl font-bold shadow-lg">
                  YS
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-[color:var(--emerald)] font-bold">
                    Portfolio
                  </div>
                  <div className="text-xl font-bold">Yash Shinde</div>
                  <div className="text-sm text-muted-foreground">
                    Website Designer & Developer
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { icon: Palette, label: "UI / UX" },
                  { icon: Code2, label: "React / JS" },
                  { icon: Smartphone, label: "Responsive" },
                  { icon: Globe, label: "Business Web" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="glass rounded-2xl p-3 flex items-center gap-2 text-sm font-medium"
                  >
                    <Icon className="h-4 w-4 text-[color:var(--emerald)]" />
                    {label}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl bg-[color:var(--forest)]/95 text-white p-4">
                <div className="text-sm">
                  <div className="font-semibold">Currently building</div>
                  <div className="text-emerald-200/90 text-xs">
                    Premium business websites
                  </div>
                </div>
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ Stop wrapper ------------------------------ */
function Stop({
  id,
  number,
  eyebrow,
  title,
  description,
  side = "left",
  children,
}: {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  side?: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative py-20 sm:py-28 px-4">
      <div className="mx-auto max-w-6xl relative">
        {/* Node dot on the road */}
        <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 -top-2 z-10">
          <span className="grid place-items-center h-12 w-12 rounded-full bg-white shadow-xl border border-[color:var(--emerald)]/30 animate-pulse-glow">
            <span className="grid place-items-center h-8 w-8 rounded-full bg-gradient-to-br from-[color:var(--forest)] to-[color:var(--emerald)] text-white text-xs font-bold">
              {number}
            </span>
          </span>
        </div>

        <div
          className={`grid lg:grid-cols-2 gap-10 lg:gap-20 items-start ${
            side === "right" ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <Reveal>
            <div className={side === "right" ? "lg:pl-10" : "lg:pr-10"}>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[color:var(--emerald)] uppercase">
                <span className="lg:hidden grid place-items-center h-6 w-6 rounded-full bg-[color:var(--forest)] text-white text-[10px]">
                  {number}
                </span>
                Stop {number} · {eyebrow}
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                {title}
              </h2>
              {description && (
                <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-md">
                  {description}
                </p>
              )}
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className={side === "right" ? "lg:pr-10" : "lg:pl-10"}>
              {children}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Roadmap line ------------------------------ */
function RoadmapBackbone({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px roadmap-line" />
      {children}
    </div>
  );
}

/* --------------------------------- Stops ---------------------------------- */
function Intro() {
  const items = [
    "Computer Science Engineering Student",
    "Website Designer & Developer",
    "Nearly six years of website development experience",
    "Focus on modern, business-oriented web design",
    "Passion for clean, responsive, user-focused experiences",
  ];
  return (
    <Stop
      id="intro"
      number="01"
      eyebrow="Introduction"
      title="Hi, I'm Yash. I design and build websites that work."
      description="A short look at who I am and what I care about as a builder of digital experiences."
      side="left"
    >
      <div className="glass-strong rounded-3xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <User className="h-5 w-5 text-[color:var(--emerald)]" />
          <span className="font-semibold">A quick about</span>
        </div>
        <ul className="space-y-4">
          {items.map((t) => (
            <li key={t} className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 mt-0.5 text-[color:var(--emerald)] shrink-0" />
              <span className="text-foreground/90">{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </Stop>
  );
}

function Skills() {
  const design = ["UI Design", "UX Design", "Responsive Design"];
  const dev = ["HTML", "CSS", "JavaScript", "React"];
  return (
    <Stop
      id="skills"
      number="02"
      eyebrow="Skills"
      title="A toolkit balanced between design craft and engineering."
      description="Designing the look. Building the logic. I work across both sides so the final product feels considered, end to end."
      side="right"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="glass-strong hover-lift rounded-3xl p-6">
          <Palette className="h-7 w-7 text-[color:var(--emerald)]" />
          <h3 className="mt-4 text-lg font-bold">Design</h3>
          <ul className="mt-4 space-y-2">
            {design.map((s) => (
              <li key={s} className="flex items-center gap-2 text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--emerald)]" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="glass-strong hover-lift rounded-3xl p-6">
          <Code2 className="h-7 w-7 text-[color:var(--emerald)]" />
          <h3 className="mt-4 text-lg font-bold">Development</h3>
          <ul className="mt-4 space-y-2">
            {dev.map((s) => (
              <li key={s} className="flex items-center gap-2 text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--emerald)]" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Stop>
  );
}

function Services() {
  const services = [
    { icon: Briefcase, label: "Business Websites" },
    { icon: User, label: "Portfolio Websites" },
    { icon: GraduationCap, label: "Educational Websites" },
    { icon: Layers, label: "Landing Pages" },
    { icon: UtensilsCrossed, label: "Restaurant Websites" },
    { icon: Cake, label: "Cake Shop Websites" },
    { icon: Pill, label: "Pharma Websites" },
    { icon: ShoppingBag, label: "E-commerce Websites" },
    { icon: RefreshCw, label: "Website Redesign" },
    { icon: Search, label: "SEO Optimization" },
    { icon: Server, label: "Domain & Hosting Setup" },
  ];
  return (
    <Stop
      id="services"
      number="03"
      eyebrow="Services"
      title="What I can build for you."
      description="From a clean landing page to a full business website — every project is tailored, responsive and built to convert."
      side="left"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        {services.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="glass hover-lift rounded-2xl p-5 flex items-center gap-4 group"
          >
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[color:var(--forest)] to-[color:var(--emerald)] text-white shrink-0 group-hover:scale-110 transition-transform">
              <Icon className="h-5 w-5" />
            </div>
            <span className="font-semibold text-sm sm:text-base">{label}</span>
          </div>
        ))}
      </div>
    </Stop>
  );
}

function Stats() {
  const stats = [
    { value: 15, suffix: "+", label: "Websites Designed", icon: FolderKanban },
    { value: 6, suffix: " yrs", label: "Building Experience", icon: BarChart3 },
    { value: 100, suffix: "%", label: "Responsive Builds", icon: Smartphone },
    { value: 100, suffix: "%", label: "Client Satisfaction Focus", icon: CheckCircle2 },
  ];
  return (
    <Stop
      id="stats"
      number="04"
      eyebrow="By the numbers"
      title="A track record built one project at a time."
      description="Each milestone is a real project, a real client, and a real outcome."
      side="right"
    >
      <div className="grid grid-cols-2 gap-4">
        {stats.map(({ value, suffix, label, icon: Icon }) => (
          <div
            key={label}
            className="glass-strong rounded-3xl p-6 hover-lift relative overflow-hidden"
          >
            <Icon className="h-6 w-6 text-[color:var(--emerald)]" />
            <div className="mt-3 text-4xl sm:text-5xl font-extrabold text-gradient-forest">
              <Counter to={value} suffix={suffix} />
            </div>
            <div className="mt-1 text-sm text-muted-foreground font-medium">
              {label}
            </div>
          </div>
        ))}
      </div>
    </Stop>
  );
}

/* ------------------------------- Portfolio -------------------------------- */
type Project = {
  title: string;
  category: string;
  description: string;
  features: string[];
  tech: string[];
  image?: string;
  url?: string;
};

// EASY EXPANSION: add a new object here to publish a new project card.
const projects: Project[] = [
  {
    title: "Anand Classes",
    category: "Educational Website",
    description:
      "India's most affordable & powerful learning platform for JEE, NEET & Board Exam aspirants — designed for clarity, speed and trust.",
    features: ["Course catalog", "Student dashboard", "Responsive hero", "SEO ready"],
    tech: ["React", "Tailwind", "JavaScript"],
    image: anandImg.url,
  },
  {
    title: "H.R. Classes",
    category: "Educational Website",
    description:
      "A premium identity for a 40-year-old institute in Virar — concept-based learning, faculty highlights and an admission enquiry flow.",
    features: ["Brand-led hero", "Programs & Results", "Gallery + Testimonials", "Enquiry CTA"],
    tech: ["React", "Tailwind", "CSS"],
    image: hrImg.url,
  },
  {
    title: "Yummy Cake Shop",
    category: "Restaurant / Bakery",
    description:
      "An indulgent dark-mode brand site for a Virar East cake shop — moody hero, glowing accents and a clear menu journey.",
    features: ["Cinematic hero", "Menu & Gallery", "Reviews section", "Contact CTA"],
    tech: ["HTML", "CSS", "JavaScript"],
    image: yummyImg.url,
  },
  {
    title: "Le Vivanta Hotel",
    category: "Hospitality Website",
    description:
      "A luxury hotel booking experience for Le Vivanta in Virar East — premium rooms, fine dining and a frictionless booking CTA.",
    features: ["Rooms & Restaurant", "Image gallery", "Booking flow", "Live chat widget"],
    tech: ["React", "Tailwind", "JavaScript"],
    image: vivantaImg.url,
  },
  {
    title: "Swastha Setu",
    category: "Healthcare Startup",
    description:
      "A prototype for a healthcare startup — Swastha Setu bridges the gap between patients and care providers with a modern, accessible digital platform.",
    features: ["Startup prototype", "Patient-first design", "Accessible UI", "Modern interface"],
    tech: ["Prototype", "UI/UX"],
    image: "/swasthsetu.png",
    url: "https://github.com/yash-maker-tech/Swastha-setu",
  },
  {
    title: "PortSync",
    category: "Enterprise Platform",
    description:
      "Smart Digital Twin & Intelligent Resource Platform for a GOES port — uniting vessel & berth management, 7-signal resource allocation, fleet tracking, warehouse dispatch, an interactive SVG Digital Twin and a What-If Disruption Simulation Engine.",
    features: ["Interactive Digital Twin", "Smart Resource Allocation", "Fleet & Container Tracking", "What-If Simulation Engine"],
    tech: ["React", "TypeScript", "Vite", "Tailwind", "Zustand"],
    image: portSyncImg.url,
    url: "https://github.com/yash-maker-tech/Port-sync",
  },
];


function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="glass-strong rounded-3xl overflow-hidden hover-lift group">
      {/* Screenshot area — placeholder ready for real image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-emerald-100 via-white to-emerald-50">
        {p.image ? (
          <img
            src={p.image}
            alt={p.title}
            className={`h-full w-full transition-transform duration-700 ${
              p.title === "PortSync"
                ? "object-contain bg-background"
                : "object-cover group-hover:scale-105"
            }`}
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl glass">
                <ImageIcon className="h-7 w-7 text-[color:var(--emerald)]" />
              </div>
              <div className="mt-3 text-sm font-semibold text-[color:var(--forest)]">
                Project screenshot
              </div>
              <div className="text-xs text-muted-foreground">
                Add your image here
              </div>
            </div>
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className="glass rounded-full px-3 py-1 text-xs font-bold text-[color:var(--forest)]">
            {p.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold">{p.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>

        <div className="mt-4">
          <div className="text-xs font-bold tracking-widest text-[color:var(--emerald)] uppercase mb-2">
            Features
          </div>
          <ul className="space-y-1.5">
            {p.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-[color:var(--emerald)] shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[color:var(--forest)]/10 text-[color:var(--forest)]"
            >
              {t}
            </span>
          ))}
        </div>

        <a
          href={p.url ?? "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[color:var(--forest)] hover:text-[color:var(--emerald)] transition"
        >
          {p.url?.includes("github.com") ? (
            <><Github className="h-4 w-4" /> View on GitHub</>
          ) : (
            <>Visit Project <ArrowRight className="h-4 w-4" /></>
          )}
        </a>
      </div>
    </article>
  );
}

function Portfolio_() {
  return (
    <Stop
      id="portfolio"
      number="05"
      eyebrow="Portfolio"
      title="Selected projects from the journey so far."
      description="A live showcase that grows as more projects ship. Each card has space for a real screenshot, description and stack."
      side="left"
    >
      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={i} p={p} />
        ))}
        {/* Add-more placeholder */}
        <div className="glass rounded-3xl border-2 border-dashed border-[color:var(--emerald)]/40 p-6 grid place-items-center min-h-[280px] text-center">
          <div>
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[color:var(--emerald)]/20 text-[color:var(--forest)]">
              <Plus className="h-6 w-6" />
            </div>
            <div className="mt-3 font-semibold text-[color:var(--forest)]">
              More projects coming
            </div>
            <div className="text-xs text-muted-foreground mt-1 max-w-[14rem]">
              New work gets added to this showcase as it ships.
            </div>
          </div>
        </div>
      </div>
    </Stop>
  );
}

function Testimonial() {
  return (
    <Stop
      id="testimonial"
      number="06"
      eyebrow="Client Feedback"
      title="What clients are saying."
      description="Real words from people I've built for."
      side="right"
    >
      <figure className="relative glass-strong rounded-3xl p-8 sm:p-10">
        <MessageSquareQuote className="absolute -top-4 -left-2 h-16 w-16 text-[color:var(--emerald)]/30" />
        <blockquote className="relative text-lg sm:text-xl font-medium leading-relaxed text-foreground/90">
          "Very satisfied with the work and looking forward to future
          collaborations."
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-[color:var(--forest)] to-[color:var(--emerald)] text-white font-bold">
            HR
          </div>
          <div>
            <div className="font-bold">H.R Classes</div>
            <div className="text-sm text-muted-foreground">Featured Client</div>
          </div>
        </figcaption>
      </figure>
    </Stop>
  );
}

function WhyMe() {
  const reasons = [
    { title: "Modern Design Approach", icon: Palette },
    { title: "Responsive Development", icon: Smartphone },
    { title: "Business-Oriented Solutions", icon: Briefcase },
    { title: "Fast Project Delivery", icon: Sparkles },
    { title: "Attention to Detail", icon: Wrench },
    { title: "User Experience Focus", icon: User },
  ];
  return (
    <Stop
      id="why"
      number="07"
      eyebrow="Why work with me"
      title="A partner, not just a builder."
      description="Six things you can expect when we work together — every project, every time."
      side="left"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        {reasons.map(({ title, icon: Icon }) => (
          <div key={title} className="glass hover-lift rounded-2xl p-5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[color:var(--forest)] text-white">
              <Icon className="h-5 w-5" />
            </div>
            <div className="mt-3 font-semibold">{title}</div>
          </div>
        ))}
      </div>
    </Stop>
  );
}

/* -------------------------------- Contact --------------------------------- */
function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) return;
    const subject = encodeURIComponent(`New inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.open(`mailto:yash2122008@gmail.com?subject=${subject}&body=${body}`, "_self");
    setSent(true);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <Stop
      id="contact"
      number="08"
      eyebrow="Contact"
      title="Let's build something great together."
      description="Drop a message or reach out directly — I usually reply within a day."
      side="right"
    >
      <div className="grid gap-4">
        <div className="grid sm:grid-cols-3 gap-3">
          <a
            href="mailto:yash2122008@gmail.com"
            className="glass hover-lift rounded-2xl p-4 flex items-center gap-3"
          >
            <Mail className="h-5 w-5 text-[color:var(--emerald)]" />
            <div className="min-w-0">
              <div className="text-xs text-muted-foreground">Email</div>
              <div className="text-sm font-semibold truncate">
                yash2122008@gmail.com
              </div>
            </div>
          </a>
          <a
            href="tel:+919987027567"
            className="glass hover-lift rounded-2xl p-4 flex items-center gap-3"
          >
            <Phone className="h-5 w-5 text-[color:var(--emerald)]" />
            <div>
              <div className="text-xs text-muted-foreground">Phone</div>
              <div className="text-sm font-semibold">+91 99870 27567</div>
            </div>
          </a>
          <a
            href="https://wa.me/919987027567"
            target="_blank"
            rel="noreferrer"
            className="glass hover-lift rounded-2xl p-4 flex items-center gap-3"
          >
            <MessageCircle className="h-5 w-5 text-[color:var(--emerald)]" />
            <div>
              <div className="text-xs text-muted-foreground">WhatsApp</div>
              <div className="text-sm font-semibold">+91 99870 27567</div>
            </div>
          </a>
        </div>

        <form
          onSubmit={onSubmit}
          className="glass-strong rounded-3xl p-6 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground">
                Your name
              </span>
              <input
                name="name"
                required
                maxLength={100}
                className="mt-1 w-full rounded-xl bg-white/60 border border-border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[color:var(--ring)]"
                placeholder="Jane Doe"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground">
                Email
              </span>
              <input
                type="email"
                name="email"
                required
                maxLength={255}
                className="mt-1 w-full rounded-xl bg-white/60 border border-border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[color:var(--ring)]"
                placeholder="you@email.com"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-semibold text-muted-foreground">
              Message
            </span>
            <textarea
              name="message"
              required
              maxLength={1000}
              rows={4}
              className="mt-1 w-full rounded-xl bg-white/60 border border-border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[color:var(--ring)] resize-none"
              placeholder="Tell me about your project…"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[color:var(--forest)] text-white font-semibold px-6 py-3 hover:bg-[color:var(--emerald)] transition"
            >
              <Send className="h-4 w-4" /> Send Message
            </button>
            <a
              href="https://wa.me/919987027567"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 text-white font-semibold px-6 py-3 hover:bg-emerald-600 transition"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href="mailto:yash2122008@gmail.com"
              className="inline-flex items-center gap-2 rounded-full glass-strong text-[color:var(--forest)] font-semibold px-6 py-3 hover:bg-white/80 transition"
            >
              <Mail className="h-4 w-4" /> Email Me
            </a>
            {sent && (
              <span className="text-sm text-[color:var(--emerald)] font-semibold">
                Opening your mail client…
              </span>
            )}
          </div>
        </form>
      </div>
    </Stop>
  );
}

/* --------------------------------- Footer --------------------------------- */
function Footer() {
  return (
    <footer className="px-4 pb-10 pt-20">
      <div className="mx-auto max-w-6xl glass-strong rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[color:var(--forest)] to-[color:var(--emerald)] text-white font-bold">
            YS
          </div>
          <div>
            <div className="font-bold">Yash Shinde</div>
            <div className="text-xs text-muted-foreground">
              Website Designer & Developer
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/yash-maker-tech"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-10 w-10 place-items-center rounded-full glass hover:bg-white/80 transition"
          >
            <Github className="h-4 w-4 text-[color:var(--forest)]" />
          </a>
          <a
            href="https://wa.me/919987027567"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="grid h-10 w-10 place-items-center rounded-full glass hover:bg-white/80 transition"
          >
            <MessageCircle className="h-4 w-4 text-[color:var(--forest)]" />
          </a>
        </div>
        <div className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Yash Shinde. Crafted with care.
        </div>
      </div>
    </footer>
  );
}

/* -------------------------- Loading splash screen ------------------------- */
function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <div
      className={`fixed inset-0 z-[100] grid place-items-center bg-gradient-to-br from-[color:var(--forest)] to-[color:var(--emerald)] transition-opacity duration-700 ${
        done ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="text-center text-white">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl glass text-white font-bold text-xl animate-pulse-glow">
          YS
        </div>
        <div className="mt-4 text-sm uppercase tracking-[0.4em] text-emerald-100/90">
          Loading portfolio
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- Page ----------------------------------- */
function Portfolio() {
  return (
    <div className="relative">
      <Loader />
      <FloatingOrbs />
      <Nav />
      <main>
        <Hero />
        <RoadmapBackbone>
          <Intro />
          <Skills />
          <Services />
          <Stats />
          <Portfolio_ />
          <Testimonial />
          <WhyMe />
          <Contact />
        </RoadmapBackbone>
      </main>
      <Footer />
    </div>
  );
}
