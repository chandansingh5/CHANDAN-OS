import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Home, Code2, Layers3, Sparkles, Cpu, Wrench, Mail, Zap, Rocket, ScanLine, Smartphone, UsersRound, Bot, ShieldCheck, Bug, CalendarClock, ArrowRight, ArrowUpRight, ExternalLink, Plus, Award, GraduationCap, Download, Sun, Moon, Pause, Play, ClipboardList, ListChecks, GitPullRequest } from "lucide-react";
import { EngineeringEcosystem } from "./Ecosystem";
import {
  aiProjects,
  awards,
  experience,
  homeMetrics,
  innovations,
  navigation,
  projectContributions,
  products,
  skills,
  type PageId,
} from "./data";

type Theme = "dark" | "light";
const navigationIcons = { home: Home, experience: Code2, projects: Layers3, innovation: Sparkles, "ai-lab": Cpu, training: GraduationCap, resume: Wrench, contact: Mail };
const homeMetricIcons = [UsersRound, Zap, Layers3, Code2];
const aiShortcutIcons = [Bot, ShieldCheck, Bug, CalendarClock];
const workflowIcons = [ClipboardList, Layers3, Code2, ListChecks, GitPullRequest, Smartphone];
const aiShortcutDescriptions = ["Jira → Code → Test → TestFlight", "AI code review & quality", "Crash investigation & analysis", "Builds, health & releases"];
const productArtwork: Record<string, string> = {
  Paytm: "paytm-logo.svg",
  "The Economic Times": "economic-times.jpg",
  "Jio Learning": "jio-logo.png",
  "Hubble for Smart Nursery": "hubble-nursery.jpg",
  OnStation: "onstation-icon.jpg",
  "EBSCO LearningExpress": "learningexpress.jpg",
};
const companyArtwork: Record<string, string> = {
  "Paytm (One97 Communications Ltd)": "paytm-logo.svg",
  "Times Internet": "company-times-internet.png",
  "Magic Software Pvt. Ltd": "company-magic.png",
  "PureSoftware Pvt. Ltd": "puresoftware-logo.jpg",
  "Mobile Programming LLC": "company-mobile-programming.png",
};
const appStoreLinks: Record<string, string> = {
  Paytm: "https://apps.apple.com/in/app/paytm-secure-upi-payments/id473941634",
  "The Economic Times": "https://apps.apple.com/in/app/the-economic-times/id474766725",
  "Jio Learning": "https://apps.apple.com/in/app/jio-partner-training/id1357105341",
  "Hubble for Smart Nursery": "https://apps.apple.com/gb/app/hubble-for-smart-nursery/id1098474381",
  OnStation: "https://apps.apple.com/us/app/onstation-digital-stationing/id773501155",
  "EBSCO LearningExpress": "https://apps.apple.com/us/app/ebsco-learningexpress/id1563781660",
  HubbleClub: "https://apps.apple.com/gb/app/hubbleclub-by-hubble-connected/id1552190877",
};
const appStoreRatings: Record<string, { score: string; count: string; region: string }> = {
  Paytm: { score: "4.7", count: "2.8M", region: "India" },
  "The Economic Times": { score: "4.5", count: "26.7K", region: "India" },
  "Jio Learning": { score: "2.5", count: "27", region: "India" },
  "Hubble for Smart Nursery": { score: "1.2", count: "53", region: "UK" },
  OnStation: { score: "4.7", count: "984", region: "US" },
  "EBSCO LearningExpress": { score: "2.5", count: "10", region: "US" },
  HubbleClub: { score: "3.6", count: "410", region: "UK" },
};
const productShortcutInfo: Record<string, { name: string; category: string }> = {
  Paytm: { name: "Paytm", category: "Payments & fintech" },
  "The Economic Times": { name: "The Economic Times", category: "Business news" },
  "Jio Learning": { name: "Jio Learning", category: "Learning & education" },
  "Hubble for Smart Nursery": { name: "Hubble", category: "Connected nursery" },
  OnStation: { name: "OnStation", category: "Road construction" },
};

function ProductMark({ name, mark, large = false }: { name: string; mark: string; large?: boolean }) {
  const artwork = productArtwork[name];
  return <span className={`product-mark${large ? " large" : ""}${artwork ? " has-artwork" : ""}`}>{artwork ? <img src={`${import.meta.env.BASE_URL}${artwork}`} alt="" /> : mark}</span>;
}

function AnimatedMetric({ value }: { value: string }) {
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = valueRef.current;
    const match = value.match(/^(\d+)(.*)$/);
    if (!element || !match || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const target = Number(match[1]);
    const suffix = match[2];
    let frame = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      let start: number | undefined;
      const animate = (time: number) => {
        start ??= time;
        const progress = Math.min((time - start) / 1100, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.5 });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = value;
    };
  }, [value]);

  return <strong><span className="metric-value-text" aria-hidden="true" ref={valueRef}>{value}</span><span className="sr-only">{value}</span></strong>;
}

const pageMeta: Record<PageId, { title: string; description: string }> = {
  home: {
    title: "Home",
    description:
      "Senior iOS Tech Lead building scalable mobile products and AI-powered engineering workflows.",
  },
  experience: {
    title: "Experience",
    description:
      "Career history, engineering leadership and verified impact across iOS engineering roles.",
  },
  projects: {
    title: "iOS Projects",
    description:
      "A portfolio of iOS products listed in Chandan Kumar’s supplied resume.",
  },
  innovation: {
    title: "Innovation Spotlight",
    description:
      "Selected iOS platform integrations, SDK modernization and engineering solutions.",
  },
  "ai-lab": {
    title: "AI Lab",
    description:
      "AI-assisted engineering workflows, crash investigation and LLM-agent experience.",
  },
  training: { title: "Learning & Recognition", description: "Education, professional certification and awards." },
  resume: {
    title: "Skills",
    description:
      "Technical skills across iOS engineering, architecture, delivery and AI workflows.",
  },
  contact: {
    title: "Contact",
    description: "Contact Chandan Kumar about iOS engineering and AI engineering work.",
  },
};

function getPageFromHash(): PageId {
  if (window.location.hash === "#recognition") return "training";
  const hash = window.location.hash.slice(1) as PageId;
  return navigation.some((item) => item.id === hash) ? hash : "home";
}

function Navigation({ page }: { page: PageId }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [page]);

  return (
    <>
      <aside className="sidebar" aria-label="Main navigation">
        <nav>
          {navigation.map((item) => {
            const Icon = navigationIcons[item.id];
            return (
            <a
              className={`side-link ${page === item.id ? "is-active" : ""}`}
              href={`#${item.id}`}
              key={item.id}
              aria-current={page === item.id ? "page" : undefined}
              title={item.label}
            >
              <span className="side-icon" aria-hidden="true"><Icon size={23} strokeWidth={2.1} /></span>
              <span>{item.label}</span>
            </a>
          ); })}
        </nav>
      </aside>

      <div className="mobile-controls">
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
      </div>

      {menuOpen && (
        <nav className="mobile-navigation" id="mobile-navigation" aria-label="Mobile navigation">
          {navigation.map((item) => {
            const Icon = navigationIcons[item.id];
            return (
            <a
              className={page === item.id ? "is-active" : ""}
              href={`#${item.id}`}
              key={item.id}
              aria-current={page === item.id ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span aria-hidden="true"><Icon size={19} /></span>
              {item.label}
            </a>
          ); })}
        </nav>
      )}
    </>
  );
}

function PageTitle({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-title">
      <div>
        <h1>{title}</h1>
        <p className="page-subtitle">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function ResumeLink({ className = "button button-secondary" }: { className?: string }) {
  return (
    <a
      className={className}
      href={`${import.meta.env.BASE_URL}resume.pdf`}
      download="Chandan_Kumar_ATS_Resume.pdf"
      aria-label="Download Chandan Kumar's resume as a PDF"
      title="Download resume"
    >
      <Download size={16} aria-hidden="true" />
      Download resume
    </a>
  );
}

export function EngineeringSphere() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const links = [
    { label: "iOS development", icon: "</>", page: "experience" },
    { label: "Architecture", icon: "▱", page: "innovation" },
    { label: "AI & agents", icon: "AI", page: "ai-lab" },
    { label: "Performance", icon: "ϟ", page: "experience" },
    { label: "Automation", icon: "↗", page: "ai-lab" },
    { label: "Projects", icon: "▥", page: "projects" },
  ];

  return (
    <div
      className="engineering-sphere"
      role="group"
      aria-label="Explore engineering portfolio sections"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        setRotation({
          x: ((event.clientY - bounds.top) / bounds.height - 0.5) * -18,
          y: ((event.clientX - bounds.left) / bounds.width - 0.5) * 22,
        });
      }}
      onPointerLeave={() => setRotation({ x: 0, y: 0 })}
    >
      <div
        className="sphere-globe"
        style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}
        aria-hidden="true"
      >
        <span className="sphere-shine" />
        <span className="sphere-latitude" />
        <span className="sphere-longitude" />
        <span className="sphere-core">CK</span>
      </div>
      <div className="sphere-orbit">
        {links.map((link, index) => (
          <a
            className={`sphere-node sphere-node-${index + 1}`}
            href={`#${link.page}`}
            key={link.label}
            aria-label={link.label}
            title={link.label}
          >
            {link.icon}
          </a>
        ))}
      </div>
      <span className="sphere-caption">Interactive engineering map</span>
    </div>
  );
}

function HomePage({ onSelectAi, theme }: { onSelectAi: (index: number) => void; theme: Theme }) {
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = aboutRef.current;
    const button = panel?.querySelector<HTMLElement>(".button-secondary");
    if (!panel || !button) return;
    const alignPortrait = () => {
      panel.style.setProperty("--portrait-bottom", `${panel.getBoundingClientRect().bottom - button.getBoundingClientRect().bottom}px`);
    };
    alignPortrait();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(alignPortrait);
    observer?.observe(panel);
    observer?.observe(button);
    window.addEventListener("resize", alignPortrait);
    return () => { observer?.disconnect(); window.removeEventListener("resize", alignPortrait); };
  }, []);

  return (
    <>
      <section className="home-hero">
        <div ref={aboutRef} className="glass-panel intro-panel home-about-window">
          <div className="home-window-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><strong>About.app</strong><span>Noida, India</span></div>
          <div className="intro-copy">
            <div className="home-role-badge"><span>Senior iOS Tech Lead</span><strong>12+ years</strong></div>
            <h1>
              Hi, I’m
              <br />
              <span>Chandan Kumar.</span>
            </h1>
            <p className="role-line">Mobile Architecture & AI Product Engineering</p>
            <p className="hero-description">
              12+ years building scalable iOS applications, leading engineering teams, and delivering reliable mobile products and AI-powered engineering solutions.
            </p>
            <div className="button-row">
              <a className="button button-primary" href="#experience">
                View experience <span aria-hidden="true">→</span>
              </a>
              <ResumeLink />
            </div>
          </div>
          <img className="hero-portrait" src={`${import.meta.env.BASE_URL}profile-studio.webp`} alt="Chandan Kumar" />
        </div>

        <div className="glass-panel featured-panel home-paytm-window">
          <div className="home-window-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><strong>Featured · Paytm.app</strong></div>
          <div className="featured-copy">
            <h2>Paytm</h2>
            <p>
              Leading iOS architecture and delivery across Paytm Home and Search.
            </p>
            <div className="tag-row">
              <span>iOS</span><span>SwiftUI</span><span>Architecture</span><span>AI</span><span>KMP SDK</span>
            </div>
          </div>
          <div className="featured-metrics">
            {[homeMetrics[1], homeMetrics[2], homeMetrics[3], homeMetrics[4]].map((metric, index) => {
              const MetricIcon = homeMetricIcons[index];
              return <details className={`metric-chip tone-${metric.tone}`} key={metric.label}>
                <summary>
                  <span className="metric-icon" aria-hidden="true"><MetricIcon size={16} /></span>
                  <span className="metric-copy"><AnimatedMetric value={metric.value} /><span>{metric.label}</span></span>
                  <span className="metric-hover-detail" aria-hidden="true">{metric.detail}</span>
                </summary>
                <span className="metric-detail">{metric.detail}</span>
              </details>;
            })}
          </div>
          <a className="home-feature-link" href="#innovation"><span><span className="home-siri-icon"><Sparkles size={16} aria-hidden="true" /></span><span><strong>Siri & Apple Intelligence</strong><small>App Intents, Shortcuts & Spotlight</small></span></span><span className="home-feature-explore">Explore <ArrowRight size={14} aria-hidden="true" /></span></a>
        </div>
      </section>

      <EngineeringEcosystem theme={theme} />

      <section className="home-dashboard">
        <div className="glass-panel dashboard-panel ai-home-panel">
          <div className="window-title"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><h2>AI Lab.app</h2></div>
          <div className="ai-home-content">
            <img className="ai-crystal" src={`${import.meta.env.BASE_URL}ai-crystal.png`} alt="" />
            <div className="mini-project-list">
            {aiProjects.slice(0, 4).map((project, index) => {
              const Icon = aiShortcutIcons[index];
              return (
              <a className="mini-project" href="#ai-lab" key={project.title} onClick={() => onSelectAi(index)}>
                <span className={`mini-project-icon ai-icon-${index}`} aria-hidden="true"><Icon size={16} /></span>
                <span><strong>{project.title}</strong><small>{aiShortcutDescriptions[index]}</small></span>
                <ArrowRight className="mini-project-arrow" size={16} aria-hidden="true" />
              </a>
            ); })}
            </div>
          </div>
        </div>

        <div className="glass-panel dashboard-panel project-folder">
          <div className="window-title"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><h2>Projects.app</h2></div>
          <div className="product-shortcuts">
            {products.slice(0, 5).map((product) => (
              <a className="product-shortcut" href="#projects" key={product.name}>
                <ProductMark name={product.name} mark={product.mark} />
                <strong>{productShortcutInfo[product.name]?.name ?? product.name}</strong>
                <small>{productShortcutInfo[product.name]?.category ?? product.category}</small>
              </a>
            ))}
            <a className="product-shortcut product-shortcut-more" href="#projects" aria-label={`View ${products.length - 5} more products`}>
              <span className="product-mark more-mark"><Plus size={20} aria-hidden="true" /></span>
              <strong>More</strong><small>{products.length - 5} products</small>
            </a>
          </div>
        </div>

      </section>

    </>
  );
}

function ExperiencePage() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(document.querySelectorAll<HTMLElement>("#experience .career-node"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting && entry.rootBounds && entry.boundingClientRect.top >= entry.rootBounds.bottom) {
          entry.target.classList.remove("is-revealed");
        }
      });
      entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        .forEach((entry, index) => {
          if (entry.target instanceof HTMLElement) entry.target.style.transitionDelay = `${Math.min(index * 80, 240)}ms`;
          entry.target.classList.add("is-revealed");
        });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0 });
    cards.forEach((card) => { card.classList.add("reveal-on-scroll"); observer.observe(card); });
    return () => { observer.disconnect(); cards.forEach((card) => { card.classList.remove("reveal-on-scroll", "is-revealed"); card.style.removeProperty("transition-delay"); }); };
  }, []);
  return (
    <>
      <PageTitle
        title="Experience"
        subtitle="A journey across mobile products, platform engineering and technical leadership."
      />
      <div className="experience-overview">
      <section className="career-section">
        <div className="career-map">
          {experience.map((role, index) => (
            <details className="career-node" key={role.company} style={{ gridRow: index + 1 }}>
              <summary>
                <span className={`company-brand${companyArtwork[role.company] ? " company-brand-logo" : ""}${role.company === "Magic Software Pvt. Ltd" || role.company === "Mobile Programming LLC" ? " company-brand-dark" : ""}`}>
                  {companyArtwork[role.company] ? <img src={`${import.meta.env.BASE_URL}${companyArtwork[role.company]}`} alt="" /> : role.mark}
                </span>
                <span className="career-node-copy"><strong>{role.title}</strong><span>{role.company}</span><small>{role.period} · {role.location}</small></span>
                <span className={`career-point career-point-${index % 3}`} aria-hidden="true" />
              </summary>
              <div className="career-node-detail"><p>{role.summary}</p>{role.highlights && <ul className="highlight-list">{role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}</div>
            </details>
          ))}
        </div>
      </section>
      </div>
    </>
  );
}

function ProjectsPage() {
  const hasHighRating = (name: string) => Number(appStoreRatings[name]?.score ?? 0) >= 4;
  const topRated = products.filter((product) => hasHighRating(product.name)).sort((a, b) => Number(appStoreRatings[b.name].score) - Number(appStoreRatings[a.name].score));
  const orderedProducts = [...topRated, ...products.filter((product) => !hasHighRating(product.name))];
  return (
    <>
      <PageTitle
        title="Projects"
        subtitle="iOS products built, led and scaled."
      >
        <div className="project-overview-counts"><div className="project-count"><strong>20+</strong><span>Apps worked on</span></div></div>
      </PageTitle>
      <div className="project-showcase project-grid-even">
        {orderedProducts.map((product) => {
          const storeUrl = appStoreLinks[product.name];
          const rating = hasHighRating(product.name) ? appStoreRatings[product.name] : undefined;
          const content = <><div className="app-card-heading"><ProductMark name={product.name} mark={product.mark} large /><div><strong>{productShortcutInfo[product.name]?.name ?? product.name}</strong><span>{product.category}</span></div>{storeUrl && <ArrowUpRight className="app-card-link-icon" size={17} aria-hidden="true" />}</div><p className="app-card-description">{product.description}</p>{projectContributions[product.name] && <p className="app-card-contribution"><strong>My contribution</strong>{projectContributions[product.name]}</p>}{rating && <div className="app-card-rating" aria-label={`App Store rating ${rating.score} out of 5, ${rating.count} ratings, ${rating.region}`}><span aria-hidden="true">★</span><strong>{rating.score}/5</strong><span>{rating.count} ratings · {rating.region}</span></div>}<div className="app-card-store">{storeUrl ? <img src={`${import.meta.env.BASE_URL}app-store-badge.svg`} alt="Download on the App Store" /> : <span>App Store link not verified</span>}</div></>;
          return storeUrl ? <a className="app-project-card" href={storeUrl} target="_blank" rel="noopener noreferrer" key={product.name}>{content}<span className="sr-only"> (opens in a new tab)</span></a> : <article className="app-project-card app-card-unlinked" key={product.name}>{content}</article>;
        })}
      </div>
    </>
  );
}

function InnovationPage() {
  const innovationIcons = [Sparkles, Sparkles, ScanLine, Layers3, CalendarClock];

  return (
    <>
      <PageTitle
        title="Innovation spotlight"
        subtitle="Selected iOS platform integrations and engineering work."
      />
        <div className="innovation-work-grid">
          {innovations.map((item, index) => { const Icon = innovationIcons[index]; return <article className={`innovation-work-item innovation-work-${index}`} key={item.title}>
            <div className="innovation-work-copy"><div className="innovation-work-heading"><span className={`innovation-work-icon innovation-tone-${index}`}>{index < 2 ? <img src={`${import.meta.env.BASE_URL}${index === 0 ? "siri-icon.png" : "apple-intelligence-icon.png"}`} alt="" /> : <Icon size={20} />}</span><div><h2>{item.title}</h2><span>{item.tag}</span></div></div><p>{item.overview}</p><div className="innovation-work-tags">{item.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div><details><summary>View details</summary><div className="innovation-work-details"><p><strong>Challenge:</strong> {item.problem}</p><p><strong>Approach:</strong> {item.solution}</p><p><strong>Contribution:</strong> {item.contribution}</p><p><strong>Impact:</strong> {item.impact}</p></div></details></div>
            {index === 0 ? <div className="innovation-work-image"><img src={`${import.meta.env.BASE_URL}innovation-voice.jpg`} alt="Illustration of a mobile voice interface" /><span>Concept illustration</span></div> : <div className="innovation-work-flow"><span className="innovation-flow-label">Workflow</span><div>{item.architecture.map((step, stepIndex) => <span className="innovation-flow-step" key={step}><span className="innovation-step-number" aria-hidden="true">{String(stepIndex + 1).padStart(2, "0")}</span><span className="innovation-step-name">{step}</span></span>)}</div></div>}
          </article>; })}
        </div>
    </>
  );
}

function AILabPage({ selected, setSelected, selectionRequest }: { selected: number; setSelected: (index: number) => void; selectionRequest: number }) {
  const icons = [Layers3, Code2, Bug, CalendarClock, Bot, Cpu];
  const indexAt = (offset: number) => (selected + offset + aiProjects.length) % aiProjects.length;
  const carouselRef = useRef<HTMLElement>(null);
  const hasAutoAdvanced = useRef(false);
  const manualSelectionPaused = useRef(false);
  const gestureStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [autoplay, setAutoplay] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const isAutoPlaying = autoplay && !reducedMotion && isVisible && !isHovered && !hasFocus && pageVisible;
  const move = (offset: number) => { hasAutoAdvanced.current = true; manualSelectionPaused.current = true; setAutoplay(false); setSelected(indexAt(offset)); };
  const selectProject = (index: number) => {
    hasAutoAdvanced.current = true;
    manualSelectionPaused.current = true;
    setAutoplay(false);
    if (index === selected) return;
    setSelected(index);
  };

  useEffect(() => {
    if (!selectionRequest) return;
    hasAutoAdvanced.current = true;
    manualSelectionPaused.current = true;
    setAutoplay(false);
  }, [selectionRequest]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    if (!("IntersectionObserver" in window)) { setIsVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      if (!visible) {
        hasAutoAdvanced.current = false;
        if (manualSelectionPaused.current) {
          manualSelectionPaused.current = false;
          if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAutoplay(true);
        }
      }
      setIsVisible(visible);
    }, { rootMargin: "0px 0px 15% 0px", threshold: 0 });
    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => { setReducedMotion(motion.matches); if (motion.matches) setAutoplay(false); };
    const updateVisibility = () => setPageVisible(!document.hidden);
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => { motion.removeEventListener("change", updateMotion); document.removeEventListener("visibilitychange", updateVisibility); };
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const delay = hasAutoAdvanced.current ? 5500 : 350;
    const timer = window.setTimeout(() => { hasAutoAdvanced.current = true; setSelected((selected + 1) % aiProjects.length); }, delay);
    return () => window.clearTimeout(timer);
  }, [isAutoPlaying, selected, setSelected]);

  return (
    <>
      <PageTitle
        title="AI Lab"
        subtitle="Agent workflows, engineering tools and reliability systems that make mobile product delivery more effective."
      />
      <section ref={carouselRef} className="ai-carousel" aria-label="AI Lab projects" aria-roledescription="carousel" onMouseMove={(event) => { if (!isHovered && (event.movementX || event.movementY)) setIsHovered(true); }} onMouseLeave={() => setIsHovered(false)} onFocusCapture={() => setHasFocus(true)} onBlurCapture={(event) => { if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setHasFocus(false); }}>
        <div className="ai-carousel-stage" tabIndex={0} aria-label="Project cards" onKeyDown={(event) => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); } }} onPointerDown={(event) => { if (event.button === 0) { suppressClick.current = false; gestureStart.current = { x: event.clientX, y: event.clientY }; } }} onPointerUp={(event) => { const start = gestureStart.current; gestureStart.current = null; if (!start) return; const dx = event.clientX - start.x; const dy = event.clientY - start.y; if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.3) { suppressClick.current = true; window.setTimeout(() => { suppressClick.current = false; }, 300); move(dx < 0 ? 1 : -1); } }} onPointerCancel={() => { gestureStart.current = null; }} onClickCapture={(event) => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}>
          {aiProjects.map((item, index) => {
            const distance = (index - selected + aiProjects.length) % aiProjects.length;
            const offset = distance > aiProjects.length / 2 ? distance - aiProjects.length : distance;
            const isActive = offset === 0;
            const CardIcon = icons[index];
            return <article className={`ai-window ai-project-${index} ai-window-${offset < 0 ? `left-${-offset}` : offset > 0 ? `right-${offset}` : "active"}`} key={item.title} aria-hidden={Math.abs(offset) > 2 || undefined}>
              {isActive ? <div className="ai-window-content" aria-live={isAutoPlaying ? "off" : "polite"}>
                <span className="ai-card-index" aria-label={`Project ${index + 1} of ${aiProjects.length}`}>{String(index + 1).padStart(2, "0")} / {String(aiProjects.length).padStart(2, "0")}</span>
                <div className="ai-card-heading"><span className={`ai-carousel-icon ai-color-${index}`}><CardIcon size={26} aria-hidden="true" /></span><div><span className="ai-carousel-tag">{item.tag}</span><h2>{item.title}</h2></div></div>
                <p className="ai-carousel-summary">{item.summary}</p>
                <p className="ai-carousel-description">{item.details}</p>
                {item.flow && <div className={`ai-flow-section${index === 0 ? " ai-flow-diagram" : ""}`}><span className="ai-flow-heading">Workflow</span><ol className="ai-carousel-flow" aria-label={`${item.title} workflow`}>{item.flow.map((step, stepIndex) => { const StepIcon = workflowIcons[stepIndex]; return <li key={step}><span className="ai-flow-number" aria-hidden="true">{String(stepIndex + 1).padStart(2, "0")}</span>{index === 0 && StepIcon && <StepIcon className="ai-flow-icon" size={16} aria-hidden="true" />}<span>{step}</span></li>; })}</ol></div>}
                <div className="ai-carousel-impact"><span>{index >= 3 ? "Focus" : "Reported impact"}</span><strong>{item.impact}</strong></div>
                <div className="ai-carousel-tech" aria-label="Technologies">{item.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
              </div> : <button className="ai-window-preview" type="button" tabIndex={Math.abs(offset) > 2 ? -1 : 0} onClick={() => selectProject(index)} aria-label={`View ${item.title}`}><span className={`ai-carousel-icon ai-color-${index}`}><CardIcon /></span><strong>{item.title}</strong><span>{item.summary}</span></button>}
            </article>;
          })}
        </div>
        <div className="ai-carousel-controls"><div className="ai-carousel-dots" role="group" aria-label="Select a project">{aiProjects.map((item, index) => <button type="button" key={item.title} className={index === selected ? "is-active" : ""} aria-label={`Show ${item.title}`} aria-current={index === selected ? "true" : undefined} onClick={() => selectProject(index)} />)}</div>{!reducedMotion && <button className="ai-carousel-autoplay" type="button" onClick={() => { manualSelectionPaused.current = false; setAutoplay((value) => !value); }} aria-label={autoplay ? "Pause automatic carousel" : "Resume automatic carousel"} title={autoplay ? "Pause automatic carousel" : "Resume automatic carousel"}>{autoplay ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}</button>}</div>
      </section>
    </>
  );
}

function TrainingPage() {
  return <>
    <PageTitle title="Learning & Recognition" subtitle="Education, training and professional recognition." />
    <section className="learning-group"><h2>Education & Training</h2><div className="credential-grid">
      <article className="credential-item credential-with-preview"><GraduationCap aria-hidden="true" /><div><span>Certificate of completion</span><h2>Developing Generative AI Applications on AWS</h2><p>Amazon Web Services · 17 December 2025</p></div><a className="credential-preview" href={`${import.meta.env.BASE_URL}aws-training-certificate.png`} target="_blank" rel="noopener noreferrer" aria-label="View AWS training certificate (opens in a new tab)"><img src={`${import.meta.env.BASE_URL}aws-training-certificate.png`} alt="" /><span>View certificate <ExternalLink size={12} aria-hidden="true" /></span></a></article>
      <article className="credential-item"><GraduationCap aria-hidden="true" /><div><span>Education</span><h2>Bachelor of Technology in Information Technology</h2><p>Rajasthan Technical University, Kota · 2013</p></div></article>
    </div></section>
    <section className="learning-group"><h2>Recognition</h2><div className="credential-grid">{awards.map((award, index) => <article className={`credential-item${index === 0 ? " credential-with-preview" : ""}`} key={award}><Award aria-hidden="true" /><div><h2>{award}</h2><p>{index === 0 ? "Paytm · Certificate: July 2026" : "Paytm"}</p></div>{index === 0 && <a className="credential-preview" href={`${import.meta.env.BASE_URL}paytm-rockstar-certificate.png`} target="_blank" rel="noopener noreferrer" aria-label="View Paytm Rockstar award certificate (opens in a new tab)"><img src={`${import.meta.env.BASE_URL}paytm-rockstar-certificate.png`} alt="" /><span>View award <ExternalLink size={12} aria-hidden="true" /></span></a>}</article>)}</div></section>
  </>;
}

function ResumePage() {
  const skillIcons = [Smartphone, Layers3, Zap, ShieldCheck, ScanLine, Rocket, Cpu, Code2];
  return (
    <>
      <div className="profile-heading"><div><h1>Skills</h1><p>iOS engineering, architecture, delivery and AI workflows.</p></div></div>
      <section className="resume-skills"><h2>Key skills</h2><div className="resume-skill-grid">{skills.map((group, index) => { const Icon = skillIcons[index]; return <article className={`resume-skill-group skill-accent-${index}`} key={group.category}><div className="skill-category-heading"><span><Icon size={19} aria-hidden="true" /></span><h3>{group.category}</h3></div><div className="tag-row">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></article>; })}</div></section>
    </>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = encodeURIComponent(String(formData.get("subject") ?? "").trim() || `Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
    window.location.href = `mailto:chandansingh.it13@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <>
      <PageTitle
        title="Let’s connect"
        subtitle="Discuss opportunities, collaborate on ideas or ask about my work."
      />
      <div className="contact-showcase">
        <form className="contact-form contact-window" onSubmit={handleSubmit}>
          <div className="profile-window-title"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><h2>Mail.app</h2></div>
          <label htmlFor="contact-name">Name</label>
          <input autoComplete="name" id="contact-name" name="name" required maxLength={100} />
          <label htmlFor="contact-email">Email</label>
          <input autoComplete="email" id="contact-email" name="email" type="email" required maxLength={254} />
          <label htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" name="subject" maxLength={150} />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows={5} required maxLength={3000} />
          <button className="button button-primary" type="submit">Open email draft <ArrowRight size={16} /></button>
          {sent && <p className="form-status" role="status">Your email app should open with this message. If it didn’t, email chandansingh.it13@gmail.com directly.</p>}
        </form>
        <div className="contact-aside"><div className="contact-profile"><img src={`${import.meta.env.BASE_URL}profile-studio.webp`} alt="Chandan Kumar" /><h2>Chandan Kumar</h2><p>Senior Tech Lead · Noida, India</p></div><div className="contact-links"><a href="mailto:chandansingh.it13@gmail.com"><Mail size={20} /><span><small>Email</small><strong>chandansingh.it13@gmail.com</strong></span></a><a href="https://www.linkedin.com/in/chandankumarios/" target="_blank" rel="noopener noreferrer"><span className="contact-linkedin-icon" aria-hidden="true">in</span><span><small>LinkedIn</small><strong>chandankumarios</strong></span></a><a href="https://github.com/chandansingh5?tab=repositories" target="_blank" rel="noopener noreferrer"><img className="github-mark" src={`${import.meta.env.BASE_URL}github-mark.svg`} alt="" /><span><small>GitHub</small><strong>chandansingh5</strong></span></a><a href="tel:+918210028921"><Smartphone size={20} /><span><small>Phone</small><strong>+91 8210028921</strong></span></a></div></div>
      </div>
    </>
  );
}

function App() {
  const [page, setPage] = useState<PageId>(() => getPageFromHash());
  const [theme, setTheme] = useState<Theme>("light");
  const [selectedAi, setSelectedAi] = useState(0);
  const [aiSelectionRequest, setAiSelectionRequest] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const handlePointer = (event: PointerEvent) => {
      if (!media.matches || !(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>(".app-project-card, .innovation-work-item, .resume-skill-group");
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      card.style.setProperty("--glass-x", `${x * 100}%`);
      card.style.setProperty("--glass-y", `${y * 100}%`);
      card.style.setProperty("--tilt-x", `${(0.5 - y) * 3}deg`);
      card.style.setProperty("--tilt-y", `${(x - 0.5) * 3}deg`);
    };
    document.addEventListener("pointermove", handlePointer, { passive: true });
    return () => document.removeEventListener("pointermove", handlePointer);
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || motion.matches) return;

    const targets = document.querySelectorAll<HTMLElement>(
      ".home-hero > .glass-panel, .capability-section, .home-dashboard > .dashboard-panel, .page-title, .profile-heading, .app-project-card, .innovation-work-item, .ai-carousel, .resume-skill-group, .credential-item, .contact-window, .contact-profile",
    );
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (motion.matches || !(entry.target instanceof HTMLElement) || typeof entry.target.animate !== "function") return;
        const revealTargets = entry.target.matches(".ai-carousel")
          ? [".ai-window-active", ".ai-window-left-1", ".ai-window-right-1", ".ai-window-left-2", ".ai-window-right-2", ".ai-carousel-controls"]
            .map((selector) => entry.target.querySelector<HTMLElement>(selector))
            .filter((target): target is HTMLElement => target !== null)
          : [entry.target];
        revealTargets.forEach((target, index) => {
          const animation = target.animate(
            [{ opacity: 0.15, translate: "0 16px" }, { opacity: 1, translate: "0 0" }],
            { duration: 600, delay: Math.min(index * 70, 280), easing: "cubic-bezier(.22, 1, .36, 1)" },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        });
      });
    }, { rootMargin: "0px 0px 80px 0px", threshold: 0 });
    targets.forEach((target) => observer.observe(target));
    const handleMotionChange = () => { if (motion.matches) animations.forEach((animation) => animation.cancel()); };
    motion.addEventListener("change", handleMotionChange);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", handleMotionChange);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    let measureFrame = 0;
    const sections = navigation.flatMap((item) => {
      const element = document.getElementById(item.id);
      return element ? [{ id: item.id, element }] : [];
    });
    let offsets: Array<{ id: PageId; top: number }> = [];
    const measure = () => {
      offsets = sections.map(({ id, element }) => ({ id, top: element.getBoundingClientRect().top + window.scrollY }));
    };
    const syncPage = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const threshold = window.scrollY + Math.min(window.innerHeight * 0.35, 220);
        let current: PageId = "home";
        for (const item of offsets) if (item.top <= threshold) current = item.id;
        setPage(current);
      });
    };
    const scheduleMeasure = () => {
      cancelAnimationFrame(measureFrame);
      measureFrame = requestAnimationFrame(() => { measure(); syncPage(); });
    };
    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(scheduleMeasure);
    sections.forEach(({ element }) => resizeObserver?.observe(element));
    measure();
    window.addEventListener("scroll", syncPage, { passive: true });
    window.addEventListener("hashchange", syncPage);
    window.addEventListener("resize", scheduleMeasure, { passive: true });
    const initial = getPageFromHash();
    if (initial !== "home") requestAnimationFrame(() => document.getElementById(initial)?.scrollIntoView({ behavior: "instant" }));
    syncPage();
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(measureFrame);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", syncPage);
      window.removeEventListener("hashchange", syncPage);
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, []);

  useEffect(() => {
    document.title = `${pageMeta[page].title} — CHANDAN.OS`;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = pageMeta[page].description;
  }, [page]);

  const content: Record<PageId, ReactNode> = {
    home: <HomePage onSelectAi={(index) => { setSelectedAi(index); setAiSelectionRequest((request) => request + 1); }} theme={theme} />,
    experience: <ExperiencePage />,
    projects: <ProjectsPage />,
    innovation: <InnovationPage />,
    "ai-lab": <AILabPage selected={selectedAi} setSelected={setSelectedAi} selectionRequest={aiSelectionRequest} />,
    training: <TrainingPage />,
    resume: <ResumePage />,
    contact: <ContactPage />,
  };

  return (
    <div className={`app-shell theme-${theme}`}>
      <Navigation page={page} />
      <header className="desktop-menubar">
        <a className="menubar-brand" href="#home">CHANDAN.OS</a>
        <nav className="top-navigation" aria-label="Main navigation">{navigation.map((item) => <a href={`#${item.id}`} key={item.id} className={page === item.id ? "is-active" : ""} aria-current={page === item.id ? "location" : undefined} aria-label={item.label}>{item.id === "training" ? "Learning" : item.label}</a>)}</nav>
        <div className="menubar-info"><a className="menubar-linkedin" href="https://www.linkedin.com/in/chandankumarios/" target="_blank" rel="noopener noreferrer" aria-label="Chandan Kumar on LinkedIn" title="LinkedIn"><span aria-hidden="true">in</span></a><a className="menubar-action" href="https://github.com/chandansingh5?tab=repositories" target="_blank" rel="noopener noreferrer" aria-label="Chandan Kumar's GitHub repositories" title="GitHub repositories"><img className="github-mark" src={`${import.meta.env.BASE_URL}github-mark.svg`} alt="" /></a><a className="menubar-action" href={`${import.meta.env.BASE_URL}resume.pdf`} download="Chandan_Kumar_ATS_Resume.pdf" aria-label="Download resume" title="Download resume"><Download size={18} /></a><button className="menubar-action" type="button" onClick={() => setTheme((value) => value === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button></div>
      </header>
      <main className="main-content" id="main-content" tabIndex={-1}>
        {navigation.map((item) => <section className="page-content portfolio-section" id={item.id} key={item.id} aria-label={item.label}>{content[item.id]}</section>)}
        <footer className="site-footer">
          <span>CHANDAN.OS <i /> Built around mobile engineering & AI</span>
          <a href="#contact">Get in touch <span aria-hidden="true">→</span></a>
        </footer>
      </main>
      <a className="skip-link" href="#main-content">Skip to content</a>
    </div>
  );
}

export default App;
