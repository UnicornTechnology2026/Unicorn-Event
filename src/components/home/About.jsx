import SectionHeading from "../SectionHeading";
import { useCountUp } from "../../hooks";
import { stats } from "../../data/home";

function Stat({ end, label }) {
  const [ref, value] = useCountUp(end);
  return (
    <div className="reveal">
      <div
        ref={ref}
        className="font-serif text-[2.8rem] font-semibold leading-none text-gold"
      >
        {value}+
      </div>
      <div className="mt-1.5 text-[0.7rem] uppercase tracking-[0.15em] text-fg2">
        {label}
      </div>
    </div>
  );
}

export default function About() {
  const p = "reveal max-w-[560px] text-[0.95rem] leading-[1.85] text-fg2";
  return (
    <section id="about" className="bg-bg px-6 pb-17.5 pt-7.5 md:px-10">
      <div className="mx-auto max-w-300">
        <div className="mt-15 grid items-center gap-12 md:grid-cols-2 lg:gap-20">
          <div className="reveal hidden md:block">
            <img
              src="/assets/homeimage.webp.png"
              alt="Unicorn Events team at work"
              className="w-full object-cover"
            />
          </div>

          <div>
            <SectionHeading eyebrow="Our Story">
              Bringing Dream <em>Events</em> to Reality
            </SectionHeading>
            <p className={p}>
              Unicorn Event Management &amp; Marketing Pvt Ltd provides complete
              event planning and marketing services designed to deliver
              successful and memorable experiences. From corporate events and
              branding to weddings and outdoor activations, we focus on creative
              ideas, smooth coordination, and reliable execution. Our goal is to
              build strong relationships with clients and deliver high quality
              services that meet their vision and business objectives.
            </p>
            <p className={`${p} mt-4`}>
              Our team of seasoned producers, creative directors, and event
              architects work seamlessly to deliver experiences that leave
              lasting impressions on every guest, and every brand we touch.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-8">
              {stats.map((s) => (
                <Stat key={s.label} {...s} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
