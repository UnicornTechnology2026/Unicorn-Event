import SectionHeading from "../SectionHeading";
import { testimonials } from "../../data/home";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-bg px-6 py-17.5 md:px-10">
      <div className="mx-auto max-w-300">
        <SectionHeading
          eyebrow="Client Voices"
          desc="Every testimonial is a reflection of our commitment to excellence."
        >
          What Our Clients <em>Say</em>
        </SectionHeading>

        <div className="mt-15 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="reveal relative border border-line bg-bg2 px-9 py-10"
            >
              <span
                aria-hidden="true"
                className="absolute left-7 top-3 font-serif text-[5rem] leading-none text-gold/25"
              >
                {'"'}
              </span>
              <div
                className="mb-5 text-[0.85rem] tracking-[2px] text-gold"
                aria-label="5 out of 5 stars"
              >
                ★★★★★
              </div>
              <blockquote className="mb-8 text-justify text-[0.95rem] italic leading-[1.85] text-fg2">
                “{t.text}”
              </blockquote>
              <figcaption className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-gold to-gold2 font-serif text-[1.1rem] font-bold text-bg">
                  {t.initials}
                </span>
                <span className="text-[0.9rem] font-semibold">{t.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
