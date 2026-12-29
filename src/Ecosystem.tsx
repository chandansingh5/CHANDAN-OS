import { Component, lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, ChartNoAxesColumnIncreasing, Code2, Layers3, Pause, Play, ScanLine, Smartphone, Sparkles, Zap } from "lucide-react";
import { capabilityCards } from "./data";

const Sphere = lazy(() => import("./EngineeringSphere"));
const SCROLL_IDLE_DELAY_MS = 700;
const icons = [Code2, Layers3, Bot, Zap, Sparkles, ChartNoAxesColumnIncreasing];
const destinations = ["#experience", "#innovation", "#ai-lab", "#experience", "#ai-lab", "#ai-lab"];

class SphereBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export function EngineeringEcosystem({ theme }: { theme: "light" | "dark" }) {
  const stageRef = useRef<HTMLElement>(null);
  const [canRender, setCanRender] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    let timer = 0;
    let active = false;
    const onScroll = () => {
      if (!active) { active = true; setScrolling(true); }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { active = false; setScrolling(false); }, SCROLL_IDLE_DELAY_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); window.clearTimeout(timer); setScrolling(false); };
  }, [visible]);

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;
    const compact = window.matchMedia("(max-width: 900px), (max-height: 700px), (prefers-reduced-motion: reduce)");
    let inView = false;
    const start = () => {
      if (compact.matches) return;
      try {
        const canvas = document.createElement("canvas");
        if (canvas.getContext("webgl2") || canvas.getContext("webgl")) setCanRender(true);
      } catch { /* Navigation remains available without WebGL. */ }
    };
    const handleLayout = () => { if (compact.matches) { setCanRender(false); setSceneReady(false); } else if (inView) start(); };
    compact.addEventListener("change", handleLayout);
    if (!("IntersectionObserver" in window)) { inView = true; setVisible(true); start(); return () => compact.removeEventListener("change", handleLayout); }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      setVisible(inView);
      if (inView) start();
    }, { rootMargin: "200px" });
    observer.observe(element.closest("#home") ?? element);
    return () => { observer.disconnect(); compact.removeEventListener("change", handleLayout); };
  }, []);

  useLayoutEffect(() => {
    const root = stageRef.current;
    const home = root?.closest<HTMLElement>("#home");
    if (!root || !home) return;
    const updateSize = () => {
      const homeBounds = home.getBoundingClientRect();
      const rootBounds = root.getBoundingClientRect();
      const center = rootBounds.top - homeBounds.top + rootBounds.height / 2;
      const visibleHeight = Math.min(homeBounds.height, window.innerHeight - Math.max(0, homeBounds.top));
      const radius = Math.max(0, Math.min(homeBounds.width / 2 - 24, center - 24, visibleHeight - center - 24));
      const orbitRadius = Math.max(0, Math.min(homeBounds.width / 2 - 72, center - 36, visibleHeight - center - 36));
      root.style.setProperty("--ecosystem-size", `${Math.round(radius * 2)}px`);
      root.style.setProperty("--ecosystem-orbit-radius", `${Math.round(orbitRadius)}px`);
    };
    updateSize();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(updateSize);
    observer?.observe(home);
    observer?.observe(root);
    window.addEventListener("resize", updateSize);
    return () => { observer?.disconnect(); window.removeEventListener("resize", updateSize); root.style.removeProperty("--ecosystem-size"); root.style.removeProperty("--ecosystem-orbit-radius"); };
  }, []);

  useEffect(() => {
    const root = stageRef.current;
    if (!root || !visible || scrolling || reducedMotion) return;
    const desktop = window.matchMedia("(min-width: 901px) and (min-height: 701px)");
    const links = Array.from(root.querySelectorAll<HTMLElement>(".ecosystem-link"));
    const panels = Array.from(document.querySelectorAll<HTMLElement>("#home .home-hero > .glass-panel, #home .home-dashboard > .dashboard-panel"));
    const update = () => {
      const bounds = panels.map((panel) => panel.getBoundingClientRect());
      const rootBounds = root.getBoundingClientRect();
      const centerY = rootBounds.top + rootBounds.height / 2;
      const overlaps = links.map((link) => {
        const box = link.getBoundingClientRect();
        const intersects = (panel: DOMRect) => {
          const topPanel = (panel.top + panel.bottom) / 2 < centerY;
          const leadingEdge = topPanel ? box.top + box.height / 2 : box.top;
          return box.left < panel.right && box.right > panel.left && leadingEdge < panel.bottom && box.bottom > panel.top;
        };
        return bounds.some(intersects);
      });
      links.forEach((link, index) => {
        link.classList.toggle("is-over-panel", overlaps[index]);
      });
    };
    let timer = 0;
    const syncLayout = () => {
      window.clearInterval(timer);
      if (desktop.matches) {
        update();
        timer = window.setInterval(update, 160);
      } else {
        links.forEach((link) => link.classList.remove("is-over-panel"));
      }
    };
    desktop.addEventListener("change", syncLayout);
    syncLayout();
    return () => { desktop.removeEventListener("change", syncLayout); window.clearInterval(timer); };
  }, [visible, scrolling, reducedMotion, canRender]);

  return <section ref={stageRef} className={`engineering-ecosystem${sceneReady ? " has-3d-label" : ""}${hovered || scrolling || reducedMotion || !visible ? " is-paused" : ""}`} aria-labelledby="ecosystem-title">
    <div className="ecosystem-stage">
      <h2 id="ecosystem-title" className="ecosystem-title">My Engineering Ecosystem</h2>
      <div className="ecosystem-scene" aria-hidden="true">
        {canRender && <SphereBoundary><Suspense fallback={null}><Sphere active={visible && !hovered && !scrolling && !reducedMotion} theme={theme} onReady={() => setSceneReady(true)} /></Suspense></SphereBoundary>}
      </div>
      <nav className="ecosystem-orbits" aria-label="Engineering capabilities" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setHovered(true)} onBlurCapture={(event) => { if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setHovered(false); }}>
        {capabilityCards.map((item, index) => {
          const Icon = icons[index];
          return <div className={`ecosystem-orbit ecosystem-orbit-${index}`} key={item.title}>
            <a href={destinations[index]} className="ecosystem-link" aria-label={item.title} title={item.title}>
              <Icon size={21} aria-hidden="true" /><span>{item.title}</span>
            </a>
          </div>;
        })}
      </nav>
    </div>
  </section>;
}

const showcases = [
  { title: "iOS Products", icon: Smartphone, caption: "Mobile experiences", href: "#projects" },
  { title: "Siri & App Intents", icon: Sparkles, caption: "Voice and shortcuts", href: "#innovation" },
  { title: "Apple Vision", icon: ScanLine, caption: "On-device recognition", href: "#innovation" },
  { title: "AI Engineering", icon: Bot, caption: "Agent workflows", href: "#ai-lab" },
  { title: "Performance", icon: ChartNoAxesColumnIncreasing, caption: "Responsive experiences", href: "#experience" },
  { title: "Modular SDK", icon: Layers3, caption: "Reusable architecture", href: "#innovation" },
];

export function MobileShowcase() {
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const reducedMotion = useReducedMotion();
  const item = showcases[selected];
  const Icon = item.icon;

  useEffect(() => {
    if (paused || reducedMotion || !autoPlay) return;
    const timer = window.setInterval(() => setSelected((current) => (current + 1) % showcases.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, autoPlay]);

  return <section className={`mobile-showcase${paused || !autoPlay ? " is-paused" : ""}`} aria-labelledby="mobile-showcase-title" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
    <div className="showcase-copy"><span className="showcase-eyebrow">MOBILE ENGINEERING</span><h2 id="mobile-showcase-title">Work in motion</h2><p>From on-device intelligence to reliable mobile experiences.</p>
      <div className="showcase-selector" role="group" aria-label="Choose a mobile showcase">{showcases.map((showcase, index) => <button key={showcase.title} type="button" className={index === selected ? "is-selected" : ""} aria-pressed={index === selected} onClick={() => setSelected(index)}>{showcase.title}</button>)}</div>
      {!reducedMotion && <button className="showcase-autoplay" type="button" onClick={() => setAutoPlay((value) => !value)} aria-label={autoPlay ? "Pause showcase animation" : "Play showcase animation"} title={autoPlay ? "Pause showcase animation" : "Play showcase animation"}>{autoPlay ? <Pause size={15} /> : <Play size={15} />}</button>}
      <a className="showcase-explore" href={item.href}>Explore {item.title} <ArrowRight size={16} aria-hidden="true" /></a>
    </div>
    <div className={`showcase-device showcase-mode-${selected}`} aria-label={`Illustration: ${item.title}`}>
      <div className="showcase-device-notch" /><div className="showcase-device-body"><span className="showcase-device-label">CHANDAN.OS</span><span className="showcase-device-icon"><Icon size={30} aria-hidden="true" /></span><strong>{item.title}</strong><small>{item.caption}</small><div className="showcase-device-art" aria-hidden="true"><i /><i /><i /><i /><i /></div><span className="showcase-device-footer">ILLUSTRATIVE</span></div>
    </div>
  </section>;
}
