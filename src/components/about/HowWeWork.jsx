import { Fragment, useEffect, useState } from "react";
import { hwa } from "../../data/about";

const GAP = 18;
const wide = "mx-auto max-w-[1340px] px-6 md:px-10 lg:px-15";

// 3 cards on desktop, 2 on tablet, 1 on mobile
const getPerView = () =>
  window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;

function usePerView() {
  const [n, setN] = useState(getPerView);
  useEffect(() => {
    const onResize = () => setN(getPerView());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return n;
}

export default function HowWeWork() {
  const { eyebrow, intro, steps, stats } = hwa;
  const [active, setActive] = useState(0);
  const perView = usePerView();

  const last = steps.length - 1;
  const go = (i) => setActive(Math.max(0, Math.min(last, i)));
  // first visible card follows the active one, but never scrolls past the end
  const start = Math.min(active, steps.length - perView);
  const step = steps[active];

  return (
    <section id="how-we-work" className="bg-bg pb-17.75 pt-1.25">
      {/* HEADER */}
      <div className={wide}>
        <div className="grid items-end gap-10 border-b border-line pb-13 pt-15 md:grid-cols-[1fr_auto] md:pt-20">
          <div className="reveal">
            <span className="mb-4.5 flex items-center gap-3.5 text-[0.58rem] font-medium uppercase tracking-[0.32em] text-gold before:h-px before:w-8.5 before:bg-gold/55 before:content-['']">
              {eyebrow}
            </span>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3rem)] font-normal leading-[1.08] tracking-[-0.015em]">
              How We <em className="italic text-gold">Work</em>
            </h2>
            <p className="mt-5 max-w-140 text-[0.95rem] leading-[1.85] text-fg2">
              From concept to execution, we ensure every detail is flawlessly
              managed.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:items-end md:text-right">
            <p className="max-w-85 text-sm font-light leading-[1.8] text-fg2 max-md:max-w-full">
              {intro}
            </p>
            <div className="flex gap-1.5">
              {[
                {
                  label: "Previous step",
                  onClick: () => go(active - 1),
                  d: "M15 18l-6-6 6-6",
                },
                {
                  label: "Next step",
                  onClick: () => go(active + 1),
                  d: "M9 18l6-6-6-6",
                },
              ].map((b) => (
                <button
                  key={b.label}
                  type="button"
                  aria-label={b.label}
                  onClick={b.onClick}
                  className="flex h-9 w-9 items-center justify-center border border-line text-fg2 transition hover:border-gold/35 hover:bg-gold/6 hover:text-gold"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={b.d} />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RAIL */}
      <div className={`${wide} overflow-hidden`}>
        {/* dots + connectors */}
        <div className="flex items-start overflow-x-auto pt-7 scrollbar-none md:pt-10 [&::-webkit-scrollbar]:hidden">
          {steps.map((s, i) => (
            <Fragment key={s.label}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to ${s.label}`}
                className="group flex shrink-0 flex-col items-center gap-1.5 cursor-pointer"
              >
                <span
                  className={`h-3 w-3 rounded-full border-2 transition-all duration-300 md:h-4 md:w-4 ${
                    i === active
                      ? "scale-125 border-gold bg-gold shadow-[0_0_12px_rgba(230,168,23,0.4)]"
                      : "border-gold/25 bg-bg group-hover:scale-110 group-hover:border-gold/40"
                  }`}
                />
                <span
                  className={`whitespace-nowrap text-[0.55rem] uppercase tracking-[0.12em] transition-colors ${
                    i === active ? "font-semibold text-gold" : "text-fg2"
                  }`}
                >
                  {s.label}
                </span>
              </button>
              {i < last && (
                <div className="relative mt-1.25 h-px min-w-6 flex-1 overflow-hidden bg-line md:mt-1.75">
                  <span
                    className="absolute inset-y-0 left-0 bg-gold transition-[width] duration-500"
                    style={{ width: i < active ? "100%" : "0%" }}
                  />
                </div>
              )}
            </Fragment>
          ))}
        </div>

        {/* cards */}
        <div className="mt-7 overflow-hidden pb-2">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              gap: GAP,
              transform: `translateX(calc(-${start} * (100% + ${GAP}px) / ${perView}))`,
            }}
          >
            {steps.map((s, i) => {
              const on = i === active;
              return (
                <article
                  key={s.title}
                  role="button"
                  tabIndex={0}
                  onClick={() => go(i)}
                  onKeyDown={(e) =>
                    (e.key === "Enter" || e.key === " ") && go(i)
                  }
                  style={{
                    width: `calc((100% - ${(perView - 1) * GAP}px) / ${perView})`,
                  }}
                  className={`relative flex min-h-75 shrink-0 cursor-pointer flex-col overflow-hidden rounded-btn border px-6 pb-6 pt-7 transition-colors duration-300 md:min-h-72 ${
                    on
                      ? "border-gold/40 bg-[#13202f]"
                      : "border-line bg-bg2 hover:border-gold/15 hover:bg-[#111c27]"
                  }`}
                >
                  <span
                    className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gold transition-transform duration-500 ${
                      on ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                  <div
                    className={`mb-3 select-none font-serif text-[2.8rem] font-bold leading-none tracking-[-0.04em] transition-colors md:text-[3.8rem] ${on ? "text-gold/35" : "text-gold/15"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div
                    className={`mb-2.5 text-[0.54rem] font-semibold uppercase tracking-[0.24em] transition-colors ${on ? "text-gold" : "text-gold/50"}`}
                  >
                    {s.tag}
                  </div>
                  <h3
                    className={`mb-3.5 font-serif text-[1.1rem] font-semibold leading-[1.2] transition-colors md:text-[1.25rem] ${on ? "text-fg" : "text-fg2"}`}
                  >
                    {s.title}
                  </h3>
                  <div
                    className={`mb-3.5 h-px transition-all duration-500 ${on ? "w-10 bg-gold/35" : "w-6 bg-line"}`}
                  />
                  <p className="mb-4 flex-1 text-[0.78rem] font-light leading-[1.8] text-fg2">
                    {s.desc}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {s.pills.map((p) => (
                      <span
                        key={p}
                        className={`border px-2.25 py-0.75 text-[0.5rem] uppercase tracking-[0.15em] transition-colors ${
                          on
                            ? "border-gold/20 text-fg/50"
                            : "border-line text-fg2/60"
                        }`}
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* DETAIL PANEL */}
      <div className={wide}>
        <div className="mt-8 rounded-btn border border-line border-t-2 border-t-gold bg-bg3 px-4 py-6 md:px-10 md:py-8">
          <div key={active} className="grid gap-6 md:grid-cols-2 md:gap-10">
            <div>
              <div className="mb-3 text-[0.56rem] font-semibold uppercase tracking-[0.28em] text-gold">
                {String(active + 1).padStart(2, "0")} — {step.title}
              </div>
              <p className="text-sm font-light leading-[1.85] text-fg2">
                {step.detail}
              </p>
            </div>
            <div>
              <div className="mb-3 text-[0.56rem] font-semibold uppercase tracking-[0.28em] text-gold">
                Deliverables
              </div>
              <ul className="flex flex-wrap gap-2">
                {step.deliverables.map((d) => (
                  <li
                    key={d}
                    className="border border-gold/20 bg-gold/4 px-3.25 py-1.25 text-[0.58rem] uppercase tracking-[0.16em] text-gold/60"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
