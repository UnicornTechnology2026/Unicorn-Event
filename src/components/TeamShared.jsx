import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/* fade-in on scroll (replaces .fade-in + main.js observer) */
export function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* .tp-container */
export const Container = ({ children }) => (
  <div className="mx-auto max-w-7xl px-6 md:px-10 min-[1201px]:px-15">
    {children}
  </div>
);

/* .tp-section */
export const Section = ({ children, className = "" }) => (
  <section className={`px-0 py-15 md:py-18 min-[1025px]:py-25 ${className}`}>
    {children}
  </section>
);

/* .section-title-line + .tp-label */
export const SectionLabel = ({ children }) => (
  <div className="flex items-baseline gap-3.5 text-[12px] font-medium uppercase tracking-[4px] text-[#d4a017] before:block before:h-px before:w-8.75 before:bg-[#d4a017] before:content-['']">
    <span className="mb-4.5 inline-block text-[0.62rem] uppercase tracking-[0.3em] text-gold">
      {children}
    </span>
  </div>
);

/* .tp-section-title */
export const SectionTitle = ({ children }) => (
  <h2 className="mb-4 font-serif text-[clamp(2rem,3.5vw,3rem)] font-normal leading-[1.15] text-fg">
    {children}
  </h2>
);

export const Em = ({ children }) => (
  <em className="italic text-gold">{children}</em>
);

/* .tp-hero (shared by director + team pages) */
export function PageHero({ crumb, label, title, sub }) {
  return (
    <section className="relative flex min-h-120 items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#0d1117_0%,#121b2e_45%,#0d1117_100%)] px-6 pb-20 pt-35 text-center md:px-15 md:pb-25 md:pt-40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_top,rgba(230,168,23,0.07)_0%,transparent_65%)]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_79px,rgba(255,255,255,0.015)_79px,rgba(255,255,255,0.015)_80px)]" />
      <div className="relative z-2 max-w-175">
        <div className="mb-7 text-[0.62rem] uppercase tracking-[0.15em] text-fg2">
          <Link
            to="/"
            className="text-gold transition-opacity duration-300 hover:opacity-60"
          >
            Home
          </Link>
          &nbsp;/&nbsp;
          <Link
            to="/team"
            className="text-gold transition-opacity duration-300 hover:opacity-60"
          >
            Team
          </Link>
          &nbsp;/&nbsp;
          <span>{crumb}</span>
        </div>
        <span className="mb-5 block text-[0.62rem] uppercase tracking-[0.3em] text-gold">
          {label}
        </span>
        <h1 className="mb-6 font-serif text-[2.6rem] font-normal leading-[1.1] text-fg min-[481px]:text-[clamp(3rem,6vw,5rem)]">
          {title}
        </h1>
        <p className="mx-auto max-w-130 text-base font-light leading-[1.8] text-fg2">
          {sub}
        </p>
      </div>
    </section>
  );
}

/* .tp-cta (shared) */
export function PageCta({ label, title, text, children }) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d1117_0%,#1a2540_50%,#0d1117_100%)] px-6 py-20 md:px-15 md:py-30">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(230,168,23,0.09)_0%,transparent_65%)]" />
      <div className="relative z-2 mx-auto max-w-160 text-center">
        <span className="mb-4.5 inline-block text-[0.62rem] uppercase tracking-[0.3em] text-[rgba(230,168,23,0.7)]">
          {label}
        </span>
        <h2 className="mb-6 mt-4.5 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.1] text-fg">
          {title}
        </h2>
        <p className="mb-10 text-[0.95rem] font-light leading-[1.85] text-fg2">
          {text}
        </p>
        <div className="flex flex-wrap justify-center gap-4">{children}</div>
      </div>
    </section>
  );
}

/* .btn variants */
const btnBase =
  "inline-block cursor-pointer border-none px-8 py-3.5 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-all duration-300";

export const BtnGold = ({ to, children }) => (
  <Link to={to} className={`${btnBase} bg-gold text-bg hover:bg-gold2`}>
    {children}
  </Link>
);

export const BtnOutline = ({ to, children }) => (
  <Link
    to={to}
    className={`${btnBase} border border-line bg-transparent text-fg hover:border-gold hover:text-gold`}
  >
    {children}
  </Link>
);
