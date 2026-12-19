import { Fragment } from "react";
import SectionHeading from "../SectionHeading";
import { steps } from "../../data/home";

export default function Process() {
  return (
    <section id="process" className="px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Process"
          desc="From concept to celebration, here's how we make your event unforgettable."
        >
          Event Planning <em>Journey</em>
        </SectionHeading>

        <div className="mt-16 flex flex-col items-stretch gap-6 lg:flex-row lg:items-start lg:gap-0">
          {steps.map((s, i) => (
            <Fragment key={s.title}>
              <div className="reveal flex-1 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold/50 bg-night text-3xl">
                  {s.icon}
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm font-light text-white/60">
                  {s.text}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="mx-auto h-8 w-px bg-linear-to-b from-gold/60 to-transparent lg:mt-10 lg:h-px lg:w-16 lg:bg-linear-to-r" />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
