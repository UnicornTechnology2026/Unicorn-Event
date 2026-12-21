import SectionHeading from "../SectionHeading";
import { clients } from "../../data/home";

function LogoRow({ hidden }) {
  return (
    <ul
      aria-hidden={hidden}
      className="brand-row flex shrink-0 gap-4 pr-4 md:gap-8 md:pr-8"
    >
      {clients.map((c) => (
        <li
          key={c.name}
          className="flex h-37.5 w-57.5 shrink-0 flex-col items-center justify-center gap-4 rounded-3xl border border-white/20 bg-white/5 md:h-45 md:w-85"
        >
          <img
            src={c.logo}
            alt=""
            className={`h-17.5 max-w-42.5 object-contain md:h-23 md:max-w-60] ${
              c.white ? "brightness-0 invert" : ""
            }`}
          />
          <span className="text-base text-white">{c.name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ClientsMarquee() {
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

      <div className="brand-marquee mt-14 overflow-hidden mask-[linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="brand-track flex w-max">
          <LogoRow />
          <LogoRow hidden />
        </div>
      </div>
    </section>
  );
}
