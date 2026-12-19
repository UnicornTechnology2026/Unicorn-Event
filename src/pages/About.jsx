import { Fragment } from "react";
import { Link } from "react-router-dom";
import HowWeWork from "../components/about/HowWeWork";
import { ticker, values } from "../data/about";

const wide = "mx-auto max-w-[1340px] px-6 md:px-10 lg:px-[60px]";
const eyebrow =
  "mb-5 flex items-baseline gap-3.5 text-xs font-medium uppercase tracking-[4px] text-[#d4a017] before:block before:h-px before:w-[35px] before:bg-[#d4a017] before:content-['']";
const title =
  "font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-normal leading-[1.1] [&_em]:italic [&_em]:text-gold";
const btnGold =
  "inline-block rounded-[3px] bg-gold px-9 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-bg transition hover:bg-gold2";
const btnOutline =
  "inline-block rounded-[3px] border border-white/35 px-9 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-fg transition hover:border-gold hover:text-gold";

export default function About() {
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="grid pt-22.5 lg:min-h-screen lg:grid-cols-2">
        <div className="flex items-center border-b border-line bg-bg px-6 pb-12 pt-20 md:px-10 lg:border-b-0 lg:border-r lg:px-18 lg:py-20">
          <div className="max-w-130">
            <div className="mb-8 text-[0.65rem] uppercase tracking-[0.15em] text-fg2">
              <Link to="/" className="text-gold transition hover:opacity-60">
                Home
              </Link>
              &nbsp;/&nbsp;<span>About Us</span>
            </div>
            <div className="mb-6 flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-gold before:block before:h-px before:w-10 before:bg-gold before:content-['']">
              Est. 2005
            </div>
            <h1 className="mb-8 font-serif text-[clamp(3rem,5.5vw,5.2rem)] font-normal leading-[1.08]">
              More Than
              <br />
              an Agency.
              <br />
              <em className="italic text-gold">A Legacy.</em>
            </h1>
            <p className="mb-11 text-[0.95rem] font-light leading-[1.9] text-fg2">
              We are Unicorn Events — the event and entertainment management
              agency that produces experiences the world talks about. For over a
              decade, we have been setting the standard for what extraordinary
              looks like.
            </p>
            <Link to="/contact" className={btnGold}>
              Work With Us
            </Link>
          </div>
        </div>

        <div className="relative flex min-h-100 items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#0d1420_0%,#12203a_60%,#0d1117_100%)]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(230,168,23,0.07)_0%,transparent_65%)]" />
          <img
            src="/assets/aboutImage.png"
            alt="Unicorn Events"
            className="relative z-2 w-[85%] max-w-150 animate-float object-contain drop-shadow-[0_8px_40px_rgba(230,168,23,0.18)]"
          />
        </div>
      </section>

      {/* ───────── TICKER ───────── */}
      <div className="overflow-hidden whitespace-nowrap bg-gold py-3.5">
        <div className="inline-flex animate-ticker">
          {[...ticker, ...ticker].map((t, i) => (
            <Fragment key={i}>
              <span className="px-6 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-bg">
                {t}
              </span>
              <span
                aria-hidden="true"
                className="inline-flex items-center px-1 text-[0.5rem] text-bg/50"
              >
                ◆
              </span>
            </Fragment>
          ))}
        </div>
      </div>

      {/* ───────── IDENTITY ───────── */}
      <section className="relative overflow-hidden bg-bg2 py-23.75">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-serif text-[clamp(8rem,18vw,20rem)] font-bold tracking-wider text-transparent [-webkit-text-stroke:1px_rgba(230,168,23,0.05)]"
        >
          UNICORN
        </div>

        <div className={`${wide} relative z-1`}>
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-15 xl:gap-25">
            <div className="reveal lg:sticky lg:top-30">
              <span className={eyebrow}>Who We Are</span>
              <h2 className={title}>
                Singular.
                <br />
                <em>Unmatched.</em>
                <br />
                Unforgettable.
              </h2>
            </div>

            <div>
              <p className="reveal text-base font-light leading-[1.9] text-fg2">
                Unicorn Events is a full-service event and entertainment
                management agency with a global footprint spanning five
                continents. We produce high-impact corporate events, immersive
                brand activations, prestigious galas, live entertainment, and
                bespoke experiences for clients who refuse to accept ordinary.
              </p>
              <p className="reveal mt-6 text-base font-light leading-[1.9] text-fg2">
                Our name is not a metaphor — it is a standard. Like the mythical
                creature, we are rare, powerful, and singular. No two events we
                produce are alike. From the initial brief to the final curtain
                call, we are your creative and operational partners,
                laser-focused on making your vision a living, breathing reality.
              </p>
              <div className="reveal mt-10 border-l-[3px] border-gold bg-gold/4 px-9 py-7">
                <blockquote className="font-serif text-xl italic leading-normal text-fg">
                  “Where Creativity Meets Precision”
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── CORE VALUES ───────── */}
      <section className="bg-bg pb-18.75 pt-23.75">
        <div className={wide}>
          <div className="reveal mb-16">
            <span className={eyebrow}>What Drives Us</span>
            <h2 className={title}>
              Our Core <em>Values</em>
            </h2>
            <p className="mt-5 max-w-140 text-[0.95rem] leading-[1.85] text-fg2">
              Creating meaningful experiences through passion, precision, and
              purpose.
            </p>
          </div>

          <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <article
                key={v.n}
                className="reveal group relative overflow-hidden bg-bg px-9 py-11 transition-colors duration-300 hover:bg-bg2"
              >
                <span className="absolute right-7 top-7 font-serif text-[3.5rem] font-bold leading-none text-gold/8">
                  {v.n}
                </span>
                <span className="mb-5 block text-[1.4rem] text-gold/30 transition-colors group-hover:text-gold">
                  {v.icon}
                </span>
                <h4 className="mb-3.5 whitespace-pre-line font-serif text-[1.1rem] font-semibold leading-tight">
                  {v.title}
                </h4>
                <p className="text-[0.83rem] leading-[1.8] text-fg2">
                  {v.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── HOW WE WORK ───────── */}
      <HowWeWork />

      {/* ───────── CTA ───────── */}
      <section className="relative flex min-h-140 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#0d1117_0%,#1a2540_45%,#0d1117_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(230,168,23,0.1)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_79px,rgba(230,168,23,0.03)_79px,rgba(230,168,23,0.03)_80px)]" />

        <div className="reveal relative z-2 max-w-175 px-6 py-20 text-center md:px-10">
          <span className="text-[0.62rem] uppercase tracking-[0.3em] text-gold/70">
            Begin the Conversation
          </span>
          <h2 className="mb-7 mt-5 font-serif text-[clamp(2.4rem,5vw,4rem)] font-normal leading-[1.1]">
            Ready to Create
            <br />
            Something <em className="italic text-gold">Extraordinary?</em>
          </h2>
          <p className="mb-11 text-base font-light leading-[1.8] text-fg2">
            Tell us about your vision. Our team is ready to listen, collaborate,
            and produce the event that defines what is possible for your brand.
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            <Link to="/contact" className={btnGold}>
              Start Your Project
            </Link>
            <Link to="/portfolio" className={btnOutline}>
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
