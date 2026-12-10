import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Menu, X, ChevronDown, Clock, Tag, TrendingUp } from "lucide-react";
import { motion, useInView } from "motion/react";

/* ─── Animation helpers ──────────────────────────────────────────── */
function useFadeInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: threshold });
  return { ref, inView };
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show:   { opacity: 1 },
};

const stagger = { show: { transition: { staggerChildren: 0.1 } } };

/* ─── Types ─────────────────────────────────────────────────────── */
interface WorkItem {
  id: string;
  index: string;
  client: string;
  title: string;
  category: string;
  year: string;
  imgId: string;
  color: string;
  tagline: string;
  scope: string;
  outcome: string;
  duration: string;
  tags: string[];
}

interface Service {
  index: string;
  title: string;
  desc: string;
  deliverables: string[];
}

interface TeamMember {
  name: string;
  role: string;
  imgId: string;
}

/* ─── Data ───────────────────────────────────────────────────────── */
const WORK: WorkItem[] = [
  {
    id: "w1",
    index: "01",
    client: "Verdigris Capital",
    title: "Rebranding a $4B asset manager for the next decade",
    category: "Brand Identity",
    year: "2024",
    imgId: "1779721010215-5dcc1a4c692f",
    color: "#2C3E30",
    tagline: "A brand built for the next generation of institutional capital.",
    scope: "We led a full identity overhaul — from positioning workshops and naming architecture through to a new visual system, motion guidelines, and investor communications suite. The brief was to modernise without abandoning the trust signals that took 30 years to build.",
    outcome: "Launched to institutional investors in Q1 2024. AUM grew 18% in the following two quarters. Internal adoption score (surveyed across 340 staff) reached 91%.",
    duration: "9 months",
    tags: ["Strategy", "Visual Identity", "Motion", "Print"],
  },
  {
    id: "w2",
    index: "02",
    client: "Stellarpath AI",
    title: "Product launch campaign reaching 2.3M users in 8 weeks",
    category: "Campaign",
    year: "2024",
    imgId: "1677442136019-21780ecad995",
    color: "#1A2540",
    tagline: "From zero to category-defining in eight weeks.",
    scope: "Integrated launch campaign spanning brand film, OOH, paid social, and a live event in three cities. We developed the campaign concept, wrote and directed all assets, and managed production across five specialist crews simultaneously.",
    outcome: "2.3M signups in the first 8 weeks. The launch film earned 4.1M organic views. Stellarpath closed a $60M Series B within 90 days of launch.",
    duration: "5 months",
    tags: ["Campaign Strategy", "Film & Direction", "OOH", "Social Content"],
  },
  {
    id: "w3",
    index: "03",
    client: "Maison Cléa",
    title: "Digital experience for a Paris-based luxury fragrance house",
    category: "Web & UX",
    year: "2023",
    imgId: "1594035910387-fea47794261f",
    color: "#3D2B1F",
    tagline: "A digital house as refined as the scents it holds.",
    scope: "End-to-end redesign of the e-commerce platform and editorial site. We rebuilt the information architecture, redesigned the product configurator, and created a bespoke design system that can be maintained by a two-person internal team.",
    outcome: "Conversion rate improved by 34%. Average session duration up 2.1×. The configurator alone drove €1.2M in bespoke orders in its first six months.",
    duration: "7 months",
    tags: ["UX Research", "Product Design", "Design System", "Webflow"],
  },
  {
    id: "w4",
    index: "04",
    client: "Northbridge Museum",
    title: "Wayfinding system and exhibition identity for 120,000 sq ft",
    category: "Environmental Design",
    year: "2023",
    imgId: "1774021804386-daa60d7a6043",
    color: "#2A2A35",
    tagline: "Guiding 800,000 annual visitors without saying a word too many.",
    scope: "Complete wayfinding system for a newly expanded museum campus — signage hierarchy, material specification, typographic system, and the visual language for four permanent exhibition spaces. Delivered in close collaboration with the architect and accessibility consultants.",
    outcome: "Visitor satisfaction scores rose from 71% to 88% in post-opening surveys. The wayfinding system won a D&AD Wood Pencil for Environmental Design.",
    duration: "11 months",
    tags: ["Wayfinding", "Environmental Graphics", "Typography", "Accessibility"],
  },
];

const SERVICES: Service[] = [
  {
    index: "01",
    title: "Brand Identity",
    desc: "We build the visual and verbal systems that make organisations unmistakable — from naming and positioning through every touchpoint.",
    deliverables: ["Strategy & Positioning", "Visual Identity", "Voice & Tone", "Brand Guidelines"],
  },
  {
    index: "02",
    title: "Digital Experience",
    desc: "Interfaces that reduce friction and increase conviction. We design and build products that earn trust at every interaction.",
    deliverables: ["UX Research", "Product Design", "Web Development", "Design Systems"],
  },
  {
    index: "03",
    title: "Campaigns",
    desc: "Integrated campaigns built around a single, charged idea. We move from strategy to production without losing the thread.",
    deliverables: ["Creative Strategy", "Art Direction", "Content Production", "Media Planning"],
  },
  {
    index: "04",
    title: "Motion & Film",
    desc: "Stories that move. From brand films to UI micro-interactions, we shape time as carefully as we shape space.",
    deliverables: ["Brand Film", "Motion Design", "Animation Systems", "Social Content"],
  },
];

const TEAM: TeamMember[] = [
  { name: "Esme Varga", role: "Creative Director", imgId: "1494790108377-be9c29b29330" },
  { name: "Tobias Ren", role: "Strategy Lead", imgId: "1500648767791-00dcc994a43e" },
  { name: "Nadia Osei", role: "Head of Experience", imgId: "1531746020798-e6953c6e8e04" },
  { name: "Luca Ferretti", role: "Technical Director", imgId: "1507003211169-0a1dd7228f2d" },
];

const STATS = [
  { value: "130+", label: "Projects delivered" },
  { value: "18", label: "Years in practice" },
  { value: "94%", label: "Client return rate" },
  { value: "3", label: "Continents" },
];

/* ─── Helpers ────────────────────────────────────────────────────── */
function unsplash(id: string, w: number, h: number) {
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=75`;
}

/* ─── Skip Link ──────────────────────────────────────────────────── */
function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:rounded"
    >
      Skip to main content
    </a>
  );
}

/* ─── Nav ────────────────────────────────────────────────────────── */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-sm border-b border-border shadow-sm" : "bg-transparent"
      }`}
    >
      <nav aria-label="Primary navigation" className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#main-content" className="font-display font-black text-xl tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          FORMA<span className="text-accent">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-1.5 bg-primary text-primary-foreground font-mono text-sm px-4 py-2 rounded hover:bg-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          aria-label="Start a project with Forma"
        >
          Start a project <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded text-foreground hover:bg-secondary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="md:hidden bg-background border-t border-border px-6 pb-6"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <ul className="flex flex-col gap-1 pt-4" role="list">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block font-mono text-sm py-2.5 text-foreground hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground font-mono text-sm px-4 py-3 rounded hover:bg-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Start a project <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-screen flex flex-col justify-end pb-20 px-6 lg:px-10 pt-32 overflow-hidden"
    >
      {/* Background image with overlay — explicit dimensions to prevent CLS */}
      <div className="absolute inset-0 bg-foreground" aria-hidden="true">
        <img
          src={unsplash("1497366216548-37526070297c", 1600, 900)}
          alt=""
          width={1600}
          height={900}
          className="w-full h-full object-cover opacity-30"
          // @ts-ignore — fetchpriority is valid HTML but React 18 types don't include it yet
          fetchpriority="high"
          decoding="async"
        />
      </div>

      <motion.div
        className="relative z-10 max-w-7xl mx-auto w-full"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          <div className="lg:col-span-8">
            <motion.p
              variants={fadeUp} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-xs text-primary-foreground/60 tracking-widest uppercase mb-6"
            >
              Creative Agency — Est. 2006
            </motion.p>
            <motion.h1
              id="hero-heading"
              variants={fadeUp} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-black text-5xl md:text-7xl lg:text-8xl text-primary-foreground leading-[0.92] tracking-tight"
            >
              We make<br />
              <em className="not-italic text-accent">work</em> that<br />
              works.
            </motion.h1>
          </div>
          <motion.div
            variants={fadeUp} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:pb-3"
          >
            <p className="text-primary-foreground/75 text-lg leading-relaxed max-w-sm">
              Forma is a brand and experience studio. We partner with ambitious organisations to build identity, craft digital products, and tell stories that move people.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-primary-foreground text-primary font-mono text-sm px-5 py-3 rounded hover:bg-accent hover:text-primary-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
              >
                View our work <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 border border-primary-foreground/40 text-primary-foreground font-mono text-sm px-5 py-3 rounded hover:border-primary-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
              >
                Our services
              </a>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } } }}
          className="mt-16 pt-8 border-t border-primary-foreground/20 grid grid-cols-2 md:grid-cols-4 gap-6"
          role="list" aria-label="Agency statistics"
        >
          {STATS.map((s) => (
            <motion.div
              key={s.label} role="listitem"
              variants={fadeUp} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-1"
            >
              <span className="font-display font-black text-3xl text-primary-foreground" aria-label={`${s.value} ${s.label}`}>
                {s.value}
              </span>
              <span className="font-mono text-xs text-primary-foreground/50 uppercase tracking-wider">
                {s.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-primary-foreground/40 animate-bounce" aria-hidden="true">
        <ChevronDown size={20} />
      </div>
    </section>
  );
}

/* ─── Project Modal ──────────────────────────────────────────────── */
function ProjectModal({ item, onClose }: { item: WorkItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${item.client}`}
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 w-full md:max-w-2xl max-h-[90vh] overflow-y-auto bg-background rounded-t-2xl md:rounded-2xl shadow-2xl flex flex-col">
        {/* Hero image */}
        <div className="relative aspect-[16/7] shrink-0 bg-secondary overflow-hidden rounded-t-2xl md:rounded-t-2xl">
          <img
            src={unsplash(item.imgId, 900, 394)}
            alt={`${item.client} project`}
            width={900}
            height={394}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(to top, ${item.color}bb 0%, transparent 55%)` }}
            aria-hidden="true"
          />
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X size={16} aria-hidden="true" />
          </button>
          {/* Index + year */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="font-mono text-xs text-white/70 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full">{item.index}</span>
            <span className="font-mono text-xs text-white/70 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full">{item.year}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-7 space-y-7">
          {/* Header */}
          <div>
            <p className="font-mono text-xs text-accent uppercase tracking-widest mb-2">{item.client} · {item.category}</p>
            <h3 className="font-display font-black text-2xl md:text-3xl text-foreground leading-tight mb-3">
              {item.title}
            </h3>
            <p className="text-muted-foreground text-base italic leading-relaxed">{item.tagline}</p>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 py-5 border-y border-border">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                <Clock size={12} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest">Duration</span>
              </div>
              <span className="font-display font-bold text-lg text-foreground">{item.duration}</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                <Tag size={12} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest">Category</span>
              </div>
              <span className="font-display font-bold text-lg text-foreground">{item.category}</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                <TrendingUp size={12} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest">Year</span>
              </div>
              <span className="font-display font-bold text-lg text-foreground">{item.year}</span>
            </div>
          </div>

          {/* Scope */}
          <div>
            <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">The brief</p>
            <p className="text-foreground text-base leading-relaxed">{item.scope}</p>
          </div>

          {/* Outcome */}
          <div className="bg-secondary rounded-xl p-5">
            <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">Outcome</p>
            <p className="text-foreground text-base leading-relaxed">{item.outcome}</p>
          </div>

          {/* Tags */}
          <div>
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-3">Disciplines</p>
            <div className="flex flex-wrap gap-2">
              {item.tags.map((t) => (
                <span key={t} className="font-mono text-xs text-foreground border border-border px-3 py-1 rounded-full">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground font-mono text-sm py-3.5 rounded-lg hover:bg-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Start a similar project <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Work ───────────────────────────────────────────────────────── */
function Work() {
  const [selected, setSelected] = useState<WorkItem | null>(null);
  const { ref, inView } = useFadeInView();

  return (
    <section id="work" aria-labelledby="work-heading" className="py-24 px-6 lg:px-10 bg-background">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.header
          className="flex items-end justify-between mb-14 gap-4"
          initial="hidden" animate={inView ? "show" : "hidden"}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          <div>
            <motion.p variants={fadeUp} transition={{ duration: 0.5, ease: [0.22,1,0.36,1] }}
              className="font-mono text-xs text-accent uppercase tracking-widest mb-3">Selected work</motion.p>
            <motion.h2 id="work-heading" variants={fadeUp} transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
              className="font-display font-black text-4xl md:text-5xl text-foreground leading-tight">
              Recent projects
            </motion.h2>
          </div>
          <motion.a
            variants={fadeIn} transition={{ duration: 0.5, delay: 0.2 }}
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
            aria-label="View all case studies"
          >
            All case studies <ArrowUpRight size={14} aria-hidden="true" />
          </motion.a>
        </motion.header>

        <motion.ol
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          aria-label="Case studies list"
          initial="hidden" animate={inView ? "show" : "hidden"}
          variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
        >
          {WORK.map((item, i) => (
            <WorkRow key={item.id} item={item} priority={i < 2} onOpen={() => setSelected(item)} />
          ))}
        </motion.ol>
      </div>

      {selected && <ProjectModal item={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function WorkRow({ item, priority, onOpen }: { item: WorkItem; priority: boolean; onOpen: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.li variants={fadeUp} transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }} className="group">
      <article
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="flex flex-col rounded-xl overflow-hidden border border-border cursor-pointer transition-shadow duration-300 hover:shadow-lg bg-card"
        aria-label={`${item.client}: ${item.title}`}
      >
        {/* Image */}
        <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
          <img
            src={unsplash(item.imgId, 720, 405)}
            alt={`${item.client} — ${item.category} project`}
            width={720}
            height={405}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className={`w-full h-full object-cover transition-transform duration-500 ${hovered ? "scale-105" : "scale-100"}`}
          />
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{ background: `linear-gradient(to top, ${item.color}cc 0%, transparent 60%)` }}
            aria-hidden="true"
          />
          <span className="absolute top-4 left-4 font-mono text-xs text-white/60 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
            {item.index}
          </span>
          <span className="absolute top-4 right-4 font-mono text-xs text-white/60 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
            {item.year}
          </span>
        </div>

        {/* Text */}
        <div className="flex items-start justify-between gap-4 p-5">
          <div className="min-w-0">
            <p className="font-mono text-xs text-muted-foreground mb-1.5">{item.client}</p>
            <h3 className="font-display font-bold text-lg text-foreground leading-snug group-hover:text-accent transition-colors">
              {item.title}
            </h3>
            <span className="inline-block mt-3 font-mono text-xs text-muted-foreground border border-border px-2 py-0.5 rounded-full">
              {item.category}
            </span>
          </div>
          <button
            onClick={onOpen}
            aria-label={`View case study: ${item.title}`}
            className={`flex-none flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-200 mt-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              hovered ? "bg-accent border-accent text-primary-foreground" : "border-border text-muted-foreground"
            }`}
          >
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
      </article>
    </motion.li>
  );
}

/* ─── Services ───────────────────────────────────────────────────── */
function Services() {
  const [active, setActive] = useState<string | null>(null);
  const { ref, inView } = useFadeInView();

  return (
    <section id="services" aria-labelledby="services-heading" className="py-24 px-6 lg:px-10 bg-secondary">
      <motion.div
        className="max-w-7xl mx-auto"
        ref={ref}
        initial="hidden" animate={inView ? "show" : "hidden"}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-14"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }} className="lg:col-span-6">
            <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">What we do</p>
            <h2 id="services-heading" className="font-display font-black text-4xl md:text-5xl text-foreground leading-tight">
              End-to-end creative capability
            </h2>
          </motion.div>
          <motion.div variants={fadeUp} transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }} className="lg:col-span-5 lg:col-start-8 flex items-end">
            <p className="text-muted-foreground text-base leading-relaxed">
              We keep our team intentionally small — senior specialists who own their craft and collaborate without hierarchy. Every project gets our best thinking, not a template.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="space-y-0" role="list" aria-label="Services offered"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
        >
          {SERVICES.map((svc) => (
            <motion.div key={svc.index} variants={fadeUp} transition={{ duration: 0.5, ease: [0.22,1,0.36,1] }}>
              <ServiceRow
                svc={svc}
                isOpen={active === svc.index}
                onToggle={() => setActive(active === svc.index ? null : svc.index)}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

function ServiceRow({
  svc,
  isOpen,
  onToggle,
}: {
  svc: Service;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentId = `service-content-${svc.index}`;
  const btnId = `service-btn-${svc.index}`;

  return (
    <div className="border-t border-border last:border-b" role="listitem">
      <button
        id={btnId}
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={onToggle}
        className="w-full flex items-center justify-between py-7 text-left group hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
      >
        <div className="flex items-baseline gap-6">
          <span className="font-mono text-xs text-muted-foreground w-6 shrink-0">{svc.index}</span>
          <span className="font-display font-bold text-2xl md:text-3xl text-foreground group-hover:text-accent transition-colors">
            {svc.title}
          </span>
        </div>
        <ChevronDown
          size={20}
          aria-hidden="true"
          className={`text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id={contentId}
        role="region"
        aria-labelledby={btnId}
        className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-64 pb-8" : "max-h-0"}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pl-0 md:pl-12">
          <p className="text-muted-foreground text-base leading-relaxed">{svc.desc}</p>
          <ul className="space-y-2" aria-label={`${svc.title} deliverables`}>
            {svc.deliverables.map((d) => (
              <li key={d} className="flex items-center gap-3 font-mono text-sm text-foreground">
                <span className="w-1 h-1 bg-accent rounded-full shrink-0" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ─── About ──────────────────────────────────────────────────────── */
function About() {
  const { ref: refTop, inView: inViewTop } = useFadeInView();
  const { ref: refImg, inView: inViewImg } = useFadeInView(0.1);
  const { ref: refTeam, inView: inViewTeam } = useFadeInView(0.1);

  return (
    <section id="about" aria-labelledby="about-heading" className="py-24 px-6 lg:px-10 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={refTop}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20"
          initial="hidden" animate={inViewTop ? "show" : "hidden"}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }} className="lg:col-span-5">
            <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">About Forma</p>
            <h2 id="about-heading" className="font-display font-black text-4xl md:text-5xl text-foreground leading-tight">
              Independent since 2006
            </h2>
          </motion.div>
          <motion.div variants={fadeUp} transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }} className="lg:col-span-6 lg:col-start-7 space-y-5 text-muted-foreground text-base leading-relaxed">
            <p>
              Forma began as a two-person design studio in Montréal. Eighteen years later, we remain independent — owned by the people who do the work, accountable only to our clients and our own standards.
            </p>
            <p>
              Our clients range from seed-stage startups rewriting their categories to century-old institutions modernising without losing what made them great. The common thread: ambition.
            </p>
          </motion.div>
        </motion.div>

        {/* Feature image */}
        <motion.div
          ref={refImg}
          className="relative rounded-xl overflow-hidden aspect-[16/7] mb-20 bg-secondary"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inViewImg ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
        >
          <img
            src={unsplash("1497366811353-6870744d04b2", 1400, 600)}
            alt="Forma studio — open-plan workspace with team members collaborating over large-format prints"
            width={1400}
            height={600}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" aria-hidden="true" />
        </motion.div>

        {/* Team */}
        <motion.div
          ref={refTeam}
          initial="hidden" animate={inViewTeam ? "show" : "hidden"}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.p variants={fadeUp} transition={{ duration: 0.5 }}
            className="font-mono text-xs text-accent uppercase tracking-widest mb-8">The team</motion.p>
          <motion.ul
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            aria-label="Team members" role="list"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
          >
            {TEAM.map((member) => (
              <motion.li
                key={member.name} role="listitem"
                variants={fadeUp} transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
                className="group"
              >
                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-secondary mb-4">
                  <img
                    src={unsplash(member.imgId, 300, 400)}
                    alt={`Portrait of ${member.name}, ${member.role} at Forma`}
                    width={300}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <p className="font-display font-bold text-base text-foreground">{member.name}</p>
                <p className="font-mono text-xs text-muted-foreground mt-0.5">{member.role}</p>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Project type picker data ───────────────────────────────────── */
const PROJECT_TYPES = [
  {
    id: "brand",
    label: "Brand Identity",
    icon: "✦",
    subtypes: ["Full Rebrand", "Logo & Mark", "Brand Guidelines", "Naming & Positioning", "Brand Refresh"],
  },
  {
    id: "digital",
    label: "Digital Experience",
    icon: "◈",
    subtypes: ["Website Design", "Product & App UI", "Design System", "E-commerce", "UX Research"],
  },
  {
    id: "campaign",
    label: "Campaign",
    icon: "◎",
    subtypes: ["Launch Campaign", "Brand Film", "OOH & Print", "Social Content", "Integrated Campaign"],
  },
  {
    id: "motion",
    label: "Motion & Film",
    icon: "▶",
    subtypes: ["Brand Film", "Motion System", "Social Reels", "Event Film", "Animation"],
  },
  {
    id: "environmental",
    label: "Environmental",
    icon: "⬡",
    subtypes: ["Wayfinding", "Exhibition Design", "Retail Identity", "Signage System", "Space Branding"],
  },
];

/* ─── Contact ────────────────────────────────────────────────────── */
function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", project: "", subtype: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);

  const activeType = PROJECT_TYPES.find((t) => t.id === values.project);

  function validate() {
    const e: Record<string, string> = {};
    if (!values.name.trim()) e.name = "Name is required";
    if (!values.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "Enter a valid email";
    if (!values.message.trim()) e.message = "Tell us about your project";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }

  const { ref, inView } = useFadeInView(0.1);

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-24 px-6 lg:px-10 bg-foreground">
      <motion.div
        className="max-w-7xl mx-auto"
        ref={ref}
        initial="hidden" animate={inView ? "show" : "hidden"}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <motion.div variants={fadeUp} transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }} className="lg:col-span-5">
            <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">Get in touch</p>
            <h2 id="contact-heading" className="font-display font-black text-4xl md:text-5xl text-primary-foreground leading-tight mb-6">
              Let&apos;s build something lasting.
            </h2>
            <p className="text-primary-foreground/60 text-base leading-relaxed mb-10">
              We take on a small number of new projects each year to ensure every engagement gets the attention it deserves. If you have something worth building, we want to hear about it.
            </p>

            <address className="not-italic space-y-4">
              <div>
                <p className="font-mono text-xs text-accent uppercase tracking-widest mb-1">Email</p>
                <a
                  href="mailto:hello@forma.studio"
                  className="font-display font-bold text-lg text-primary-foreground hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
                >
                  hello@forma.studio
                </a>
              </div>
              <div>
                <p className="font-mono text-xs text-accent uppercase tracking-widest mb-1">Offices</p>
                <p className="text-primary-foreground/60 font-mono text-sm">Montréal · London · Singapore</p>
              </div>
            </address>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }} className="lg:col-span-6 lg:col-start-7">
            {submitted ? (
              <div
                role="alert"
                aria-live="polite"
                className="h-full flex flex-col items-center justify-center text-center py-16"
              >
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-6" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 13l4 4L19 7" stroke="#BF3A1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-2xl text-primary-foreground mb-3">Message received</h3>
                <p className="text-primary-foreground/60 font-mono text-sm">
                  We read every message personally.<br />Expect a reply within 1–2 business days.
                </p>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                aria-label="Project enquiry form"
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    label="Your name"
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    error={errors.name}
                    onChange={(v) => setValues({ ...values, name: v })}
                  />
                  <FormField
                    label="Email address"
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    error={errors.email}
                    onChange={(v) => setValues({ ...values, email: v })}
                  />
                </div>
                {/* Step 1 — project type cards */}
                <div>
                  <p className="font-mono text-xs text-primary-foreground/60 uppercase tracking-widest mb-3">
                    Type of project
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2" role="group" aria-label="Select project type">
                    {PROJECT_TYPES.map((t) => {
                      const selected = values.project === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setValues({ ...values, project: t.id, subtype: "" })}
                          aria-pressed={selected}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                            selected
                              ? "bg-accent border-accent text-primary-foreground"
                              : "bg-white/5 border-white/10 text-primary-foreground/70 hover:border-white/30 hover:text-primary-foreground"
                          }`}
                        >
                          <span className="text-base leading-none" aria-hidden="true">{t.icon}</span>
                          <span className="font-mono text-xs">{t.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2 — subtypes (animated in) */}
                {activeType && (
                  <div>
                    <p className="font-mono text-xs text-primary-foreground/60 uppercase tracking-widest mb-3">
                      Specifically…
                    </p>
                    <div className="flex flex-wrap gap-2" role="group" aria-label={`${activeType.label} subtypes`}>
                      {activeType.subtypes.map((sub) => {
                        const selected = values.subtype === sub;
                        return (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => setValues({ ...values, subtype: selected ? "" : sub })}
                            aria-pressed={selected}
                            className={`font-mono text-xs px-3 py-1.5 rounded-full border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                              selected
                                ? "bg-primary-foreground text-primary border-primary-foreground"
                                : "bg-white/5 border-white/15 text-primary-foreground/70 hover:border-white/40 hover:text-primary-foreground"
                            }`}
                          >
                            {sub}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
                <div>
                  <label htmlFor="contact-message" className="block font-mono text-xs text-primary-foreground/60 uppercase tracking-widest mb-2">
                    Tell us about the project <span aria-hidden="true">*</span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    aria-required="true"
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    rows={5}
                    value={values.message}
                    onChange={(e) => setValues({ ...values, message: e.target.value })}
                    placeholder="What are you trying to achieve? What's the timeline?"
                    className={`w-full bg-white/5 border text-primary-foreground font-mono text-sm px-4 py-3 rounded resize-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent placeholder:text-primary-foreground/25 ${
                      errors.message ? "border-accent" : "border-white/10"
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="mt-1 font-mono text-xs text-accent">
                      {errors.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent text-primary-foreground font-mono text-sm py-4 rounded hover:bg-accent/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
                >
                  Send enquiry
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function FormField({
  label,
  id,
  type,
  autoComplete,
  value,
  error,
  onChange,
}: {
  label: string;
  id: string;
  type: string;
  autoComplete: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const errId = error ? `${id}-error` : undefined;
  return (
    <div>
      <label htmlFor={id} className="block font-mono text-xs text-primary-foreground/60 uppercase tracking-widest mb-2">
        {label} <span aria-hidden="true">*</span>
        <span className="sr-only">(required)</span>
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        required
        aria-required="true"
        aria-describedby={errId}
        aria-invalid={!!error}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full bg-white/5 border text-primary-foreground font-mono text-sm px-4 py-3 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent placeholder:text-primary-foreground/25 ${
          error ? "border-accent" : "border-white/10"
        }`}
      />
      {error && (
        <p id={errId} role="alert" className="mt-1 font-mono text-xs text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────── */
function Footer() {
  const { ref, inView } = useFadeInView(0.3);
  return (
    <footer className="bg-foreground border-t border-white/10 px-6 lg:px-10 py-10" role="contentinfo">
      <motion.div
        ref={ref}
        className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.5, ease: [0.22,1,0.36,1] }}
      >
        <div>
          <p className="font-display font-black text-lg text-primary-foreground tracking-tight">
            FORMA<span className="text-accent">.</span>
          </p>
          <p className="font-mono text-xs text-primary-foreground/40 mt-1">
            © {new Date().getFullYear()} Forma Studio Inc. All rights reserved.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-8 gap-y-2" role="list">
            {["Work", "Services", "About", "Contact", "Privacy"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="font-mono text-xs text-primary-foreground/40 hover:text-primary-foreground/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </motion.div>
    </footer>
  );
}

/* ─── Root ───────────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <SkipLink />
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Work />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
