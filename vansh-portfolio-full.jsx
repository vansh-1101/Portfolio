import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────── */
const GLOBAL_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    max-width: 100vw;
    overflow-x: hidden;
  }
  html { scroll-behavior: smooth; }
  
  body { 
    cursor: none; 
    font-family: 'Space Grotesk', sans-serif; 
    background: #FF4B2B; 
    color: #fff; 
  }
  
  ::selection { background: #000; color: #FF4B2B; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.2); border-radius: 2px; }

  /* Custom Cursor */
  @media (hover: hover) and (pointer: fine) {
  .cursor-dot {
    width: 6px; height: 6px; background: #fff;
    border-radius: 50%; position: fixed; pointer-events: none;
    z-index: 9999; transform: translate(-50%,-50%) scale(1);
    transition: opacity 0.3s ease, transform 0.3s ease, width 0.3s, height 0.3s;
    mix-blend-mode: difference;
  }
  .cursor-dot.hovering, .cursor-dot.view {
    opacity: 0; transform: translate(-50%, -50%) scale(0.1);
  }
  .cursor-ring {
    width: 36px; height: 36px; border: 1px solid rgba(255, 255, 255, 0.4);
    border-radius: 50%; position: fixed; pointer-events: none;
    z-index: 9998; transform: translate(-50%,-50%);
    transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-width 0.3s ease, background 0.3s ease, color 0.3s ease, border-color 0.3s ease;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 600; letter-spacing: 0.15em; color: transparent;
    mix-blend-mode: difference;
  }
  .cursor-ring.hovering { 
    width: 48px; height: 48px; 
    border-width: 0; background: #fff; 
  }
  .cursor-ring.view {
    width: 80px; height: 80px; background: #fff; border-color: transparent; color: #000;
    border-width: 0;
  }
  }

  @media (hover: none) {
    .cursor-dot, .cursor-ring { display: none !important; }
    body { cursor: auto; }
  }
  
  /* Theme Transitions */
  .app-container {
    transition: background-color 0.8s ease, color 0.8s ease;
    min-height: 100vh;
    max-width: 100vw;
    overflow-x: hidden;
  }
  
  .theme-orange { background: #FF4B2B; color: #fff; }
  .theme-white { background: #FFFFFF; color: #050505; }
  .theme-black { background: #0A0A0A; color: #ffffff; }

  /* Keyframes */
  @keyframes slideL { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @keyframes float  { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-14px) rotate(1deg)} }
  @keyframes autoTilt {
    0%   { transform: perspective(800px) rotateY(0deg) rotateX(0deg); }
    25%  { transform: perspective(800px) rotateY(12deg) rotateX(-6deg); }
    50%  { transform: perspective(800px) rotateY(0deg) rotateX(6deg); }
    75%  { transform: perspective(800px) rotateY(-12deg) rotateX(-3deg); }
    100% { transform: perspective(800px) rotateY(0deg) rotateX(0deg); }
  }
  .mobile-auto-tilt {
    animation: autoTilt 5s ease-in-out infinite;
    will-change: transform;
  }
  .float-avatar {
    animation: float 6s ease-in-out infinite;
    will-change: transform;
  }
  @keyframes dotPulse { 0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,0.5)} 50%{box-shadow:0 0 0 8px rgba(255,255,255,0)} }
  @keyframes dotPulseBlack { 0%,100%{box-shadow:0 0 0 0 rgba(0,0,0,0.5)} 50%{box-shadow:0 0 0 8px rgba(0,0,0,0)} }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  .timeline-dot-active.theme-orange { animation: dotPulse 2s infinite; }
  .timeline-dot-active.theme-white { animation: dotPulseBlack 2s infinite; background: #000 !important; }

  /* Reveals */
  .reveal { opacity: 0; transform: translateY(50px); transition: all 0.9s cubic-bezier(0.16, 1, 0.3, 1); }
  .reveal.visible { opacity: 1; transform: translateY(0); }
  .reveal-delay-1 { transition-delay: 0.1s; }
  .reveal-delay-2 { transition-delay: 0.2s; }
  .reveal-delay-3 { transition-delay: 0.3s; }

  .lazy-img { opacity: 0; transition: opacity 0.8s ease-in-out; }
  .lazy-img.loaded { opacity: 1; }

  /* 3D Hero Parallax */
  .hero-3d-wrapper { perspective: 1200px; transform-style: preserve-3d; }
  .hero-3d-inner { transition: transform 0.15s ease-out; transform-style: preserve-3d; }
  .hero-avatar-layer { transform: translateZ(60px); filter: drop-shadow(0 40px 60px rgba(0,0,0,0.25)); }
  .hero-text-layer { transform: translateZ(90px); }

  /* Infinite Scroll Strip */
  .scroll-track { 
    animation: slideL 22s linear infinite; 
    display: flex;
    width: max-content;
    will-change: transform;
  }
  
  /* Project Card */
  .project-card { 
    position: relative; display: block; overflow: hidden; border-radius: 20px; 
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s; 
    background: #f4f4f4; text-decoration: none; color: inherit; 
  }
  .project-img-wrapper { width: 100%; aspect-ratio: 16/10; overflow: hidden; position: relative; }
  .project-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
  .project-card:hover .project-img { transform: scale(1.08); }
  .project-card:hover { transform: translateY(-8px); box-shadow: 0 30px 60px rgba(0,0,0,0.08); }
  
  /* Pill hover */
  .tag-pill { transition: background 0.3s, transform 0.3s; }
  .tag-pill:hover { transform: translateY(-2px); }

  /* Skill bar */
  .skill-bar-fill { height:100%; border-radius:999px; background:currentColor; width:0; transition: width 1.2s cubic-bezier(.22,1,.36,1); }
  .skill-bar-fill.animated { width: var(--target); }

  .desktop-only { display: block; }
  .mobile-only { display: none; }
  
  /* Reduced Motion */
  @media (prefers-reduced-motion: reduce) {
    *, ::before, ::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  @media(max-width:1024px){
    .timeline-dot-active.theme-white { left: 0 !important; }
  }

  @media(max-width:768px){
    .desktop-only { display:none !important; }
    .mobile-only { display:block !important; }
    
    .hero-3d-wrapper { perspective: 1200px; }
    .hero-3d-inner { transform: none !important; }
    .hero-avatar-layer { filter: none; }
    .hero-text-layer { position: static !important; }
    
    h2, h3, .anton-text { letter-spacing: 0.05em !important; }
  }
`;

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const SKILLS = [
  {
    cat: "Frontend", items: [
      { name: "HTML / CSS", level: 88 }, { name: "JavaScript", level: 82 },
      { name: "React", level: 75 }, { name: "Flutter", level: 70 },
    ]
  },
  {
    cat: "Backend & DB", items: [
      { name: "Java", level: 72 }, { name: "TypeScript", level: 68 },
      { name: "MongoDB", level: 65 }, { name: "SQL / DBMS", level: 78 },
    ]
  },
  {
    cat: "Other", items: [
      { name: "C / C++", level: 76 }, { name: "Tableau", level: 65 },
      { name: "AI / ML Basics", level: 60 }, { name: "Cybersecurity", level: 55 },
    ]
  },
];

const PROJECTS = [
  {
    title: "Maruti Overseas",
    year: "2026",
    desc: "A comprehensive digital gateway for students aspiring to study abroad. Provides essential resources, tools, and professional consultation services to simplify international education.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Consultation"],
    img: "/maruti_overseas.png",
    url: "https://marutioverseasconsultancy.netlify.app/",
    featured: true
  },
  {
    title: "Dhimahi CRM",
    year: "2026",
    desc: "A full-stack Customer Relationship Management (CRM) application tailored for financial hubs. Built with Supabase integration for seamless client data and portfolio management.",
    tags: ["React", "Supabase", "CRM", "Finance"],
    img: "/dhimahi_crm.png",
    url: "https://dhimahi-crm.netlify.app/dashboard",
    featured: false
  },
  {
    title: "VMAX Men's Clothing",
    year: "2026",
    desc: "A premium tailor shop website showcasing bespoke men's tailoring services. Features a modern service display and interactive map integration.",
    tags: ["HTML", "Tailwind CSS", "JavaScript", "E-commerce"],
    img: "/vmax_clothing.png",
    url: "https://vmax-mens-clothing.netlify.app/",
    featured: false
  },
  {
    title: "Law Check",
    year: "2025",
    desc: "A Flask-based web application designed to bridge the gap between clients and verified legal professionals in India. Developed as a final year BCA capstone project.",
    tags: ["Python", "Flask", "SQLite", "Tailwind CSS"],
    img: "/law_check.png",
    url: "https://github.com/vansh-1101/Law-Check-BCA-Porject",
    featured: false
  },
  {
    title: "3D Hand Gesture",
    year: "2026",
    desc: "An advanced interactive 3D particle visualization system leveraging AI-powered hand tracking for real-time gesture-based control.",
    tags: ["AI", "Hand Tracking", "3D Particles", "JavaScript"],
    img: "/gesture_simulation.png",
    url: "https://vansh-1101.github.io/3d-Hand-Gesture-Simulation/",
    featured: false
  }
];

const TIMELINE = [
  { year: "2020–2021", label: "SSC · SVM Ahmedabad", detail: "88% — Strong foundation in sciences & maths.", side: "left" },
  { year: "2022–2023", label: "HSC · Solaris School, Ahmedabad", detail: "79% — Deepened interest in computing & technology.", side: "right" },
  { year: "Jan 2023", label: "BCA at SCPIMR (SFI), Ahmedabad", detail: "Enrolled in Bachelor of Computer Applications — currently in final year.", side: "left" },
  { year: "2024", label: "AI / ML Course · Teachnook", detail: "Completed structured AI & machine learning training.", side: "right" },
  { year: "2024", label: "Royal Technosoft Hackathon", detail: "Team of 5 — built & presented a live project using C++ & Tableau.", side: "left" },
  { year: "2025", label: "LawCheck — AI Legal Web App", detail: "Built full-stack AI-powered legal information platform solo.", side: "right" },
];

const TECH_STRIP = [
  { icon: "⚛", name: "React" }, { icon: "◈", name: "Flutter" },
  { icon: "JS", name: "JavaScript" }, { icon: "TS", name: "TypeScript" },
  { icon: "☕", name: "Java" }, { icon: "C++", name: "C++" },
  { icon: "🍃", name: "MongoDB" }, { icon: "⬡", name: "SQL" },
  { icon: "</>", name: "HTML/CSS" }, { icon: "📊", name: "Tableau" },
];

const STATS = [
  { num: "4+", label: "Projects Shipped" },
  { num: "2+", label: "Years Coding" },
  { num: "1", label: "Hackathon" },
  { num: "BCA", label: "Degree in Progress" },
];

/* ─────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────── */
function useReveal() {
  const bp = useBreakpoint();
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
        }
      }),
      { threshold: 0.01, rootMargin: "100px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [bp]);
}

function useSkillBars() {
  const bp = useBreakpoint();
  useEffect(() => {
    const bars = document.querySelectorAll(".skill-bar-fill");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("animated");
      }),
      { threshold: 0.01, rootMargin: "100px" }
    );
    bars.forEach((b) => obs.observe(b));
    return () => obs.disconnect();
  }, [bp]);
}

function useBreakpoint() {
  const [bp, setBp] = useState('desktop');
  useEffect(() => {
    const check = () => {
      const w = window.innerWidth;
      if (w >= 1024) setBp('desktop');
      else if (w >= 768) setBp('tablet');
      else setBp('mobile');
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return bp;
}

/* ─────────────────────────────────────────────
   SUBCOMPONENTS
───────────────────────────────────────────── */

const LazyImage = ({ src, alt, className, style }) => {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) setLoaded(true);
  }, []);
  return (
    <img
      ref={imgRef} src={src} alt={alt}
      className={`${className || ''} lazy-img ${loaded ? 'loaded' : ''}`}
      style={style} onLoad={() => setLoaded(true)} loading="lazy"
    />
  );
};

// Avatar illustration (Same as previous)
const VanshAvatar = () => (
  <svg viewBox="0 0 360 480" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", overflow: "visible" }}>
    <defs>
      <radialGradient id="skinGrad" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#FDDBB4" />
        <stop offset="100%" stopColor="#E8A87C" />
      </radialGradient>
      <radialGradient id="bodyGrad" cx="50%" cy="30%" r="70%">
        <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
        <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
      </radialGradient>
    </defs>
    {/* Boxy tech goggles over eyes */}
    <path d="M30 480 Q30 360 180 340 Q330 360 330 480Z" fill="url(#bodyGrad)" />
    <path d="M150 355 L180 395 L210 355 L200 345 L180 375 L160 345Z" fill="rgba(255,255,255,0.4)" />
    <path d="M174 360 L186 360 L192 430 L180 440 L168 430Z" fill="rgba(253,38,1,0.6)" />
    <rect x="160" y="295" width="40" height="65" rx="18" fill="url(#skinGrad)" />
    <ellipse cx="180" cy="215" rx="82" ry="95" fill="url(#skinGrad)" />
    <path d="M100 200 Q98 130 130 108 Q155 95 180 93 Q210 92 236 108 Q266 130 262 200 Q248 158 226 142 Q204 130 180 130 Q156 130 134 142 Q112 158 100 200Z" fill="#2C1A0E" />
    <path d="M99 210 Q95 240 105 260 Q100 250 102 235Z" fill="#2C1A0E" />
    <path d="M261 210 Q265 240 255 260 Q260 250 258 235Z" fill="#2C1A0E" />
    <ellipse cx="100" cy="225" rx="11" ry="16" fill="url(#skinGrad)" />
    <path d="M104 218 Q108 225 104 232" stroke="#E0976A" strokeWidth="1.5" fill="none" />
    <ellipse cx="260" cy="225" rx="11" ry="16" fill="url(#skinGrad)" />

    {/* Futuristic Goggles */}
    <path d="M125 185 L235 185 Q245 185 245 195 L245 220 Q245 230 235 230 L125 230 Q115 230 115 220 L115 195 Q115 185 125 185Z" fill="#111" stroke="#FF4B2B" strokeWidth="3" />
    <rect x="130" y="192" width="40" height="30" rx="5" fill="#FF4B2B" opacity="0.8" />
    <rect x="190" y="192" width="40" height="30" rx="5" fill="#FF4B2B" opacity="0.8" />
    <line x1="170" y1="207" x2="190" y2="207" stroke="#333" strokeWidth="4" />
    <circle cx="150" cy="207" r="4" fill="#fff" opacity="0.6" />
    <circle cx="210" cy="207" r="4" fill="#fff" opacity="0.6" />
    <path d="M105 205 L115 205" stroke="#111" strokeWidth="8" />
    <path d="M245 205 L255 205" stroke="#111" strokeWidth="8" />

    {/* Nose and Mouth below goggles */}
    <path d="M176 235 Q173 248 170 257 Q180 261 190 257 Q187 248 184 235" stroke="#D4896A" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <ellipse cx="172" cy="257" rx="5" ry="3.5" fill="rgba(180,100,60,0.3)" />
    <ellipse cx="188" cy="257" rx="5" ry="3.5" fill="rgba(180,100,60,0.3)" />
    <path d="M161 278 Q180 288 199 278" stroke="#C07050" strokeWidth="2.5" fill="none" strokeLinecap="round" />

    <rect x="135" y="400" width="90" height="38" rx="8" fill="rgba(253,38,1,0.5)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
    <text x="180" y="423" textAnchor="middle" fill="white" fontSize="13" fontFamily="monospace" fontWeight="bold">&lt;VD /&gt;</text>
  </svg>
);

// Section heading
const SectionHead = ({ eyebrow, title, right, isMobile }) => (
  <div className="reveal" style={{ textAlign: right && !isMobile ? "right" : "left", marginBottom: "clamp(32px,5vw,56px)" }}>
    <div style={{ fontSize: 11, letterSpacing: isMobile ? "0.12em" : "0.2em", opacity: 0.6, marginBottom: 12, fontWeight: 700, fontFamily: 'monospace' }}>
      {eyebrow}
    </div>
    <h2 className="anton-text" style={{
      fontFamily: "'Anton', sans-serif",
      fontSize: "clamp(28px, 6vw, 82px)",
      letterSpacing: "0.02em",
      textTransform: "uppercase",
      lineHeight: 0.95,
      whiteSpace: "pre-line"
    }}>
      {title}
    </h2>
  </div>
);

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function VanshPortfolio() {
  const [cursorMode, setCursorMode] = useState("normal"); // "normal", "hovering", "view"
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const isTablet = bp === 'tablet';

  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const heroRef = useRef(null);
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);

  // Inject CSS
  useEffect(() => {
    const s = document.createElement("style");
    s.textContent = GLOBAL_CSS;
    document.head.appendChild(s);
    return () => document.head.removeChild(s);
  }, []);

  // Custom cursor logic
  useEffect(() => {
    const onMove = (e) => {
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top = e.clientY + "px";
      }
      ringPos.current = { x: e.clientX, y: e.clientY };
    };
    const lerp = () => {
      if (ringRef.current) {
        const cur = { x: parseFloat(ringRef.current.style.left) || 0, y: parseFloat(ringRef.current.style.top) || 0 };
        const nx = cur.x + (ringPos.current.x - cur.x) * 0.12;
        const ny = cur.y + (ringPos.current.y - cur.y) * 0.12;
        ringRef.current.style.left = nx + "px";
        ringRef.current.style.top = ny + "px";
      }
      rafRef.current = requestAnimationFrame(lerp);
    };
    window.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(lerp);

    // Auto attach hovers to links
    const onEnter = () => { if (cursorMode === "normal") setCursorMode("hovering") };
    const onLeave = () => { if (cursorMode === "hovering") setCursorMode("normal") };
    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [cursorMode]);

  // Scroll & Parallax logic
  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
      setScrolled(window.scrollY > 50);

      const sections = ["home", "about", "skills", "projects", "journey", "contact"];
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.4) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useReveal();
  useSkillBars();

  // 3D Tilt Logic for Hero
  const handleHeroMove = useCallback((e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    // Adjust max degrees for intensity
    const maxTiltX = 15;
    const maxTiltY = 20;

    const tiltX = -((y - centerY) / centerY) * maxTiltX;
    const tiltY = ((x - centerX) / centerX) * maxTiltY;

    setTilt({ x: tiltX, y: tiltY });
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const NAV = ["home", "projects", "journey", "contact"];
  const NAV_LABELS = ["HOME", "WORK", "JOURNEY", "CONTACT"];

  // Determine theme based on active section
  let themeClass = "theme-orange";
  if (["projects", "journey"].includes(activeSection)) themeClass = "theme-white";
  else if (activeSection === "contact") themeClass = "theme-black";

  return (
    <div className={`app-container ${themeClass}`}>

      {/* Custom cursor elements */}
      <div ref={dotRef} className={`cursor-dot ${cursorMode}`} />
      <div ref={ringRef} className={`cursor-ring ${cursorMode}`}>
        {cursorMode === "view" ? "VIEW" : ""}
      </div>

      {/* ── NAVBAR ── */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 72, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 clamp(20px,5vw,60px)", background: scrolled || isMenuOpen ? (themeClass.includes("white") && !isMenuOpen ? "rgba(255,255,255,0.9)" : themeClass.includes("black") || isMenuOpen ? "rgba(10,10,10,0.9)" : "rgba(255,75,43,0.9)") : "transparent", backdropFilter: scrolled || isMenuOpen ? "blur(12px)" : "none", transition: "all 0.5s ease", color: isMenuOpen ? '#fff' : 'inherit' }}>
        {/* Logo */}
        <div onClick={() => scrollTo("home")} style={{ fontFamily: "'Anton',sans-serif", fontSize: isMobile ? 20 : 24, letterSpacing: "0.08em", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 22 }}>✱</span> VD
        </div>

        {/* Desktop nav */}
        <div className="desktop-only" style={{ display: "flex", gap: "clamp(24px,3vw,40px)", alignItems: "center" }}>
          {NAV.map((id, i) => (
            <button key={id} onClick={() => scrollTo(id)} style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", opacity: activeSection === id ? 1 : 0.5, transition: "opacity 0.2s" }}
              onMouseEnter={() => setCursorMode("hovering")} onMouseLeave={() => setCursorMode("normal")}>
              {NAV_LABELS[i]}
            </button>
          ))}
        </div>

        {/* Hire CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 16 : 24 }}>
          <a href="mailto:darjivansh1101@gmail.com" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "inherit", fontSize: 11, fontWeight: 700, letterSpacing: isMobile ? "0.12em" : "0.15em" }}
            onMouseEnter={() => setCursorMode("hovering")} onMouseLeave={() => setCursorMode("normal")}>
            <span className="desktop-only" style={{ opacity: 0.5 }}>//</span>
            <span className="desktop-only">LET'S TALK</span>
            <span style={{ width: isMobile ? 32 : 36, height: isMobile ? 32 : 36, borderRadius: "50%", border: "1.5px solid currentColor", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: isMobile ? 14 : 16, display: "block", transform: "rotate(-45deg)" }}>→</span>
            </span>
          </a>

          {(isMobile || isTablet) && (
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} style={{ background: 'none', border: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', gap: 5, width: 24, cursor: 'pointer', zIndex: 201 }} aria-label="Toggle Menu">
              <div style={{ width: '100%', height: 2, background: 'currentColor', transition: 'transform 0.3s, opacity 0.3s', transform: isMenuOpen ? 'translateY(7px) rotate(45deg)' : 'none' }} />
              <div style={{ width: '100%', height: 2, background: 'currentColor', transition: 'opacity 0.3s', opacity: isMenuOpen ? 0 : 1 }} />
              <div style={{ width: '100%', height: 2, background: 'currentColor', transition: 'transform 0.3s, opacity 0.3s', transform: isMenuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: '#0A0A0A', color: '#fff', zIndex: 199, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 32, opacity: isMenuOpen ? 1 : 0, pointerEvents: isMenuOpen ? 'auto' : 'none', transition: 'opacity 0.4s ease' }}>
        {NAV.map((id, i) => (
          <button key={id} onClick={() => { setIsMenuOpen(false); scrollTo(id); }} style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", fontSize: "clamp(32px, 8vw, 48px)", fontFamily: "'Anton', sans-serif", letterSpacing: "0.05em", opacity: activeSection === id ? 1 : 0.6, transition: "opacity 0.2s" }}>
            {NAV_LABELS[i]}
          </button>
        ))}
      </div>

      {/* ══════════════════════════════════════
          HERO SECTION (3D Parallax)
      ══════════════════════════════════════ */}
      <section
        id="home"
        className="hero-3d-wrapper"
        ref={heroRef}
        onMouseMove={handleHeroMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{ position: "relative", zIndex: 10, minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", paddingBottom: 0, overflow: "hidden" }}
      >
        {/* Parallax Background Text */}
        {!isMobile && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(-50%, calc(-50% + ${scrollY * 0.35}px))`,
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(120px, 30vw, 500px)",
              color: "rgba(255,255,255,0.08)",
              whiteSpace: "nowrap",
              pointerEvents: "none",
              zIndex: 1
            }}
          >
            VANSH
          </div>
        )}

        {/* 3D Inner Layer */}
        <div className="hero-3d-inner" style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 1200, display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "center", alignItems: "center", transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>

          {isMobile ? (
            <div style={{ zIndex: 30, display: 'flex', flexDirection: 'column', textAlign: 'left', width: '100%', padding: '0 24px', paddingTop: '80px', marginBottom: '24px' }}>
              <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "clamp(48px, 12vw, 120px)", lineHeight: 0.95, letterSpacing: "0.02em", textTransform: "uppercase" }}>
                THE FUTURE<br />RUNS ON<br />CODE.
              </div>
            </div>
          ) : (
            <div className="desktop-only hero-text-layer" style={{ position: "absolute", left: '5%', top: '40%', width: 220, textAlign: "left" }}>
              <div style={{ fontSize: 10, opacity: 0.6, letterSpacing: "0.2em", marginBottom: 16, fontWeight: 700, fontFamily: 'monospace' }}>// DEVELOPER BIO</div>
              <p style={{ fontSize: 13, lineHeight: 1.6, opacity: 0.9 }}>
                I craft digital experiences that live on the bleeding edge. Focused on rich web animations, solid backend architectures, and intelligent ML integrations.
              </p>
            </div>
          )}

          {/* Central Subject */}
          <div className={`hero-avatar-layer ${isMobile ? 'mobile-auto-tilt' : 'float-avatar'}`} style={{ position: "relative", width: isMobile ? "clamp(200px, 60vw, 300px)" : "clamp(240px,35vw,450px)", height: isMobile ? "clamp(250px, 75vw, 375px)" : "clamp(300px,45vw,550px)", pointerEvents: "none", zIndex: 20 }}>
            <div style={{
              width: "100%", height: "100%", overflow: "hidden",
              WebkitMaskImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 480'%3E%3Cellipse cx='180' cy='240' rx='170' ry='235'/%3E%3C/svg%3E\")",
              maskImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 480'%3E%3Cellipse cx='180' cy='240' rx='170' ry='235'/%3E%3C/svg%3E\")",
              WebkitMaskSize: "cover", maskSize: "cover",
              background: "rgba(255,255,255,0.04)",
            }}>
              <LazyImage src="/port-ima.png" alt="Vansh Portrait" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            {/* Foreground overlap text (Tagline) */}
            {!isMobile && (
              <div style={{ position: "absolute", bottom: '0%', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>
                <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "clamp(48px, 8vw, 100px)", textTransform: "uppercase", letterSpacing: "0.02em", textShadow: "0 10px 40px rgba(0,0,0,0.3)" }}>
                  The Future Runs on Code
                </div>
              </div>
            )}
          </div>

          {isMobile ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32, width: '100%', alignItems: 'center', textAlign: 'center', padding: '40px 24px', zIndex: 30 }}>
              <div style={{ textAlign: "center", maxWidth: 400 }}>
                <div style={{ fontSize: 10, opacity: 0.6, letterSpacing: "0.12em", marginBottom: 8, fontWeight: 700, fontFamily: 'monospace' }}>// DEVELOPER BIO</div>
                <p style={{ fontSize: "clamp(14px, 4vw, 16px)", lineHeight: 1.6, opacity: 0.9 }}>
                  I craft digital experiences that live on the bleeding edge. Focused on rich web animations, solid backend architectures, and intelligent ML integrations.
                </p>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 10, opacity: 0.6, letterSpacing: "0.12em", marginBottom: 8, fontWeight: 700, fontFamily: 'monospace' }}>// SPECIALTY</div>
                <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: "0.05em", lineHeight: 1.4 }}>
                  REACT × FLUTTER<br />
                  NODE.JS × MONGODB
                </div>
              </div>
            </div>
          ) : (
            <div className="desktop-only hero-text-layer" style={{ position: "absolute", right: '5%', top: '25%', textAlign: "right", transform: "translateZ(80px)" }}>
              <div style={{ fontSize: 10, opacity: 0.6, letterSpacing: "0.2em", marginBottom: 8, fontWeight: 700, fontFamily: 'monospace' }}>// SPECIALTY</div>
              <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: "0.05em", lineHeight: 1.4 }}>
                REACT × FLUTTER<br />
                NODE.JS × MONGODB
              </div>
            </div>
          )}

        </div>

        {/* Scroll hint marker */}
        {!isMobile && (
          <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.4 }}>
            <span style={{ fontSize: 8, letterSpacing: "0.25em", fontWeight: 700 }}>SCROLL DOWN</span>
            <div style={{ width: 1, height: 40, background: "currentColor", animation: "float 2.5s ease-in-out infinite" }} />
          </div>
        )}
      </section>

      {/* ── TECH STRIP (Marquee) ── */}
      <div style={{ position: "relative", zIndex: 20, borderTop: "1px solid rgba(255,255,255,0.2)", borderBottom: "1px solid rgba(255,255,255,0.2)", padding: isMobile ? "12px 0" : "20px 0", background: "#000", color: "#fff", overflow: "hidden" }}>
        <div className="scroll-track" style={{ display: "flex", gap: "clamp(24px,6vw,80px)", whiteSpace: "nowrap", width: "max-content" }}>
          {[...TECH_STRIP, ...TECH_STRIP, ...TECH_STRIP].map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: isMobile ? 8 : 14, opacity: 0.9, flexShrink: 0 }}>
              <span style={{ fontFamily: "monospace", fontSize: "clamp(12px, 3vw, 16px)", fontWeight: 700 }}>{t.icon}</span>
              <span style={{ fontFamily: "'Anton', sans-serif", fontSize: "clamp(18px, 4vw, 24px)", letterSpacing: "0.05em" }}>{t.name.toUpperCase()}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════
          ABOUT & SKILLS (Combined into Orange Theme)
      ══════════════════════════════════════ */}
      <section id="about" style={{ padding: "clamp(60px,10vw,140px) clamp(20px,5vw,80px)", position: "relative", zIndex: 10 }}>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit,minmax(min(100%,400px),1fr))", gap: "clamp(40px,8vw,100px)", alignItems: "start" }}>

          <div>
            <SectionHead eyebrow="// WHO AM I" title={"THE CORE\nENGINE"} isMobile={isMobile} />
            <div className="reveal reveal-delay-1" style={{ fontSize: "clamp(14px,1.5vw,18px)", lineHeight: 1.7, opacity: 0.9, marginBottom: 32, fontWeight: 500 }}>
              I'm Vansh Darji, a final-year BCA student building digital products that prioritize motion, aesthetics, and robust functionality.
            </div>

            <div className="reveal reveal-delay-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(12px, 3vw, 20px)", marginBottom: 40 }}>
              {STATS.map((s, i) => (
                <div key={i} style={{ padding: "clamp(16px, 3vw, 20px)", borderLeft: "2px solid currentColor" }}>
                  <div style={{ fontFamily: "'Anton',sans-serif", fontSize: "clamp(28px,4vw,48px)", letterSpacing: "0.02em" }}>{s.num}</div>
                  <div style={{ fontSize: 10, opacity: 0.6, letterSpacing: isMobile ? "0.12em" : "0.15em", marginTop: 4, fontWeight: 700 }}>{s.label.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </div>

          <div id="skills">
            <div style={{ fontSize: 11, letterSpacing: isMobile ? "0.12em" : "0.2em", opacity: 0.6, marginBottom: 32, fontWeight: 700, fontFamily: 'monospace' }}>
              // TECHNICAL ARSENAL
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : (isTablet ? "1fr 1fr" : "1fr"), gap: 32 }}>
              {SKILLS.map((group, gi) => (
                <div key={gi} className={`reveal reveal-delay-${gi + 1}`}>
                  <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.1em", marginBottom: 16 }}>{group.cat.toUpperCase()}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
                    {group.items.map((skill) => (
                      <div key={skill.name}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                          <span style={{ fontSize: 13, fontWeight: 600, opacity: 0.9 }}>{skill.name}</span>
                          <span style={{ fontSize: 11, opacity: 0.5, fontWeight: 700 }}>{skill.level}%</span>
                        </div>
                        <div style={{ height: 2, background: "rgba(255,255,255,0.2)", overflow: "hidden" }}>
                          <div className="skill-bar-fill" style={{ "--target": skill.level + "%" }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════
          PROJECTS SECTION (White Theme)
      ══════════════════════════════════════ */}
      <section id="projects" style={{ padding: "clamp(60px,10vw,140px) clamp(20px,5vw,80px)", position: "relative", zIndex: 10 }}>
        <SectionHead eyebrow="// SELECTED WORKS" title={"FEATURED\nPROJECTS"} isMobile={isMobile} />

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : (isTablet ? "repeat(2, 1fr)" : "repeat(auto-fit, minmax(min(100%, 400px), 1fr))"), gap: "clamp(20px,4vw,60px)" }}>
          {PROJECTS.map((p, i) => (
            <a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`reveal reveal-delay-${(i % 2) + 1} project-card`}
              onMouseEnter={() => setCursorMode("view")}
              onMouseLeave={() => setCursorMode("normal")}
            >
              <div className="project-img-wrapper">
                {/* Fallback pattern if no image */}
                {p.img ? (
                  <LazyImage src={p.img} alt={p.title} className="project-img" />
                ) : (
                  <div className="project-img" style={{ background: "linear-gradient(45deg, #111, #333)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ fontFamily: "'Anton', sans-serif", fontSize: 60, color: "rgba(255,255,255,0.1)" }}>{p.num}</div>
                  </div>
                )}
                {p.featured && (
                  <div style={{ position: "absolute", top: 20, right: 20, background: "#FF4B2B", color: "#fff", padding: "6px 14px", borderRadius: 999, fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", zIndex: 2 }}>
                    FEATURED
                  </div>
                )}
              </div>

              <div style={{ padding: "20px 24px 32px 24px" }}>
                <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center", marginBottom: 12, gap: isMobile ? 8 : 0 }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: "clamp(24px,2.5vw,32px)", letterSpacing: "0.02em", overflowWrap: "break-word", wordBreak: "break-word" }}>{p.title.toUpperCase()}</h3>
                    {p.featured && isMobile && (
                      <div style={{ marginTop: 4 }}>
                        <span style={{ padding: "6px 12px", background: "#111", color: "#fff", borderRadius: 4, fontSize: 10, fontWeight: 700, letterSpacing: "0.1em" }}>VISIT SITE ↗</span>
                      </div>
                    )}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    {p.featured && !isMobile && (
                      <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: "#111" }}>VISIT SITE ↗</span>
                    )}
                    <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.4 }}>{p.year}</span>
                  </div>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.6, opacity: 0.7, marginBottom: 24, fontWeight: 500 }}>{p.desc}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {p.tags.map(t => (
                    <span key={t} className="tag-pill" style={{ padding: "6px 14px", borderRadius: 999, border: "1px solid rgba(0,0,0,0.1)", fontSize: 10, fontWeight: 600, letterSpacing: "0.05em", background: "rgba(0,0,0,0.03)" }}>{t}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          JOURNEY SECTION (White Theme)
      ══════════════════════════════════════ */}
      <section id="journey" style={{ padding: "clamp(60px,10vw,140px) clamp(20px,5vw,80px)", position: "relative", zIndex: 10 }}>
        <SectionHead eyebrow="// MY PATH" title={"THE\nJOURNEY"} isMobile={isMobile} />

        <div style={{ position: "relative", maxWidth: 900, margin: "0 auto" }}>
          {/* Timeline Center/Left Line */}
          <div style={{ position: "absolute", left: isMobile || isTablet ? 0 : "50%", top: 0, bottom: 0, width: 2, background: "rgba(0,0,0,0.08)", transform: isMobile || isTablet ? "none" : "translateX(-50%)", display: "block" }} />

          {TIMELINE.map((item, i) => (
            <div key={i} className={`reveal reveal-delay-${(i % 3) + 1} `} style={{ display: "flex", justifyContent: isMobile || isTablet ? "flex-start" : (item.side === "left" ? "flex-start" : "flex-end"), marginBottom: 40, position: "relative", paddingLeft: isMobile || isTablet ? 24 : 0 }}>
              {/* Timeline dot */}
              <div className="timeline-dot-active theme-white" style={{ position: "absolute", left: isMobile || isTablet ? 0 : "50%", top: 24, transform: "translate(-50%,-50%)", width: 14, height: 14, borderRadius: "50%", zIndex: 2 }} />

              <div style={{ width: isMobile || isTablet ? "100%" : "calc(50% - 40px)", padding: isMobile ? "24px 20px" : "32px", background: "#f9f9f9", borderRadius: 24, border: "1px solid rgba(0,0,0,0.05)" }}>
                <div style={{ fontSize: 10, opacity: 0.5, letterSpacing: isMobile ? "0.12em" : "0.2em", marginBottom: 12, fontWeight: 700, fontFamily: 'monospace' }}>{item.year}</div>
                <div style={{ fontSize: "clamp(16px, 4vw, 20px)", fontWeight: 700, marginBottom: 10 }}>{item.label}</div>
                <div style={{ fontSize: "clamp(13px, 3.5vw, 15px)", opacity: 0.7, lineHeight: 1.6, fontWeight: 500 }}>{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          CONTACT / FOOTER (Black Theme)
      ══════════════════════════════════════ */}
      <section id="contact" style={{ padding: "clamp(60px,10vw,140px) clamp(20px,5vw,80px)", position: "relative", zIndex: 10, textAlign: "center" }}>

        <div className="reveal">
          <div style={{ fontSize: 12, letterSpacing: isMobile ? "0.12em" : "0.2em", opacity: 0.5, marginBottom: 24, fontWeight: 700, fontFamily: 'monospace' }}>// READY TO COLLABORATE?</div>
          <a
            href="mailto:darjivansh1101@gmail.com"
            style={{ display: "block", textDecoration: "none", color: "inherit", marginBottom: 80 }}
            onMouseEnter={() => setCursorMode("view")}
            onMouseLeave={() => setCursorMode("normal")}
          >
            <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: "clamp(32px, 8vw, 130px)", letterSpacing: "0.02em", lineHeight: 0.85, transition: "color 0.3s", overflowWrap: "break-word", wordBreak: "break-word" }}
              onMouseEnter={e => e.currentTarget.style.color = "#FF4B2B"}
              onMouseLeave={e => e.currentTarget.style.color = "#fff"}>
              LET'S
              <br />
              TALK.
            </h2>
          </a>
        </div>

        <div className="reveal reveal-delay-2" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : (isTablet ? "1fr 1fr" : "repeat(4, auto)"), justifyContent: "center", gap: 16, marginBottom: 80, width: "100%", maxWidth: 1000, margin: "0 auto 80px" }}>
          {[
            { label: "EMAIL", value: "darjivansh1101@gmail.com", href: "mailto:darjivansh1101@gmail.com" },
            { label: "GITHUB", value: "vansh-1101", href: "https://github.com/vansh-1101/" },
            { label: "LINKEDIN", value: "connect", href: "https://www.linkedin.com/in/vansh-darji-37343b2a4/" },
            { label: "LOCATION", value: "Ahmedabad, IN", href: "#" },
          ].map(c => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "inherit", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 100, padding: "16px 24px", minHeight: 44, display: "flex", gap: 8, alignItems: "center", justifyContent: "center", transition: "background 0.3s, border-color 0.3s", overflowWrap: "break-word" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#000"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#fff"; }}>
              <span style={{ fontSize: 10, opacity: 0.5, letterSpacing: "0.15em", fontWeight: 700 }}>{c.label}</span>
              <span style={{ fontSize: "clamp(11px, 3vw, 13px)", fontWeight: 600 }}>{c.value}</span>
            </a>
          ))}
        </div>

        {/* Footer Base */}
        <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: "center", gap: isMobile ? 12 : 20, borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 40, opacity: 0.4, textAlign: "center" }}>
          <div style={{ fontFamily: "'Anton', sans-serif", fontSize: 20, letterSpacing: "0.1em" }}>VANSH DARJI</div>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em" }}>© {new Date().getFullYear()} ALL RIGHTS RESERVED</div>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em" }}>ELEVATED DESIGN</div>
        </div>

      </section>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        style={{ position: "fixed", bottom: isMobile ? 16 : 32, right: isMobile ? 16 : 32, width: isMobile ? 38 : 50, height: isMobile ? 38 : 50, borderRadius: "50%", background: scrolled ? "#fff" : "transparent", color: scrolled ? "#000" : "transparent", border: "none", cursor: "pointer", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s ease", opacity: scrolled ? 1 : 0, pointerEvents: scrolled ? "all" : "none", boxShadow: scrolled ? "0 4px 12px rgba(0,0,0,0.1)" : "none" }}
        aria-label="Back to top"
        onMouseEnter={() => setCursorMode("hovering")} onMouseLeave={() => setCursorMode("normal")}
      >
        <span style={{ fontSize: 20 }}>↑</span>
      </button>

    </div>
  );
}
