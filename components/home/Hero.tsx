"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    requestAnimationFrame(() => {
      el.style.transition = "opacity 0.9s ease, transform 0.9s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap');

        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background-color: #0a0a08;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background-image: url('/hero/hero-bg.png');
          background-size: cover;
          background-position: center 30%;
          opacity: 0.38;
          transform: scale(1.03);
          transition: transform 8s ease-out;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(10, 10, 8, 0.55) 0%,
            rgba(10, 10, 8, 0.25) 40%,
            rgba(10, 10, 8, 0.75) 100%
          );
        }

        .hero-grain {
          position: absolute;
          inset: 0;
          opacity: 0.035;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          pointer-events: none;
        }

        .hero-content {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 920px;
          margin: 0 auto;
          padding: 0 2rem;
          text-align: center;
        }

        .hero-eyebrow {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #C9A84C;
          margin-bottom: 2rem;
          opacity: 0;
          animation: fadeUp 0.7s ease 0.2s forwards;
        }

        .hero-divider-line {
          display: inline-block;
          width: 32px;
          height: 1px;
          background: #C9A84C;
          vertical-align: middle;
          margin: 0 12px;
          opacity: 0.7;
        }

        .hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3.2rem, 8vw, 6.5rem);
          font-weight: 700;
          line-height: 1.05;
          color: #f5f0e8;
          letter-spacing: -0.01em;
          margin-bottom: 1.6rem;
        }

        .hero-title em {
          font-style: italic;
          color: #C9A84C;
        }

        .hero-subtitle {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(0.95rem, 2vw, 1.05rem);
          font-weight: 300;
          color: rgba(240, 234, 220, 0.7);
          max-width: 520px;
          margin: 0 auto 2.8rem;
          line-height: 1.8;
          letter-spacing: 0.01em;
          opacity: 0;
          animation: fadeUp 0.7s ease 0.6s forwards;
        }

        .hero-badges {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
          opacity: 0;
          animation: fadeUp 0.7s ease 0.8s forwards;
        }

        .badge {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem;
          font-weight: 400;
          letter-spacing: 0.05em;
          color: rgba(240, 230, 200, 0.75);
          padding: 0.45rem 1.1rem;
          border: 0.5px solid rgba(201, 168, 76, 0.3);
          border-radius: 2px;
          background: rgba(201, 168, 76, 0.06);
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .badge-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #C9A84C;
          opacity: 0.8;
        }

        .hero-cta {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
          opacity: 0;
          animation: fadeUp 0.7s ease 1s forwards;
        }

        .btn-primary {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #0a0a08;
          background: #C9A84C;
          padding: 0.85rem 2.2rem;
          border-radius: 2px;
          text-decoration: none;
          transition: background 0.25s ease, transform 0.2s ease, box-shadow 0.25s ease;
        }

        .btn-primary:hover {
          background: #d9bc6e;
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(201, 168, 76, 0.22);
        }

        .btn-secondary {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem;
          font-weight: 400;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(240, 230, 200, 0.85);
          background: transparent;
          padding: 0.85rem 2.2rem;
          border-radius: 2px;
          border: 0.5px solid rgba(240, 230, 200, 0.3);
          text-decoration: none;
          transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease;
        }

        .btn-secondary:hover {
          background: rgba(240, 230, 200, 0.07);
          border-color: rgba(240, 230, 200, 0.55);
          color: #f5f0e8;
        }

        .hero-scroll-hint {
          position: absolute;
          bottom: 2.5rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          opacity: 0;
          animation: fadeUp 0.7s ease 1.4s forwards;
        }

        .scroll-line {
          width: 1px;
          height: 42px;
          background: linear-gradient(to bottom, rgba(201,168,76,0.6), transparent);
          animation: scrollPulse 2.2s ease-in-out infinite;
        }

        .scroll-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.6rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(201, 168, 76, 0.55);
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes scrollPulse {
          0%, 100% { opacity: 0.5; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.15); }
        }

        .waapi-title {
          opacity: 0;
          transform: translateY(28px);
        }
      `}</style>

      <section className="hero-section">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-grain" />

        <div className="hero-content">

          <p className="uppercase tracking-[2px] md:tracking-[6px] text-[#D4AF37] text-xs md:text-sm font-medium mb-8">
  Premium Decorations & DJ Services
</p>

          <h1 className="hero-title waapi-title" ref={headingRef}>
            Kalyan DJ Sounds<br />
            &amp; <em>Events</em>
          </h1>

          <p className="hero-subtitle">
            Premium Decorations, DJ Setups and Event Services for Weddings,
            Birthdays, Receptions and Celebrations across Warangal.
          </p>

          <div className="hero-badges">
            <div className="badge">
              <span className="badge-dot" />
              4.9 Star Rating
            </div>
            <div className="badge">
              <span className="badge-dot" />
              30+ Happy Customers
            </div>
            <div className="badge">
              <span className="badge-dot" />
              Serving Warangal
            </div>
          </div>

          <div className="hero-cta">
            <a href="/decorations" className="btn-primary">
              Browse Decorations
            </a>
            <a
              href="https://wa.me/918125113113"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              WhatsApp Us
            </a>
          </div>

        </div>

       
      </section>
    </>
  );
}