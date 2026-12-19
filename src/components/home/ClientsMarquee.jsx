import SectionHeading from "../SectionHeading";
import { clients } from "../../data/home";

export default function ClientsMarquee() {
  const loop = [...clients, ...clients]; // duplicated for a seamless -50% loop
  return (
    <section className="overflow-hidden bg-night px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Brand Showcase"
          desc="Delivering exceptional event experiences for India's most respected brands."
        >
          Trusted by <em>Leading Brands</em>
        </SectionHeading>
      </div>

      <div className="marquee-wrapper mt-14 mask-[linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="marquee-track flex w-max animate-marquee items-center gap-6">
          {loop.map((c, i) => (
            <div
              key={`${c.name}-${i}`}
              className="flex h-24 w-48 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4"
            >
              {c.logo ? (
                <img
                  src={c.logo}
                  alt={c.name}
                  loading="lazy"
                  className="max-h-14 max-w-full object-contain"
                />
              ) : (
                <span className="font-display text-lg text-white/70">
                  {c.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
