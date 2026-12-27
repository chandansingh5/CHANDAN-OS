import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Home, Code2, Layers3, Sparkles, Cpu, UserRound, Mail, Zap, Rocket, ChartNoAxesColumnIncreasing, ScanLine, Smartphone, ReceiptText, Plane, Bot, ShieldCheck, Bug, CalendarClock, ArrowRight, Plus, X, Award, GraduationCap, Download, Sun, Moon } from "lucide-react";
import {
  aiProjects,
  awards,
  capabilityCards,
  experience,
  homeMetrics,
  innovations,
  navigation,
  professionalSummary,
  products,
  skills,
  type PageId,
} from "./data";

type Theme = "dark" | "light";
const navigationIcons = { home: Home, experience: Code2, projects: Layers3, innovation: Sparkles, "ai-lab": Cpu, recognition: Award, training: GraduationCap, resume: UserRound, contact: Mail };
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
const productShortcutInfo: Record<string, { name: string; category: string }> = {
  Paytm: { name: "Paytm", category: "Fintech · iOS" },
  "The Economic Times": { name: "The Economic Times", category: "News · iOS" },
  "Jio Learning": { name: "Jio Learning", category: "Education · iOS" },
  "Hubble for Smart Nursery": { name: "Hubble", category: "Smart Nursery · iOS" },
  OnStation: { name: "OnStation", category: "Lifestyle · iOS" },
};

function ProductMark({ name, mark, large = false }: { name: string; mark: string; large?: boolean }) {
  const artwork = productArtwork[name];
  return <span className={`product-mark${large ? " large" : ""}${artwork ? " has-artwork" : ""}`}>{artwork ? <img src={`${import.meta.env.BASE_URL}${artwork}`} alt="" /> : mark}</span>;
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
  recognition: { title: "Recognition", description: "Professional recognition and awards." },
  training: { title: "Training", description: "Education and professional certification." },
  resume: {
    title: "Resume",
    description:
      "Professional profile, career timeline, skills, education, certification and awards.",
  },
  contact: {
    title: "Contact",
    description: "Contact Chandan Kumar about iOS engineering and AI engineering work.",
  },
};

function getPageFromHash(): PageId {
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

function SectionHeading({ title, note }: { title: string; note?: string }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {note && <span>{note}</span>}
    </div>
  );
}

function ResumeLink({ className = "button button-secondary" }: { className?: string }) {
  return (
    <a
      className={className}
      href={`${import.meta.env.BASE_URL}resume.pdf`}
      download="Chandan_Kumar_ATS_Resume.pdf"
    >
      <span aria-hidden="true">↓</span>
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

function HomePage({ onSelectAi }: { onSelectAi: (index: number) => void }) {
  return (
    <>
      <section className="home-hero">
        <div className="glass-panel intro-panel">
          <p className="wordmark">C H A N D A N . O S</p>
          <div className="intro-copy">
            <p className="eyebrow">iOS engineering · AI systems · team leadership</p>
            <h1>
              Hi, I’m
              <br />
              <span>Chandan Kumar.</span>
            </h1>
            <p className="role-line">Senior Tech Lead, iOS at Paytm <i /> Engineering Leader</p>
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

        <div className="glass-panel featured-panel">
          <div className="featured-copy">
            <span className="status-pill">Featured</span>
            <p className="eyebrow">Scale, reliability & product engineering</p>
            <h2>Paytm</h2>
            <p>
              Building a high-scale, reliable and intelligent mobile experience for a platform serving 500M+ users.
            </p>
            <div className="tag-row">
              <span>iOS</span><span>SwiftUI</span><span>Architecture</span><span>AI</span><span>Apple Intelligence</span>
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
            {[homeMetrics[1], homeMetrics[2], homeMetrics[3], homeMetrics[0]].map((metric) => (
              <details className={`metric-chip tone-${metric.tone}`} key={metric.label}>
                <summary>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </summary>
                <span className="metric-detail">{metric.detail}</span>
              </details>
            ))}
          </div>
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
          <div className="window-title"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><h2>Release pipeline</h2><span className="pipeline-label">ILLUSTRATIVE</span></div>
          <div className="pipeline-heading"><strong>Release Pipeline · Engineering</strong><span>Example workflow</span></div>
          <p className="pipeline-branch">⌘ Jira → Code → TestFlight</p>
          <div className="delivery-steps">
            {[['BUILD', 'Implementation and build'], ['TESTS', 'Unit and UI testing'], ['SECURITY', 'Static analysis and code review'], ['DEPLOY', 'TestFlight delivery to QA'], ['RELEASE', 'App Store release']].map(([label, detail]) => (
              <div className="delivery-step" key={label}><span className="snapshot-dot" /><strong>{label}</strong><span>{detail}</span></div>
            ))}
          </div>
          <a className="text-link" href="#ai-lab">Explore AI workflows <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </>
  );
}

function ExperiencePage() {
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
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const activeProduct = products.find((item) => item.name === selectedProduct);
  useEffect(() => {
    if (selectedProduct) document.getElementById("project-details")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [selectedProduct]);

  return (
    <>
      <PageTitle
        title="Projects"
        eyebrow="iOS products"
        subtitle="iOS products built, led and scaled."
      >
        <div className="project-overview-counts"><div className="project-count"><strong>{products.length}</strong><span>iOS apps</span></div><div className="project-count"><strong>12+</strong><span>Years experience</span></div></div>
      </PageTitle>
      <div className="project-showcase has-featured">
        {products.map((product, index) => product.name === "Paytm" ? (
          <button className="project-featured" type="button" key={product.name} onClick={() => setSelectedProduct(product.name)} aria-expanded={selectedProduct === product.name}>
            <span className="project-featured-badge">Featured</span>
            <span className="project-featured-title">Paytm</span>
            <span className="project-featured-description">Building high-scale mobile experiences for a platform serving 500M+ users.</span>
            <span className="project-featured-stats"><span><strong>20%</strong><small>Faster load</small></span><span><strong>25%</strong><small>Better scrolling</small></span><span><strong>500M+</strong><small>Platform scale</small></span></span>
            <span className="showcase-feature-phone" aria-hidden="true"><span className="showcase-speaker" /><img src={`${import.meta.env.BASE_URL}paytm-logo.svg`} alt="" /><span className="showcase-phone-actions"><ScanLine /><Smartphone /><ReceiptText /><Plane /></span><span className="showcase-phone-banner">Secure payments<br />for everyone</span></span>
            <span className="project-featured-action">View contribution <ArrowRight size={14} /></span>
          </button>
        ) : (
          <button className={`showcase-product showcase-color-${index % 6}`} type="button" key={product.name} onClick={() => setSelectedProduct(product.name)} aria-expanded={selectedProduct === product.name}>
            <ProductMark name={product.name} mark={product.mark} large />
            <strong>{productShortcutInfo[product.name]?.name ?? product.name}</strong>
            <span className="showcase-category">{product.category}</span>
            <span className="showcase-phone" aria-hidden="true"><span className="showcase-speaker" /><span>{product.tags[0]}</span><span>{product.tags[1] ?? product.category}</span></span>
          </button>
        ))}
        <a className="showcase-product showcase-ai" href="#ai-lab"><span className="showcase-ai-icon"><Cpu size={30} /></span><strong>Open AI Lab</strong><span aria-hidden="true">→</span></a>
      </div>
      {activeProduct && <section className="project-detail-panel glass-panel" id="project-details" aria-live="polite"><div><span className="eyebrow">{activeProduct.category}</span><h2>{activeProduct.name}</h2></div><button className="project-detail-close" type="button" onClick={() => setSelectedProduct(null)} aria-label="Close project details">×</button><p>{activeProduct.description}</p><h3>My contribution</h3><p>{activeProduct.contribution}</p><div className="tag-row">{activeProduct.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></section>}
    </>
  );
}

function InnovationPage() {
  const [selected, setSelected] = useState(0);
  const innovation = innovations[selected];

  return (
    <>
      <PageTitle
        eyebrow="iOS platform work"
        title="Innovation spotlight"
        subtitle="Selected Apple platform integrations and reusable engineering solutions, presented from the supplied resume."
      >
        <div className="project-count"><strong>05</strong><span>innovations</span></div>
      </PageTitle>
      <div className="innovation-layout reference-innovation">
        <div className="innovation-list" role="tablist" aria-label="Select an innovation">
          {innovations.map((item, index) => (
            <button
              className={`innovation-choice glass-panel ${selected === index ? "is-selected" : ""}`}
              id={`innovation-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected === index}
              aria-controls="innovation-detail"
              key={item.title}
              onClick={() => setSelected(index)}
            >
              <span className="innovation-icon" aria-hidden="true">{item.icon}</span>
              <span><strong>{item.title}</strong><small>{item.overview}</small></span>
              <span className="choice-arrow" aria-hidden="true">→</span>
            </button>
          ))}
        </div>
        <section
          className="innovation-detail glass-panel"
          id="innovation-detail"
          role="tabpanel"
          aria-labelledby={`innovation-tab-${selected}`}
          key={innovation.title}
        >
          <span className="status-pill"><i /> {innovation.tag}</span>
          <h2>{innovation.title}</h2>
          <p className="detail-lead">{innovation.overview}</p>
          <div className="detail-grid">
            <div className="detail-card"><h3>Overview</h3><p>{innovation.overview}</p></div>
            <div className="detail-card"><h3>Problem</h3><p>{innovation.problem}</p></div>
            <div className="detail-card"><h3>Solution</h3><p>{innovation.solution}</p></div>
            <div className="detail-card">
              <h3>Architecture</h3>
              <div className="architecture-flow">{innovation.architecture.map((step, index) => <span key={step}>{index > 0 && <b aria-hidden="true">→</b>}{step}</span>)}</div>
            </div>
            <div className="detail-card"><h3>My contribution</h3><p>{innovation.contribution}</p></div>
            <div className="detail-card"><h3>Impact</h3><p>{innovation.impact}</p></div>
          </div>
          <div className="detail-footer">
            <div><h3>Technologies</h3><div className="tag-row">{innovation.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
            <div className="demo-placeholder"><span aria-hidden="true">▧</span><p>{innovation.demo}</p></div>
          </div>
        </section>
      </div>
    </>
  );
}

function AILabPage({ selected, setSelected }: { selected: number; setSelected: (index: number) => void }) {
  const project = aiProjects[selected];
  const [detailOpen, setDetailOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const icons = [Layers3, Code2, Bug, CalendarClock, Bot, Cpu];
  const summaries = [
    "Connecting Jira analysis, implementation, testing and TestFlight delivery.",
    "Reviewing pull requests against engineering standards and surfacing feedback.",
    "Bringing crash reports, source code and logs together for investigation.",
    "A release engineering concept; implementation details are not yet verified.",
    "Applying LLM agents and orchestration to engineering workflows.",
    "Exploring MCP integrations and retrieval-augmented generation.",
  ];

  useEffect(() => {
    if (detailOpen && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  }, [detailOpen]);

  return (
    <>
      <PageTitle
        eyebrow="Applied AI engineering"
        title="AI Lab"
        subtitle="Agent workflows, engineering tools and reliability systems that make mobile product delivery more effective."
      />
      <div className="ai-workspace reference-ai-workspace">
        <div className="ai-project-grid">
          <svg className="ai-map-lines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><path d="M 300 100 C 455 100 365 300 500 300"/><path d="M 300 300 C 385 300 405 340 500 300"/><path d="M 300 500 C 455 500 365 300 500 300"/><path d="M 500 300 C 635 300 545 100 700 100"/><path d="M 500 300 C 595 260 615 300 700 300"/><path d="M 500 300 C 635 300 545 500 700 500"/></svg>
          <div className="ai-map-hub" aria-hidden="true"><Cpu /><strong>AI</strong></div>
          {aiProjects.map((item, index) => { const Icon = icons[index]; return (
            <button
              className={`ai-project-card glass-panel ai-map-card-${index} ${detailOpen && selected === index ? "is-selected" : ""}`}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={detailOpen && selected === index}
              aria-controls="ai-project-details"
              key={item.title}
              onClick={() => {
                setSelected(index);
                setDetailOpen(true);
              }}
            >
              <span className="ai-map-heading"><span className="ai-project-icon" aria-hidden="true"><Icon /></span><strong>{item.title}</strong><ArrowRight className="ai-map-arrow" size={17} aria-hidden="true" /></span>
              <span className="ai-project-summary">{summaries[index]}</span>
            </button>
          ); })}
        </div>
        {detailOpen && <dialog ref={dialogRef} id="ai-project-details" className="ai-detail ai-detail-dialog glass-panel" aria-labelledby="ai-detail-title" onClose={() => setDetailOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
          <div className="ai-dialog-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>AI Lab</span><button className="ai-detail-close" type="button" aria-label="Close details" onClick={() => dialogRef.current?.close()}><X size={18} /></button></div>
          <div className="ai-dialog-content">
          <span className="eyebrow">{project.tag}</span>
          <h2 id="ai-detail-title">{project.title}</h2>
          <p className="detail-lead">{project.details}</p>
          {project.flow && (
            <div className="workflow-section"><h3>Workflow</h3><div className="workflow-flow" aria-label={`${project.title} process`}>
              {project.flow.map((step, index) => (
                <span className="workflow-step" key={step}>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  {step}
                </span>
              ))}
            </div></div>
          )}
          <div className="ai-detail-impact"><span>{selected === 3 ? "Status" : selected > 3 ? "Focus" : "Reported impact"}</span><strong>{project.impact}</strong></div>
          <div className="technology-list"><h3>Technologies & concepts</h3><div className="tag-row">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
          {selected === 3 && <p className="evidence-note">Implementation details have not yet been verified.</p>}
          </div>
        </dialog>}
      </div>
    </>
  );
}

function RecognitionPage() {
  return <><PageTitle eyebrow="Career highlights" title="Recognition" subtitle="Recognition received at Paytm." /><div className="credential-grid">{awards.map((award) => <article className="credential-item" key={award}><Award aria-hidden="true" /><div><h2>{award}</h2><p>Paytm</p></div></article>)}</div></>;
}

function TrainingPage() {
  return <><PageTitle eyebrow="Learning and development" title="Training" subtitle="Education and professional certification." /><div className="credential-grid"><article className="credential-item"><GraduationCap aria-hidden="true" /><div><span>Certification</span><h2>Developing Generative AI Applications on AWS</h2><p>Amazon Web Services · December 2025</p></div></article><article className="credential-item"><GraduationCap aria-hidden="true" /><div><span>Education</span><h2>Bachelor of Technology in Information Technology</h2><p>Rajasthan Technical University, Kota · 2013</p></div></article></div></>;
}

function ResumePage() {
  return (
    <>
      <div className="resume-hero">
        <img className="resume-avatar" src={`${import.meta.env.BASE_URL}portrait.png`} alt="Illustration of Chandan Kumar" />
        <div>
          <p className="eyebrow">Executive profile</p>
          <h1>Chandan Kumar</h1>
          <p className="resume-role">Senior Tech Lead @ Paytm <i /> iOS + AI Engineering</p>
          <p className="resume-summary">{professionalSummary}</p>
          <div className="button-row"><ResumeLink className="button button-primary" /><a className="button button-secondary" href="#contact">Contact</a></div>
        </div>
        <div className="resume-stat-grid">
          <div><strong>12+</strong><span>years experience</span></div>
          <div><strong>500M+</strong><span>Paytm platform scale</span></div>
          <div><strong>10</strong><span>engineers led</span></div>
        </div>
      </div>

      <div className="resume-layout">
        <div className="resume-column">
          <section className="resume-section glass-panel">
            <SectionHeading title="Core skills" />
            {skills.map((group) => (
              <div className="skill-group" key={group.category}>
                <h3>{group.category}</h3>
                <div className="tag-row">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </div>
            ))}
          </section>
          <section className="resume-section glass-panel">
            <SectionHeading title="Education" />
            <h3>Bachelor of Technology in Information Technology</h3>
            <p>Rajasthan Technical University, Kota <i /> 2013</p>
          </section>
          <section className="resume-section glass-panel">
            <SectionHeading title="Certification" />
            <h3>Developing Generative AI Applications on AWS</h3>
            <p>Amazon Web Services (AWS) <i /> December 2025</p>
          </section>
        </div>
        <div className="resume-column">
          <section className="resume-section glass-panel">
            <SectionHeading title="Career timeline" note="Latest resume" />
            <div className="resume-timeline">
              {experience.map((role) => (
                <div className="resume-timeline-item" key={role.company}>
                  <span className="timeline-marker" />
                  <span className="timeline-period">{role.period}</span>
                  <h3>{role.company}</h3>
                  <p>{role.title} <i /> {role.location}</p>
                  <p className="resume-job-summary">{role.summary}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="resume-section glass-panel">
            <SectionHeading title="Awards" />
            <div className="award-list">{awards.map((award) => <span className="award-chip" key={award}>✦ {award}</span>)}</div>
          </section>
        </div>
      </div>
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
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
    window.location.href = `mailto:chandansingh.it13@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <>
      <PageTitle
        eyebrow="Let’s connect"
        title="Contact"
        subtitle="For conversations about iOS engineering, technical leadership and AI-powered engineering systems."
      />
      <div className="contact-layout">
        <section className="contact-card glass-panel">
          <span className="eyebrow">Professional details</span>
          <h2>Start a conversation.</h2>
          <p>Reach out directly or use the form to open a message in your email application.</p>
          <div className="contact-methods">
            <a href="mailto:chandansingh.it13@gmail.com"><span aria-hidden="true">✉</span><span><small>Email</small><strong>chandansingh.it13@gmail.com</strong></span></a>
            <a href="tel:+918210028921"><span aria-hidden="true">⌕</span><span><small>Phone</small><strong>+91 8210028921</strong></span></a>
            <div><span aria-hidden="true">⌖</span><span><small>Location</small><strong>Noida, India</strong></span></div>
            <a href="https://www.linkedin.com/in/chandankumarios/"><span aria-hidden="true">in</span><span><small>LinkedIn</small><strong>chandankumarios</strong></span></a>
            <div className="contact-unverified"><span aria-hidden="true">⌘</span><span><small>GitHub</small><strong>Profile URL not supplied</strong></span></div>
          </div>
        </section>
        <form className="contact-form glass-panel" onSubmit={handleSubmit}>
          <span className="eyebrow">Email fallback</span>
          <h2>Send a message</h2>
          <p>Your email app will open with the message details filled in. Nothing is submitted to a server.</p>
          <label htmlFor="contact-name">Name</label>
          <input autoComplete="name" id="contact-name" name="name" required maxLength={100} />
          <label htmlFor="contact-email">Email</label>
          <input autoComplete="email" id="contact-email" name="email" type="email" required maxLength={254} />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows={5} required maxLength={3000} />
          <button className="button button-primary" type="submit">Open email draft <span aria-hidden="true">→</span></button>
          {sent && <p className="form-status" role="status">Your email app should open with this message. If it didn’t, email chandansingh.it13@gmail.com directly.</p>}
        </form>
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
    recognition: <RecognitionPage />,
    training: <TrainingPage />,
    resume: <ResumePage />,
    contact: <ContactPage />,
  };

  return (
    <div className={`app-shell theme-${theme}`}>
      <Navigation page={page} />
      <header className="desktop-menubar">
        <a className="menubar-brand" href="#home">CHANDAN.OS</a>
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
