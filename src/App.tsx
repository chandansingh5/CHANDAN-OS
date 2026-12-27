import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Home, Code2, Layers3, Sparkles, Cpu, Wrench, Mail, Zap, Rocket, ChartNoAxesColumnIncreasing, ScanLine, Smartphone, ReceiptText, Plane, Bot, ShieldCheck, Bug, CalendarClock, ArrowRight, Plus, Award, GraduationCap, Download, Sun, Moon } from "lucide-react";
import {
  aiProjects,
  awards,
  capabilityCards,
  experience,
  homeMetrics,
  innovations,
  navigation,
  products,
  skills,
  type PageId,
} from "./data";

type Theme = "dark" | "light";
const navigationIcons = { home: Home, experience: Code2, projects: Layers3, innovation: Sparkles, "ai-lab": Cpu, training: GraduationCap, resume: Wrench, contact: Mail };
const capabilityIcons = [Code2, Layers3, Cpu, Zap, Rocket, ChartNoAxesColumnIncreasing];
const aiShortcutIcons = [Bot, ShieldCheck, Bug, CalendarClock];
const aiShortcutDescriptions = ["Jira → Code → Test → TestFlight", "AI code review & quality", "Crash investigation & analysis", "Builds, health & releases"];
const productArtwork: Record<string, string> = {
  Paytm: "paytm-logo.svg",
  "The Economic Times": "economic-times.jpg",
  "Jio Learning": "jio-logo.png",
  "Hubble for Smart Nursery": "hubble-nursery.jpg",
  "EBSCO LearningExpress": "learningexpress.jpg",
};
const companyArtwork: Record<string, string> = {
  "Paytm (One97 Communications Ltd)": "paytm-logo.svg",
  "Times Internet": "company-times-internet.png",
  "Magic Software Pvt. Ltd": "company-magic.png",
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
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-title">
      <div>
        <p className="eyebrow">{eyebrow}</p>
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
      title="Download resume (PDF)"
    >
      <Download size={16} aria-hidden="true" />
      Download resume (PDF)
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

function HomePage({ onSelectAi }: { onSelectAi: (index: number) => void }) {
  return (
    <>
      <section className="home-hero">
        <div className="glass-panel intro-panel home-about-window">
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
          <img className="hero-portrait" src={`${import.meta.env.BASE_URL}portrait.png`} alt="Illustration of Chandan Kumar" />
        </div>

        <div className="glass-panel featured-panel home-paytm-window">
          <div className="home-window-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><strong>Featured · Paytm.app</strong><span className="paytm-window-label">Paytm</span></div>
          <div className="featured-copy">
            <h2>Paytm</h2>
            <p>
              Leading iOS architecture and delivery across Paytm Home and Search.
            </p>
            <div className="tag-row">
              <span>iOS</span><span>SwiftUI</span><span>Architecture</span><span>AI</span><span>KMP SDK</span>
            </div>
          </div>
          <div className="phone-stage" aria-label="Illustrative Paytm mobile interface">
            <div className="phone-device">
              <div className="phone-speaker" />
              <img className="phone-logo" src={`${import.meta.env.BASE_URL}paytm-logo.svg`} alt="Paytm" />
              <div className="phone-actions">
                <span><ScanLine /><small>Scan & Pay</small></span><span><Smartphone /><small>Recharge</small></span><span><ReceiptText /><small>Bills</small></span><span><Plane /><small>Travel</small></span>
              </div>
              <div className="phone-card">
                <img className="phone-card-logo" src={`${import.meta.env.BASE_URL}paytm-logo.svg`} alt="" />
                <strong>Secure Payments<br />for Everyone</strong>
                <div className="phone-card-art" />
              </div>
            </div>
          </div>
          <div className="featured-metrics">
            {[homeMetrics[1], homeMetrics[2], homeMetrics[3], homeMetrics[4]].map((metric) => (
              <details className={`metric-chip tone-${metric.tone}`} key={metric.label}>
                <summary>
                  <AnimatedMetric value={metric.value} />
                  <span>{metric.label}</span>
                </summary>
                <span className="metric-detail">{metric.detail}</span>
              </details>
            ))}
          </div>
          <a className="home-feature-link" href="#innovation"><span><span className="home-siri-icon"><Sparkles size={16} aria-hidden="true" /></span><span><strong>Siri & Apple Intelligence</strong><small>App Intents, Shortcuts & Spotlight</small></span></span><span className="home-feature-explore">Explore <ArrowRight size={14} aria-hidden="true" /></span></a>
        </div>
      </section>

      <section className="capability-section" aria-labelledby="capability-title">
        <h2 id="capability-title" className="sr-only">Explore engineering capabilities</h2>
        <div className="capability-track">
          {capabilityCards.map((card, index) => {
            const Icon = capabilityIcons[index];
            return (
            <a className={`capability-card tone-${card.tone}`} key={card.title} href={index === 2 || index === 4 ? "#ai-lab" : index === 1 ? "#innovation" : "#experience"}>
              <span className="capability-icon" aria-hidden="true"><Icon size={34} strokeWidth={2.3} /></span>
              <strong>{card.title}</strong>
              {index < capabilityCards.length - 1 && <span className="capability-connector" aria-hidden="true"><svg viewBox="0 0 48 32" preserveAspectRatio="none"><path d={index % 2 === 0 ? "M0 8 C20 8 28 24 48 24" : "M0 24 C20 24 28 8 48 8"} /></svg></span>}
            </a>
          ); })}
        </div>
      </section>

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

        <div className="glass-panel dashboard-panel delivery-panel">
          <div className="window-title"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><h2>Release pipeline</h2></div>
          <div className="delivery-steps terminal-steps" aria-label="Release workflow overview">
            {[['BUILD', 'Implementation and build'], ['TESTS', 'Unit and UI testing'], ['SECURITY', 'Static analysis and code review'], ['DEPLOY', 'TestFlight delivery to QA'], ['RELEASE', 'App Store release']].map(([label, detail]) => (
              <div className="delivery-step" key={label}><span className="terminal-prompt" aria-hidden="true">›</span><strong>{label}</strong><span>{detail}</span></div>
            ))}
          </div>
          <a className="text-link" href="#ai-lab">Explore AI workflows <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </>
  );
}

function ExperiencePage() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(document.querySelectorAll<HTMLElement>("#experience .career-node"));
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-revealed"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    cards.forEach((card) => { card.classList.add("reveal-on-scroll"); observer.observe(card); });
    return () => { observer.disconnect(); cards.forEach((card) => card.classList.remove("reveal-on-scroll", "is-revealed")); };
  }, []);
  return (
    <>
      <PageTitle
        eyebrow="Career architecture"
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
        eyebrow="iOS products"
        subtitle="iOS products built, led and scaled."
      >
        <div className="project-overview-counts"><div className="project-count"><strong>20+</strong><span>Apps worked on</span></div><div className="project-count"><strong>{products.length}</strong><span>Featured here</span></div></div>
      </PageTitle>
      <div className="project-showcase project-grid-even">
        {orderedProducts.map((product) => {
          const storeUrl = appStoreLinks[product.name];
          const rating = hasHighRating(product.name) ? appStoreRatings[product.name] : undefined;
          const content = <><div className="app-card-heading"><ProductMark name={product.name} mark={product.mark} large /><div><strong>{productShortcutInfo[product.name]?.name ?? product.name}</strong><span>{product.category}</span></div></div><p className="app-card-description">{product.description}</p>{rating && <div className="app-card-rating" aria-label={`App Store rating ${rating.score} out of 5, ${rating.count} ratings, ${rating.region}`}><span aria-hidden="true">★</span><strong>{rating.score}/5</strong><span>{rating.count} ratings · {rating.region}</span></div>}<div className="app-card-store">{storeUrl ? <img src={`${import.meta.env.BASE_URL}app-store-badge.svg`} alt="Download on the App Store" /> : <span>App Store link not verified</span>}</div></>;
          return storeUrl ? <a className="app-project-card" href={storeUrl} target="_blank" rel="noopener noreferrer" key={product.name} aria-label={`${product.name} on the App Store (opens in a new tab)`}>{content}</a> : <article className="app-project-card app-card-unlinked" key={product.name}>{content}</article>;
        })}
      </div>
      <p className="app-ratings-note">Ratings of 4.0 or higher are shown; ratings may change and vary by region.</p>
    </>
  );
}

function InnovationPage() {
  const innovationIcons = [Sparkles, Sparkles, ScanLine, Layers3, CalendarClock];

  return (
    <>
      <PageTitle
        eyebrow="iOS platform work"
        title="Innovation spotlight"
        subtitle="Selected iOS platform integrations and engineering work."
      />
        <div className="innovation-work-grid">
          {innovations.map((item, index) => { const Icon = innovationIcons[index]; return <article className={`innovation-work-item innovation-work-${index}`} key={item.title}>
            <div className="innovation-work-copy"><div className="innovation-work-heading"><span className={`innovation-work-icon innovation-tone-${index}`}>{index < 2 ? <img src={`${import.meta.env.BASE_URL}${index === 0 ? "siri-icon.png" : "apple-intelligence-icon.png"}`} alt="" /> : <Icon size={20} />}</span><div><h2>{item.title}</h2><span>{item.tag}</span></div></div><p>{item.overview}</p><div className="innovation-work-tags">{item.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div><details><summary>View details</summary><div className="innovation-work-details"><p><strong>Challenge:</strong> {item.problem}</p><p><strong>Approach:</strong> {item.solution}</p><p><strong>Contribution:</strong> {item.contribution}</p><p><strong>Impact:</strong> {item.impact}</p></div></details></div>
            {index === 0 ? <div className="innovation-work-image"><img src={`${import.meta.env.BASE_URL}innovation-voice.jpg`} alt="Illustration of a mobile voice interface" /><span>Concept illustration</span></div> : <div className="innovation-work-flow"><span className="innovation-flow-label">Workflow</span><div>{item.architecture.map((step, stepIndex) => <span key={step}>{stepIndex > 0 && <ArrowRight size={13} aria-hidden="true" />}<span>{step}</span></span>)}</div></div>}
          </article>; })}
        </div>
    </>
  );
}

function AILabPage({ selected, setSelected }: { selected: number; setSelected: (index: number) => void }) {
  const icons = [Layers3, Code2, Bug, CalendarClock, Bot, Cpu];
  const indexAt = (offset: number) => (selected + offset + aiProjects.length) % aiProjects.length;
  const gestureStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const move = (offset: number) => setSelected(indexAt(offset));
  const selectProject = (index: number) => {
    if (index === selected) return;
    setSelected(index);
  };

  return (
    <>
      <PageTitle
        eyebrow="Applied AI engineering"
        title="AI Lab"
        subtitle="Agent workflows, engineering tools and reliability systems that make mobile product delivery more effective."
      />
      <section className="ai-carousel" aria-label="AI Lab projects" aria-roledescription="carousel">
        <div className="ai-carousel-stage" tabIndex={0} aria-label="Project cards" onKeyDown={(event) => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); } }} onPointerDown={(event) => { if (event.button === 0) { suppressClick.current = false; gestureStart.current = { x: event.clientX, y: event.clientY }; } }} onPointerUp={(event) => { const start = gestureStart.current; gestureStart.current = null; if (!start) return; const dx = event.clientX - start.x; const dy = event.clientY - start.y; if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.3) { suppressClick.current = true; window.setTimeout(() => { suppressClick.current = false; }, 300); move(dx < 0 ? 1 : -1); } }} onPointerCancel={() => { gestureStart.current = null; }} onClickCapture={(event) => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}>
          {aiProjects.map((item, index) => {
            const distance = (index - selected + aiProjects.length) % aiProjects.length;
            const offset = distance > aiProjects.length / 2 ? distance - aiProjects.length : distance;
            const isActive = offset === 0;
            const CardIcon = icons[index];
            return <article className={`ai-window ai-window-${offset < 0 ? `left-${-offset}` : offset > 0 ? `right-${offset}` : "active"}`} key={item.title} aria-hidden={Math.abs(offset) > 2 || undefined}>
              <div className="ai-window-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>{item.title}</span></div>
              {isActive ? <div className="ai-window-content" aria-live="polite"><span className={`ai-carousel-icon ai-color-${index}`}><CardIcon size={32} /></span><span className="ai-carousel-tag">{item.tag}</span><h2>{item.title}</h2><p className="ai-carousel-summary">{item.summary}</p><p className="ai-carousel-description">{item.details}</p>{item.flow && <div className="ai-carousel-flow" aria-label={`${item.title} workflow`}>{item.flow.map((step, stepIndex) => <span key={step}>{stepIndex > 0 && <ArrowRight size={13} aria-hidden="true" />}<span>{step}</span></span>)}</div>}<div className="ai-carousel-impact"><span>{index >= 3 ? "Focus" : "Reported impact"}</span><strong>{item.impact}</strong></div><div className="ai-carousel-tech" aria-label="Technologies">{item.technologies.join(" · ")}</div></div> : <button className="ai-window-preview" type="button" tabIndex={Math.abs(offset) > 2 ? -1 : 0} onClick={() => selectProject(index)} aria-label={`View ${item.title}`}><span className={`ai-carousel-icon ai-color-${index}`}><CardIcon /></span><strong>{item.title}</strong><span>{item.summary}</span></button>}
            </article>;
          })}
        </div>
        <div className="ai-carousel-controls"><div className="ai-carousel-dots" role="group" aria-label="Select a project">{aiProjects.map((item, index) => <button type="button" key={item.title} className={index === selected ? "is-active" : ""} aria-label={`Show ${item.title}`} aria-current={index === selected ? "true" : undefined} onClick={() => selectProject(index)} />)}</div></div>
      </section>
    </>
  );
}

function TrainingPage() {
  return <><PageTitle eyebrow="Learning and development" title="Learning & Recognition" subtitle="Education, training and professional recognition." /><section className="learning-group"><h2>Education & Training</h2><div className="credential-grid"><article className="credential-item"><GraduationCap aria-hidden="true" /><div><span>Certification</span><h2>Developing Generative AI Applications on AWS</h2><p>Amazon Web Services · December 2025</p></div></article><article className="credential-item"><GraduationCap aria-hidden="true" /><div><span>Education</span><h2>Bachelor of Technology in Information Technology</h2><p>Rajasthan Technical University, Kota · 2013</p></div></article></div></section><section className="learning-group"><h2>Recognition</h2><div className="credential-grid">{awards.map((award) => <article className="credential-item" key={award}><Award aria-hidden="true" /><div><h2>{award}</h2><p>Paytm</p></div></article>)}</div></section></>;
}

function ResumePage() {
  const skillIcons = [Smartphone, Layers3, Zap, ShieldCheck, ScanLine, Rocket, Cpu, Code2];
  return (
    <>
      <div className="profile-heading"><div><h1>Skills</h1><p>iOS engineering, architecture, delivery and AI workflows.</p></div><ResumeLink className="button button-primary" /></div>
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
        eyebrow="Contact"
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
        <div className="contact-aside"><div className="contact-profile"><img src={`${import.meta.env.BASE_URL}portrait.png`} alt="Illustration of Chandan Kumar" /><h2>Chandan Kumar</h2><p>Senior Tech Lead · Noida, India</p></div><div className="contact-links"><a href="mailto:chandansingh.it13@gmail.com"><Mail size={20} /><span><small>Email</small><strong>chandansingh.it13@gmail.com</strong></span></a><a href="https://www.linkedin.com/in/chandankumarios/" target="_blank" rel="noopener noreferrer"><span className="contact-linkedin-icon" aria-hidden="true">in</span><span><small>LinkedIn</small><strong>chandankumarios</strong></span></a><a href="tel:+918210028921"><Smartphone size={20} /><span><small>Phone</small><strong>+91 8210028921</strong></span></a></div></div>
      </div>
    </>
  );
}

function App() {
  const [page, setPage] = useState<PageId>(() => getPageFromHash());
  const [theme, setTheme] = useState<Theme>("light");
  const [selectedAi, setSelectedAi] = useState(0);

  useEffect(() => {
    let frame = 0;
    const syncPage = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const threshold = Math.min(window.innerHeight * 0.35, 220);
        let current: PageId = "home";
        for (const item of navigation) {
          const section = document.getElementById(item.id);
          if (section && section.getBoundingClientRect().top <= threshold) current = item.id;
        }
        setPage(current);
      });
    };
    window.addEventListener("scroll", syncPage, { passive: true });
    window.addEventListener("hashchange", syncPage);
    const initial = getPageFromHash();
    if (initial !== "home") requestAnimationFrame(() => document.getElementById(initial)?.scrollIntoView({ behavior: "instant" }));
    syncPage();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", syncPage);
      window.removeEventListener("hashchange", syncPage);
    };
  }, []);

  useEffect(() => {
    document.title = `${pageMeta[page].title} — CHANDAN.OS`;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = pageMeta[page].description;
  }, [page]);

  const content: Record<PageId, ReactNode> = {
    home: <HomePage onSelectAi={setSelectedAi} />,
    experience: <ExperiencePage />,
    projects: <ProjectsPage />,
    innovation: <InnovationPage />,
    "ai-lab": <AILabPage selected={selectedAi} setSelected={setSelectedAi} />,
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
        <div className="menubar-info"><span className="menubar-location">Noida, India</span><a className="menubar-linkedin" href="https://www.linkedin.com/in/chandankumarios/" target="_blank" rel="noopener noreferrer" aria-label="Chandan Kumar on LinkedIn" title="LinkedIn"><span aria-hidden="true">in</span></a><a className="menubar-action" href={`${import.meta.env.BASE_URL}resume.pdf`} download="Chandan_Kumar_ATS_Resume.pdf" aria-label="Download resume" title="Download resume"><Download size={18} /></a><button className="menubar-action" type="button" onClick={() => setTheme((value) => value === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button></div>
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
