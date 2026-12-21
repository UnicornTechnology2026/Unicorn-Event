import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import { services } from "../data/services";

const wrap = "mx-auto max-w-300";
const em = "italic text-gold";
const btn =
  "inline-block rounded-[3px] px-9 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] transition";

const fromHash = (hash) => {
  const id = hash.replace("#", "").replace(/^panel-/, "");
  return services.some((s) => s.id === id) ? id : "events";
};

const Label = ({ children }) => (
  <span className="flex items-center gap-3.5 text-xs font-medium uppercase tracking-[4px] text-gold before:h-px before:w-9 before:bg-gold">
    {children}
  </span>
);

export default function ServicesPage() {
  const { hash, key } = useLocation();
  const [active, setActive] = useState(() => fromHash(hash));
  const top = useRef(null);
  const s = services.find((x) => x.id === active);

  // footer and hero links such as /services#panel-wedding
  useEffect(() => setActive(fromHash(hash)), [hash, key]);

  const select = (id) => {
    setActive(id);
    // replaceState so ScrollToTop does not jump to the top of the page
    window.history.replaceState(window.history.state, "", `#${id}`);
    top.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* HERO */}
      <section className="relative flex h-120 items-end overflow-hidden bg-[linear-gradient(135deg,#0d1117,#111f30_60%,#0d1117)]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(230,168,23,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(230,168,23,0.04)_1px,transparent_1px)] bg-size-[80px_80px]" />
        <div className="absolute right-10 top-22.5 size-50 border border-gold/15" />
        <div className={`${wrap} relative w-full px-6 pb-15 md:px-10 md:pb-18`}>
          <Label>What We Do</Label>
          <h1 className="my-5 font-serif text-[clamp(2.8rem,6vw,5rem)] font-normal leading-[1.05]">
            Crafting <em className={em}>Experiences</em>
            <br />
            That Last Forever
          </h1>
          <p className="max-w-125 text-[0.95rem] leading-[1.8] text-fg2">
            Four distinct disciplines, one unified vision — to produce moments
            that move people, build brands, and leave lasting impressions.
          </p>
        </div>
      </section>

      {/* TABS */}
      <div ref={top} className="scroll-mt-22.5" />
      <div className="sticky top-22.5 z-100 border-b border-line bg-bg/97 backdrop-blur-lg">
        <div
          role="tablist"
          className={`${wrap} flex overflow-x-auto px-6 md:px-10`}
        >
          {services.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === active}
              onClick={() => select(x.id)}
              className={`cursor-pointer whitespace-nowrap border-b-2 px-5 py-4.5 text-[0.68rem] font-medium uppercase tracking-[0.22em] transition-colors md:px-9 md:py-5.5 ${
                x.id === active
                  ? "border-gold text-gold"
                  : "border-transparent text-fg2 hover:text-fg"
              }`}
            >
              <span className="mr-2 font-serif text-[0.6rem] text-gold">
                0{i + 1}
              </span>
              {x.tab}
            </button>
          ))}
        </div>
      </div>

      {/* PANEL: key remounts it so the animation replays */}
      <div
        key={s.id}
        id={`panel-${s.id}`}
        role="tabpanel"
        className="scroll-mt-40 animate-panel"
      >
        <div className={`relative overflow-hidden md:h-130 ${s.bg}`}>
          <div className="relative z-2 flex h-full max-w-170 flex-col justify-center px-6 py-12 md:px-20 md:py-0">
            <div className="mb-6 flex items-center gap-2.5 text-[0.62rem] uppercase tracking-[0.28em] text-gold before:size-1.25 before:rounded-full before:bg-gold">
              Service 0{services.indexOf(s) + 1}
            </div>
            <h2 className="mb-5 font-serif text-[clamp(2rem,4vw,3.6rem)] font-normal leading-[1.1]">
              {s.title[0]}
              <br />
              <em className={em}>{s.title[1]}</em>
            </h2>
            <p className="mb-9 max-w-110 text-[0.9rem] leading-[1.85] text-fg2">
              {s.desc}
            </p>
            <Link
              to={s.id === "wedding" ? "/wedding-form" : "/contact"}
              className="self-start border-b border-gold/30 pb-1.5 text-[0.68rem] uppercase tracking-[0.2em] text-gold transition hover:border-gold"
            >
              {s.cta} →
            </Link>
          </div>
          <img
            src={s.image}
            alt={`${s.tab} portfolio`}
            className="h-55 w-full object-cover md:absolute md:right-6 md:top-17.5 md:h-85 md:w-[40%] md:rounded-[14px] lg:right-17.5 lg:w-120"
          />
        </div>

        {/* What we offer */}
        <section className={`${wrap} reveal px-6 py-15 md:px-10 md:py-20`}>
          <Label>What We Offer</Label>
          <div className="mt-13 grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-20">
            <div>
              <h3 className="mb-6 font-serif text-[1.9rem] font-normal leading-[1.2]">
                {s.heading[0]}
                <br />
                <em className={em}>{s.heading[1]}</em>
              </h3>
              {s.paras.map((p) => (
                <p
                  key={p}
                  className="mb-4 text-[0.9rem] leading-[1.9] text-fg2"
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="divide-y divide-line">
              {s.offerings.map((o, i) => (
                <div key={o.title} className="flex gap-5 py-6 first:pt-2">
                  <div className="w-9 shrink-0 font-serif text-2xl font-semibold leading-none text-gold/25">
                    0{i + 1}
                  </div>
                  <div>
                    <h4 className="mb-1.5 text-[0.8rem] font-semibold uppercase tracking-widest">
                      {o.title}
                    </h4>
                    <p className="text-[0.82rem] leading-[1.75] text-fg2">
                      {o.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="bg-bg2 px-6 py-15 md:px-10 md:py-20">
          <div className={wrap}>
            <Label>Our Capabilities</Label>
            <div className="mt-13 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
              {s.pillars.map((p) => (
                <div
                  key={p.title}
                  className="bg-bg2 px-7 py-10 transition-colors hover:bg-bg3"
                >
                  <svg
                    className="mb-5 size-10 text-gold"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="1"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={p.icon}
                    />
                  </svg>
                  <h4 className="mb-2.5 font-serif text-base font-semibold">
                    {p.title}
                  </h4>
                  <p className="text-[0.8rem] leading-[1.75] text-fg2">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className={`${wrap} px-6 py-15 md:px-10 md:py-20`}>
          <Label>{s.processLabel}</Label>
          <div className="relative mt-13 grid gap-8 min-[481px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-0">
            <div className="absolute inset-x-[10%] top-7 hidden h-px bg-linear-to-r from-transparent via-gold/30 to-transparent lg:block" />
            {s.steps.map((step, i) => (
              <div
                key={step.title}
                className="reveal relative px-4 text-center"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full border border-gold/40 bg-bg2 font-serif text-gold">
                  0{i + 1}
                </div>
                <h4 className="mb-2 text-[0.72rem] font-semibold uppercase tracking-widest">
                  {step.title}
                </h4>
                <p className="text-[0.78rem] leading-[1.7] text-fg2">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quote */}
        <blockquote className="border-y border-line bg-bg2 px-6 py-15 text-center font-serif text-[clamp(1.3rem,2.5vw,1.9rem)] italic md:py-20">
          “{s.quote}”
        </blockquote>

        {/* CTA */}
        <section className="px-6 py-15 md:px-10 md:py-20">
          <div
            className={`${wrap} flex flex-wrap items-center justify-between gap-10`}
          >
            <h3 className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] font-normal leading-[1.2]">
              {s.closing[0]}
              <br />
              {s.closing[1]} <em className={em}>{s.closing[2]}</em>
            </h3>
            <div className="flex flex-wrap gap-3.5">
              <Link
                to="/contact"
                className={`${btn} bg-gold text-bg hover:bg-gold2`}
              >
                {s.buttons[0]}
              </Link>
              <Link
                to="/#clients"
                className={`${btn} border border-white/35 hover:border-gold hover:text-gold`}
              >
                {s.buttons[1]}
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
