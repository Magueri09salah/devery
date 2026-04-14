"use client";

import React, { useState, useEffect } from "react";

// ─────────────────────────────────────────────────────────────
//  DEVERY — FREELANCE STUDIO (responsive rework)
//  Receives projects as a prop from the server component.
// ─────────────────────────────────────────────────────────────

const BONE  = "#F3EFE6";
const INK   = "#0E0E10";
const CORAL = "#FF5A36";
const ELEC  = "#2945FF";
const DIM   = "#6E6A62";


export default function Devery({ projects = [] }) {
  const [clock, setClock] = useState("");
  const [dot, setDot] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const touch = window.matchMedia("(hover: none)").matches;
    setIsTouch(touch);
    if (touch) return;

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let rafId;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setDot({ x: mouseX, y: mouseY });
    };

    // Smoothly interpolate the ring toward the mouse for a lag effect
    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      setRing({ x: ringX, y: ringY });
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    animate();

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setClock(
        `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
      );
    };
    tick();
    const id = setInterval(tick, 1000 * 30);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`devery-root${isTouch ? " touch" : ""}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=Fraunces:ital,opsz,wght@1,9..144,700;1,9..144,900&family=JetBrains+Mono:wght@400;500;700&display=swap');

        .devery-root {
          background: ${BONE};
          color: ${INK};
          font-family: 'Bricolage Grotesque', sans-serif;
          font-variation-settings: "opsz" 24;
          min-height: 100vh;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }
        .devery-root * { box-sizing: border-box; }

        .grain::before {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          opacity: 0.06;
          mix-blend-mode: multiply;
          z-index: 100;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        .display {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-variation-settings: "opsz" 96, "wght" 800;
          letter-spacing: -0.035em;
          line-height: 0.86;
        }
        .italic-serif {
          font-family: 'Fraunces', serif;
          font-style: italic;
          font-variation-settings: "SOFT" 100, "WONK" 1;
          font-weight: 700;
        }
        .mono {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .coral { color: ${CORAL}; }
        .elec  { color: ${ELEC}; }
        .dim   { color: ${DIM}; }

        .mega { font-size: clamp(52px, 12vw, 210px); }
        .big  { font-size: clamp(40px, 8vw, 120px); }
        .mid  { font-size: clamp(28px, 4vw, 64px); }

        .rule-ink { border-top: 1.5px solid ${INK}; }
        .rule     { border-top: 1px solid rgba(14,14,16,0.18); }

        .pad-x { padding-left: 36px; padding-right: 36px; }
        .section { padding-top: 140px; padding-bottom: 140px; }
        .section-sm { padding-top: 80px; padding-bottom: 100px; }

        header.nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 26px 36px;
        }
        .nav-menu { display: flex; gap: 40px; }
        .nav-link {
          position: relative;
          padding: 4px 0;
          text-decoration: none;
          color: ${INK};
        }
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0; right: 100%;
          bottom: -2px;
          height: 1.5px;
          background: ${CORAL};
          transition: right 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .nav-link:hover::after { right: 0; }
        .nav-link:hover { color: ${CORAL}; }
        .nav-status { text-align: right; }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .wa-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border: 1.5px solid ${INK};
          background: ${INK};
          color: ${BONE};
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          border-radius: 999px;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .wa-btn svg {
          transition: transform 0.3s ease;
        }
        .wa-btn:hover {
          background: #25D366;
          border-color: #25D366;
          color: #FFF;
          transform: translate(-2px, -2px);
          box-shadow: 3px 3px 0 ${INK};
        }
        .wa-btn:hover svg {
          transform: rotate(-8deg) scale(1.1);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-variation-settings: "wght" 800, "opsz" 48;
          font-size: 24px;
          letter-spacing: -0.02em;
        }
        .logo-dot {
          width: 12px;
          height: 12px;
          background: ${CORAL};
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
          flex-shrink: 0;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.3); opacity: 0.7; }
        }

        .devery-root:not(.touch),
        .devery-root:not(.touch) a,
        .devery-root:not(.touch) button {
          cursor: none;
        }

        .cursor-dot,
        .cursor-ring {
          position: fixed;
          top: 0;
          left: 0;
          pointer-events: none;
          z-index: 9999;
          border-radius: 50%;
        }

        .cursor-dot {
          width: 8px;
          height: 8px;
          background: ${CORAL};
          transform: translate(-50%, -50%);
        }

        .cursor-ring {
          width: 36px;
          height: 36px;
          border: 1.5px solid ${CORAL};
          transform: translate(-50%, -50%);
          transition: width 0.25s ease, height 0.25s ease, background 0.25s ease;
        }

      /* Ring grows and fills slightly when hovering interactive elements */
        .hero {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 40px;
          align-items: start;
        }
        .hero-badge-wrap { display: flex; justify-content: flex-end; }
        .sticker {
          position: relative;
          width: 160px;
          height: 160px;
          flex-shrink: 0;
        }
        .sticker svg { animation: spin 20s linear infinite; width: 100%; height: 100%; }
        .sticker-core {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 42px;
          color: ${CORAL};
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .hero-sub {
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: flex-start;
          gap: 40px;
          margin-top: 80px;
        }
        .hero-desc {
          max-width: 440px;
          font-size: 17px;
          line-height: 1.7;
          color: ${DIM};
        }
        .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }

        .code-card {
          background: ${INK};
          color: ${BONE};
          border-radius: 14px;
          padding: 24px 26px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12.5px;
          line-height: 1.8;
          box-shadow: 8px 8px 0 ${CORAL};
          max-width: 440px;
          transform: rotate(-1.5deg);
          transition: transform 0.5s ease;
          margin-top: 80px;
        }
        .code-card:hover { transform: rotate(0deg) translateY(-4px); }
        .code-dot {
          display: inline-block;
          width: 11px;
          height: 11px;
          border-radius: 50%;
          margin-right: 6px;
        }
        .code-key { color: #FF9E80; }
        .code-str { color: #9AE6B4; }
        .code-fn  { color: #82B1FF; }

        .pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 16px 26px;
          border: 1.5px solid ${INK};
          background: ${INK};
          color: ${BONE};
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          border-radius: 999px;
          transition: all 0.35s ease;
        }
        .pill:hover {
          background: ${CORAL};
          border-color: ${CORAL};
          transform: translate(-2px, -2px);
          box-shadow: 4px 4px 0 ${INK};
        }
        .pill-outline { background: transparent; color: ${INK}; }
        .pill-outline:hover { background: ${INK}; color: ${BONE}; }

        .tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 14px;
          border: 1px solid ${INK};
          border-radius: 999px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .services-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .svc {
          position: relative;
          border: 1.5px solid ${INK};
          border-radius: 18px;
          padding: 32px;
          background: ${BONE};
          overflow: hidden;
          transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .svc::before {
          content: "";
          position: absolute;
          inset: 0;
          background: ${CORAL};
          transform: translateY(100%);
          transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
          z-index: 0;
        }
        .svc:hover::before { transform: translateY(0); }
        .svc:hover { transform: translateY(-6px); }
        .svc-inner { position: relative; z-index: 1; transition: color 0.3s; }
        .svc:hover .svc-inner { color: ${INK}; }
        .svc-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: ${CORAL};
          letter-spacing: 0.1em;
          transition: color 0.3s;
        }
        .svc:hover .svc-num { color: ${INK}; }
        .svc-title {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-variation-settings: "wght" 800, "opsz" 72;
          font-size: 38px;
          line-height: 0.95;
          letter-spacing: -0.02em;
          margin: 14px 0 16px;
        }
        .svc-body { line-height: 1.6; font-size: 15px; }
        .svc-tech { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 18px; }
        .chip {
          padding: 5px 12px;
          border: 1px solid ${INK};
          border-radius: 999px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .proj {
          display: grid;
          grid-template-columns: 60px 1.6fr 1fr 1fr 40px;
          gap: 24px;
          align-items: center;
          padding: 32px 0;
          border-top: 1px solid rgba(14,14,16,0.2);
          transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .proj:last-child { border-bottom: 1px solid rgba(14,14,16,0.2); }
        .proj:hover { padding-left: 20px; }
        .proj-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: ${CORAL};
          letter-spacing: 0.08em;
        }
        .proj-title {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-variation-settings: "wght" 800, "opsz" 72;
          font-size: clamp(28px, 4.5vw, 56px);
          line-height: 1;
          letter-spacing: -0.02em;
          transition: all 0.5s ease;
        }
        .proj:hover .proj-title {
          font-family: 'Fraunces', serif;
          font-style: italic;
          font-variation-settings: "SOFT" 100, "WONK" 1;
        }
        .proj-meta {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: ${DIM};
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .proj-stack {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .proj-swatch {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 1.5px solid ${INK};
          transition: transform 0.4s ease;
          flex-shrink: 0;
        }
        .proj:hover .proj-swatch { transform: scale(1.6); }
        .proj-arrow {
          font-size: 28px;
          display: inline-block;
          transition: transform 0.5s ease;
          text-align: right;
        }
        .proj:hover .proj-arrow {
          transform: translateX(8px) rotate(-10deg);
          color: ${CORAL};
        }

        .marquee {
          overflow: hidden;
          padding: 22px 0;
          border-top: 1.5px solid ${INK};
          border-bottom: 1.5px solid ${INK};
        }
        .marquee-dark { background: ${INK}; color: ${BONE}; }
        .marquee-track {
          display: inline-flex;
          white-space: nowrap;
          animation: slide 32s linear infinite;
        }
        .marquee-item {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-variation-settings: "wght" 800, "opsz" 96;
          font-size: clamp(36px, 6vw, 64px);
          padding: 0 22px;
          letter-spacing: -0.02em;
        }
        .marquee-star {
          display: inline-block;
          color: ${CORAL};
          padding: 0 18px;
          font-size: clamp(24px, 3vw, 40px);
          animation: spin 8s linear infinite;
        }
        @keyframes slide {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
        }
        .stat-v {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-variation-settings: "wght" 800, "opsz" 96;
          font-size: clamp(56px, 8vw, 128px);
          line-height: 0.9;
          letter-spacing: -0.04em;
        }
        .stat-l { color: #A8A49B; margin-top: 8px; }

        .process-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 64px;
        }
        .step {
          display: grid;
          grid-template-columns: 80px 1fr;
          gap: 24px;
          padding: 36px 0;
          border-top: 1px solid rgba(14,14,16,0.2);
        }
        .step-num {
          font-family: 'Fraunces', serif;
          font-style: italic;
          font-weight: 900;
          font-size: 52px;
          color: ${CORAL};
          line-height: 1;
        }
        .step-t {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-variation-settings: "wght" 800, "opsz" 48;
          font-size: 28px;
          margin-bottom: 8px;
          letter-spacing: -0.02em;
        }
        .step-b { color: ${DIM}; line-height: 1.6; max-width: 520px; font-size: 15px; }

        .manifesto-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 24px;
          margin-bottom: 60px;
        }

        .contact-grid {
          display: flex;
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
          gap: 48px;
          margin-top: 60px;
        }
        .contact-email {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-variation-settings: "wght" 800, "opsz" 72;
          font-size: clamp(28px, 4vw, 56px);
          line-height: 1;
          letter-spacing: -0.02em;
          text-decoration: none;
          color: ${INK};
          word-break: break-word;
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          animation: rev 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        @keyframes rev { to { opacity: 1; transform: translateY(0); } }
        .d1 { animation-delay: 0.08s; }
        .d2 { animation-delay: 0.2s; }
        .d3 { animation-delay: 0.32s; }
        .d4 { animation-delay: 0.44s; }
        .d5 { animation-delay: 0.56s; }

        /* ═══════════ TABLET (≤ 1024px) ═══════════ */
        @media (max-width: 1024px) {
          .pad-x { padding-left: 28px; padding-right: 28px; }
          header.nav { padding: 22px 28px; }
          .section { padding-top: 100px; padding-bottom: 100px; }
          .section-sm { padding-top: 60px; padding-bottom: 80px; }
          .sticker { width: 130px; height: 130px; }
          .code-card { max-width: 100%; }
          .services-grid { gap: 18px; }
          .svc { padding: 26px; }
          .svc-title { font-size: 32px; }
          .process-grid { gap: 0 40px; }
          .proj { grid-template-columns: 50px 1.4fr 1fr 0.9fr 36px; gap: 18px; }
        }

        /* ═══════════ MOBILE (≤ 760px) ═══════════ */
        @media (max-width: 760px) {
          .pad-x { padding-left: 20px; padding-right: 20px; }
          header.nav { padding: 18px 20px; gap: 12px; }
          .section { padding-top: 70px; padding-bottom: 70px; }
          .section-sm { padding-top: 40px; padding-bottom: 50px; }

          .nav-menu { display: none; }
          .logo { font-size: 20px; }
          .nav-status { display: none; }
          .nav-right { gap: 0; }
  
          .wa-btn {
            padding: 9px 14px;
            font-size: 9px;
          }
          .wa-btn span { display: none; } 
          .nav-status .mono { font-size: 9px; }

          .hero { grid-template-columns: 1fr; gap: 32px; }
          .hero-badge-wrap { justify-content: flex-start; }
          .sticker { width: 110px; height: 110px; }

          .hero-sub {
            flex-direction: column;
            align-items: flex-start;
            gap: 32px;
            margin-top: 48px;
          }
          .hero-desc { font-size: 15px; max-width: 100%; }
          .hero-actions { width: 100%; }
          .pill { padding: 14px 22px; font-size: 10px; flex: 1; }

          .code-card {
            transform: none;
            margin-top: 48px;
            font-size: 11.5px;
            padding: 20px 22px;
            box-shadow: 6px 6px 0 ${CORAL};
          }
          .code-card:hover { transform: translateY(-4px); }

          .services-grid { grid-template-columns: 1fr; gap: 16px; }
          .svc { padding: 24px; }
          .svc-title { font-size: 28px; }
          .svc-body { font-size: 14px; }

          .proj {
            grid-template-columns: 1fr auto;
            grid-template-areas:
              "num arrow"
              "title title"
              "meta swatch";
            gap: 10px 16px;
            padding: 24px 0;
          }
          .proj:hover { padding-left: 0; }
          .proj > :nth-child(1) { grid-area: num; }
          .proj > :nth-child(2) { grid-area: title; }
          .proj > :nth-child(3) { grid-area: meta; }
          .proj > :nth-child(4) { grid-area: swatch; justify-self: end; }
          .proj > :nth-child(5) { grid-area: arrow; justify-self: end; }
          .proj-title { font-size: 34px; }
          .proj-stack { font-size: 10px; }
          .proj-meta { font-size: 10px; }

          .stats-grid { grid-template-columns: 1fr 1fr; gap: 30px 24px; }
          .stat-v { font-size: clamp(48px, 14vw, 80px); }

          .process-grid { grid-template-columns: 1fr; gap: 0; }
          .step { grid-template-columns: 60px 1fr; gap: 18px; padding: 28px 0; }
          .step-num { font-size: 42px; }
          .step-t { font-size: 24px; }
          .step-b { font-size: 14px; }

          .manifesto-head { flex-direction: column; gap: 12px; }

          .contact-grid {
            flex-direction: column;
            align-items: flex-start;
            gap: 40px;
            margin-top: 48px;
          }

          .marquee-item { padding: 0 14px; }
          .marquee-star { padding: 0 10px; }

          .footer-row {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 16px !important;
          }
        }

        /* ═══════════ SMALL MOBILE (≤ 480px) ═══════════ */
        @media (max-width: 480px) {
          .pad-x { padding-left: 16px; padding-right: 16px; }
          header.nav { padding: 14px 16px; }
          .section { padding-top: 56px; padding-bottom: 56px; }
          .mega { font-size: clamp(42px, 13vw, 70px); }
          .big  { font-size: clamp(34px, 11vw, 64px); }
          .tag { font-size: 9px; padding: 6px 12px; }
          .hero-actions { flex-direction: column; }
          .pill { width: 100%; }
          .proj-title { font-size: 28px; }
          .svc-title { font-size: 26px; }
          .step-t { font-size: 22px; }
        }
      `}</style>

      <div className="grain" />
      {!isTouch && (
        <>
          <div className="cursor-ring" style={{ left: ring.x, top: ring.y }} />
          <div className="cursor-dot" style={{ left: dot.x, top: dot.y }} />
        </>
      )}

      {/* ─── NAV ─────────────────────────────────────────── */}
      <header className="nav">
        <div className="logo reveal d1">
          <span className="logo-dot" />
          <span>Dev<span className="coral">ery.</span></span>
        </div>
        <nav className="nav-menu mono reveal d2">
          <a href="#services" className="nav-link">Services</a>
          <a href="#work" className="nav-link">Work</a>
          <a href="#stack" className="nav-link">Stack</a>
          <a href="#process" className="nav-link">Process</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
        <div className="nav-status mono reveal d3">
          <div>MARRAKESH · {clock}</div>
          <div className="coral">● ACCEPTING</div>
        </div>
        <div>
          <a href="https://wa.me/212637828163?text=Hi%20Devery%2C%20I'd%20like%20to%20discuss%20a%20project"
            target="_blank"
            rel="noopener noreferrer"
            className="wa-btn"
            aria-label="Contact us on WhatsApp"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      <div className="rule-ink" />

      {/* ─── HERO ────────────────────────────────────────── */}
      <section className="pad-x section-sm">
        <div style={{ marginBottom: 40 }} className="reveal d1">
          <span className="tag">◆ FREELANCE COLLECTIVE · EST. 2022</span>
        </div>

        <div className="hero">
          <h1 className="display mega reveal d2">
            We build
            <br />
            web apps,
            <br />
            mobile apps
            <br />
            <span className="italic-serif coral">&</span> the story
            <br />
            that sells them<span className="coral">.</span>
          </h1>

          <div className="hero-badge-wrap reveal d4">
            <div className="sticker">
              <svg viewBox="0 0 200 200">
                <defs>
                  <path
                    id="cir"
                    d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
                  />
                </defs>
                <text fill={INK} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, letterSpacing: 3 }}>
                  <textPath href="#cir">
                    ◆ CODE · CRAFT · COMMUNICATION · DEVERY ·&nbsp;
                  </textPath>
                </text>
              </svg>
              <div className="sticker-core">◆</div>
            </div>
          </div>
        </div>

        <div className="hero-sub reveal d5">
          <p className="hero-desc">
            Devery is a small freelance collective shipping <span style={{ color: INK, fontWeight: 600 }}>web & mobile products</span> for
            founders and startups — and handling the <span className="italic-serif coral">brand</span>, <span className="italic-serif coral">website</span> and <span className="italic-serif coral">launch</span> that makes
            people actually care.
          </p>

          <div className="hero-actions">
            <button className="pill">
              START A PROJECT <span>→</span>
            </button>
            <button className="pill pill-outline">
              VIEW WORK
            </button>
          </div>
        </div>

        <div className="code-card reveal d5">
          <div style={{ marginBottom: 12 }}>
            <span className="code-dot" style={{ background: "#FF5A36" }} />
            <span className="code-dot" style={{ background: "#FFB84D" }} />
            <span className="code-dot" style={{ background: "#3DA35D" }} />
            <span style={{ marginLeft: 14, opacity: 0.5 }}>~ devery / hello.ts</span>
          </div>
          <div>
            <span className="code-key">const</span> <span className="code-fn">devery</span> = {"{"}
          </div>
          <div style={{ paddingLeft: 18 }}>
            <span className="code-key">team</span>: <span className="code-str">"small, sharp, remote"</span>,
          </div>
          <div style={{ paddingLeft: 18 }}>
            <span className="code-key">stack</span>: [<span className="code-str">"next"</span>, <span className="code-str">"react-native"</span>, <span className="code-str">"node"</span>],
          </div>
          <div style={{ paddingLeft: 18 }}>
            <span className="code-key">ships</span>: <span className="code-fn">everything</span>(),
          </div>
          <div>{"};"}</div>
        </div>
      </section>

      {/* ─── SERVICES ────────────────────────────────────── */}
      <section id="services" className="pad-x section">
        <div style={{ marginBottom: 32 }}>
          <span className="tag">◆ 01 / WHAT WE DO</span>
        </div>
        <h2 className="display big" style={{ marginBottom: 60 }}>
          Four things.
          <br />
          <span className="italic-serif coral">Done right.</span>
        </h2>

        <div className="services-grid">
          {[
            {
              n: "/ 001",
              t: "Web Applications",
              b: "Marketing sites, SaaS dashboards, e-commerce, internal tools. Production-grade code with performance and accessibility baked in from day one.",
              chips: ["Next.js", "React", "Node", "Postgres", "Stripe"],
            },
            {
              n: "/ 002",
              t: "Mobile Applications",
              b: "Cross-platform iOS + Android apps that feel native. From MVP to App Store, including CI/CD, analytics and ongoing maintenance.",
              chips: ["React Native", "Flutter", "Firebase", "Expo"],
            },
            {
              n: "/ 003",
              t: "Brand & Communication",
              b: "Naming, identity, art direction, launch campaigns. Because a great product with a forgettable brand is still forgettable.",
              chips: ["Identity", "Copy", "Art Direction", "Social"],
            },
            {
              n: "/ 004",
              t: "Design & Motion",
              b: "UI design, interaction systems, and the motion that turns a static screen into something worth sharing.",
              chips: ["Figma", "Framer", "Motion", "Prototyping"],
            },
          ].map((s) => (
            <div className="svc" key={s.n}>
              <div className="svc-inner">
                <div className="svc-num">{s.n}</div>
                <div className="svc-title">{s.t}</div>
                <div className="svc-body">{s.b}</div>
                <div className="svc-tech">
                  {s.chips.map((c) => (
                    <span className="chip" key={c}>{c}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── STACK MARQUEE ───────────────────────────────── */}
      <div id="stack" className="marquee marquee-dark">
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              {["React", "Next.js", "React Native", "Flutter", "Node", "TypeScript", "Postgres", "Figma", "Framer"].map((s) => (
                <React.Fragment key={s}>
                  <span className="marquee-item">{s}</span>
                  <span className="marquee-star">◆</span>
                </React.Fragment>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ─── WORK ────────────────────────────────────────── */}
      <section id="work" className="pad-x section">
        <div className="manifesto-head">
          <div>
            <span className="tag">◆ 02 / SELECTED WORK</span>
            <h2 className="display big" style={{ marginTop: 24 }}>
              Shipped.
              <br />
              <span className="italic-serif coral">Live in the wild.</span>
            </h2>
          </div>
          <div className="mono dim" style={{ maxWidth: 260, lineHeight: 1.6 }}>
            A cut of recent projects. Full archive available on request.
          </div>
        </div>

        {projects.map((p, i) => (
          <a href={p.link} target="_blank" rel="noopener noreferrer" style={{ cursor: "pointer" }}>
                <div className="proj" key={p.id}>
                  <span className="proj-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="proj-title">{p.title}</span>
                  <span className="proj-meta">{p.category}</span>
                <span className="proj-stack">
                  <span className="proj-swatch" style={{ background: p.hue }} />
                  {p.stack}
                </span>
                <span className="proj-arrow">↗</span>
              </div>
          </a>
      ))}
      </section>

      {/* ─── NUMERIC SLAB ────────────────────────────────── */}
      <section className="pad-x section-sm" style={{ background: INK, color: BONE }}>
        <div style={{ marginBottom: 32 }}>
          <span className="tag" style={{ borderColor: BONE, color: BONE }}>◆ 03 / IN NUMBERS</span>
        </div>
        <div className="stats-grid">
          {[
            { v: "40+", l: "Projects shipped" },
            { v: "12", l: "Countries served" },
            { v: "04", l: "Core team" },
            { v: "∞", l: "Late deploys" },
          ].map((s, i) => (
            <div key={i}>
              <div className="stat-v">
                {s.v}<span className="coral">.</span>
              </div>
              <div className="mono stat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── PROCESS ─────────────────────────────────────── */}
      <section id="process" className="pad-x section">
        <div style={{ marginBottom: 32 }}>
          <span className="tag">◆ 04 / HOW WE WORK</span>
        </div>
        <h2 className="display big" style={{ marginBottom: 60 }}>
          No agency fluff.
          <br />
          <span className="italic-serif coral">Just shipping.</span>
        </h2>

        <div className="process-grid">
          {[
            { n: "01", t: "Scope & sharpen", b: "One intro call, one shared doc. We cut the idea down to its essential shape and agree on a realistic timeline. No 40-page proposals." },
            { n: "02", t: "Design in the open", b: "Figma files you can watch in real-time. We share daily progress, not monthly reveals. Feedback happens fast, not all at once." },
            { n: "03", t: "Build & iterate", b: "Staging environment from day one. You see the product grow feature by feature, with weekly demos and a running changelog." },
            { n: "04", t: "Launch & tend", b: "We handle deployment, analytics and the launch communication — then stick around for whatever the product needs next." },
          ].map((s) => (
            <div className="step" key={s.n}>
              <div className="step-num">{s.n}</div>
              <div>
                <div className="step-t">{s.t}<span className="coral">.</span></div>
                <div className="step-b">{s.b}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CLIENTS MARQUEE ─────────────────────────────── */}
      <div className="marquee">
        <div className="marquee-track" style={{ animationDuration: "38s", animationDirection: "reverse" }}>
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              {["Nomad Bank", "Halo", "Solène", "Kite", "Atlas", "Forêt", "Mora", "Verre"].map((c) => (
                <React.Fragment key={c}>
                  <span className="marquee-item italic-serif">{c}</span>
                  <span className="marquee-star">◆</span>
                </React.Fragment>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ─── CONTACT ─────────────────────────────────────── */}
      <section id="contact" className="pad-x section">
        <div style={{ marginBottom: 32 }}>
          <span className="tag">◆ 05 / GET IN TOUCH</span>
        </div>

        <h2 className="display mega">
          Got a project
          <br />
          in mind<span className="coral">?</span>
          <br />
          <span className="italic-serif coral">Let's ship it.</span>
        </h2>

        <div className="contact-grid">
          <div style={{ maxWidth: 440 }}>
            <p style={{ fontSize: 16, lineHeight: 1.6, marginBottom: 20 }}>
              We take a handful of projects each quarter to make sure every one
              gets the attention it deserves. Tell us what you're building — we
              reply within 24 hours.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <span className="tag">WEB APPS</span>
              <span className="tag">MOBILE APPS</span>
              <span className="tag">BRANDING</span>
              <span className="tag">CAMPAIGNS</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
            <a href="mailto:hello@devery.studio" className="contact-email">
              hello@<span className="italic-serif coral">devery</span>.studio
            </a>
            <div className="mono dim">MON → FRI · REPLIES WITHIN 24H</div>
            <button className="pill" style={{ marginTop: 8 }}>
              BOOK AN INTRO CALL <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ──────────────────────────────────────── */}
      <footer className="pad-x" style={{ paddingTop: 36, paddingBottom: 36, borderTop: `1.5px solid ${INK}` }}>
        <div
          className="footer-row"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <div className="mono">© 2026 · DEVERY · ALL CODE HAND-WRITTEN</div>
          <div style={{ display: "flex", gap: 24 }} className="mono">
            {/* <a href="#" className="nav-link">GitHub</a>
            <a href="#" className="nav-link">Instagram</a>
            <a href="#" className="nav-link">LinkedIn</a>
            <a href="#" className="nav-link">Dribbble</a> */}
          </div>
          <div className="mono">
            <span style={{ display: "inline-block", color: CORAL, animation: "spin 10s linear infinite" }}>◆</span>
            &nbsp; MARRAKESH ↔ WORLDWIDE
          </div>
        </div>
      </footer>
    </div>
  );
}