import SectionHeading from "../SectionHeading";
import { services } from "../../data/home";

export default function Services() {
  return (
    <section id="services" className="bg-bg px-6 pb-17.5 pt-7.5 md:px-10">
      <div className="mx-auto max-w-300">
        <SectionHeading
          eyebrow="What We Do"
          desc="From conception to execution, we manage every facet of your event with precision, creativity, and an unwavering commitment to excellence."
        >
          Our <em>Expertise</em>
        </SectionHeading>

        {/* gap-px over a bordered background draws the 1px dividers */}
        <div className="mt-15 grid grid-cols-1 gap-px border border-line bg-line min-[481px]:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.title}
              className="reveal cursor-default bg-bg px-8 py-10 transition-colors hover:bg-bg2"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="mb-6 h-11 w-11 text-gold"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={s.d} />
              </svg>
              <h3 className="mb-3 font-serif text-[1.15rem] font-semibold">
                {s.title}
              </h3>
              <p className="text-[0.85rem] leading-[1.75] text-fg2">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
