import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar"; // replaces data-component="navbar"
import Footer from "../components/Footer"; // replaces data-component="footer"

/* ───────── fade-in on scroll (replaces .fade-in + main.js observer) ───────── */
function Reveal({ children, className = "" }) {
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
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ───────── shared small pieces ───────── */
const Container = ({ children }) => (
  <div className="mx-auto max-w-7xl px-6 md:px-10 min-[1201px]:px-15">
    {children}
  </div>
);

const Section = ({ children, className = "" }) => (
  <section className={`py-15 md:py-18 min-[1025px]:py-25 px-0 ${className}`}>
    {children}
  </section>
);

// .section-title-line + .tp-label
const SectionLabel = ({ children }) => (
  <div className="flex items-baseline gap-3.5 text-[12px] font-medium uppercase tracking-[4px] text-[#d4a017] before:block before:h-px before:w-8.75 before:bg-[#d4a017] before:content-['']">
    <span className="mb-4.5 inline-block text-[0.62rem] uppercase tracking-[0.3em] text-gold">
      {children}
    </span>
  </div>
);

const btnBase =
  "inline-block cursor-pointer border-none px-8 py-[14px] font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-all duration-300";
const BtnGold = ({ to, children }) => (
  <Link to={to} className={`${btnBase} bg-gold text-bg hover:bg-gold2`}>
    {children}
  </Link>
);
const BtnOutline = ({ to, children }) => (
  <Link
    to={to}
    className={`${btnBase} border border-line bg-transparent text-fg hover:border-gold hover:text-gold`}
  >
    {children}
  </Link>
);

/* ───────── icons ───────── */
const icon = "h-4 w-4 shrink-0";
const LinkedInIcon = () => (
  <svg
    className={icon}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
    />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const MailIcon = () => (
  <svg
    className={icon}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
    />
  </svg>
);
const PhoneIcon = () => (
  <svg
    className={icon}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
    />
  </svg>
);

/* ───────── data ───────── */
const contactLinks = [
  {
    label: "LinkedIn Profile",
    href: "https://www.linkedin.com/in/narendra-atkare-13a35a70",
    external: true,
    Icon: LinkedInIcon,
  },
  { label: "Send a Message", href: "/contact", Icon: MailIcon },
  { label: "Book a Meeting", href: "/contact", Icon: PhoneIcon },
];

const pillars = [
  {
    icon: "◈",
    title: "Lead by Example",
    text: "Narendra is known for being present on every major production — not micromanaging, but demonstrating the standard of attention and care he expects from his entire team.",
  },
  {
    icon: "◉",
    title: "Hire for Character",
    text: "Skills can be taught. Character cannot. He built Unicorn Events on a team of people who are as committed to the client's success as they are talented at their craft.",
  },
  {
    icon: "◎",
    title: "Challenge Every Brief",
    text: 'His first question to every client is never "how?" — it is always "why?" Understanding the purpose behind an event produces far superior outcomes than simply executing instructions.',
  },
  {
    icon: "◇",
    title: "Celebrate Honestly",
    text: "After every production, the team conducts a full debrief — not just to celebrate what went right, but to honestly examine every imperfection and turn it into a lesson.",
  },
];

const bioParagraph = "font-light text-[0.95rem] leading-[1.9] text-fg2";

/* ───────── page ───────── */
export default function DirectorPage() {
  return (
    <>
      <Navbar />

      {/* HERO */}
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
            <a
              href="#"
              className="text-gold transition-opacity duration-300 hover:opacity-60"
            >
              Team
            </a>
            &nbsp;/&nbsp;
            <span>Our Director</span>
          </div>
          <span className="mb-5 block text-[0.62rem] uppercase tracking-[0.3em] text-gold">
            Leadership
          </span>
          <h1 className="mb-6 font-serif text-[2.6rem] font-normal leading-[1.1] text-fg min-[481px]:text-[clamp(3rem,6vw,5rem)]">
            Our <em className="italic text-gold">Director</em>
          </h1>
          <p className="mx-auto max-w-130 text-base font-light leading-[1.8] text-fg2">
            The vision, passion, and drive behind everything Unicorn Events
            stands for.
          </p>
        </div>
      </section>

      {/* DIRECTOR PROFILE */}
      <Section className="bg-bg">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 md:gap-12 min-[1025px]:grid-cols-[280px_1fr] min-[1201px]:grid-cols-[320px_1fr] min-[1201px]:gap-18">
            {/* Portrait column */}
            <Reveal className="min-[1025px]:sticky min-[1025px]:top-24 md:max-lg:grid md:max-lg:grid-cols-[240px_1fr] md:max-lg:gap-6">
              <div className="overflow-hidden border border-line bg-bg2 `md:max-lg:row-span-3">
                <div className="relative flex aspect-3/4 w-full items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#111820_0%,#0d1420_100%)]">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(230,168,23,0.06)_0%,transparent_70%)]" />
                  <div className="relative z-2 flex h-full w-full flex-col items-center gap-3">
                    <img
                      src="/assets/team/Narendra%20Atkare.png"
                      alt="Narendra Atkare"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="border-t border-line px-6 py-5">
                  <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-fg">
                    Managing Director
                  </span>
                  <span className="mt-1 block text-[0.68rem] tracking-[0.08em] text-gold">
                    Unicorn Event Management &amp; Marketing
                  </span>
                </div>
              </div>

              <div className="border border-t-0 border-line bg-bg2 p-6">
                <h5 className="mb-4 text-[0.62rem] uppercase tracking-[0.2em] text-fg2">
                  Connect
                </h5>
                <div className="flex flex-col">
                  {contactLinks.map(({ label, href, external, Icon }) => {
                    const cls =
                      "flex items-center gap-[10px] border-b border-line py-[10px] text-[0.8rem] text-fg2 transition-colors duration-300 last:border-b-0 hover:text-gold";
                    return external ? (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className={cls}
                      >
                        <Icon /> {label}
                      </a>
                    ) : (
                      <Link key={label} to={href} className={cls}>
                        <Icon /> {label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Bio column */}
            <div className="pt-2">
              <Reveal>
                <SectionLabel>Managing Director &amp; Founder</SectionLabel>
                <h2 className="mt-2 font-serif text-[clamp(2.2rem,3.5vw,3.2rem)] font-normal leading-[1.1] text-fg">
                  Mr. Narendra Atkare
                </h2>
                <div className="mb-9 mt-5 h-0.5 w-20 bg-gold" />
              </Reveal>

              <Reveal>
                <p className={bioParagraph}>
                  Mr. Narendra Atkare is the visionary leader behind Unicorn
                  Events, known for his practical approach and creative mindset.
                  With a strong passion for planning and precision, he has built
                  Unicorn Event Management &amp; Marketing Pvt Ltd into a
                  trusted name for large scale events and branding solutions.
                  Under his guidance, the company has successfully delivered
                  government projects, corporate events, and public programs
                  across India. His focus on quality, teamwork, and meaningful
                  execution ensures every event creates a lasting impact.
                </p>
              </Reveal>

              <Reveal className="my-10 border-l-[3px] border-gold bg-[linear-gradient(135deg,rgba(230,168,23,0.05),transparent)] p-6 md:px-10 md:py-9">
                <div className="mb-4 font-serif text-[4rem] leading-[0.5] text-gold opacity-30">
                  "
                </div>
                <blockquote className="mb-4 font-serif text-[1.1rem] italic leading-[1.7] text-fg">
                  An event is not something that happens to people. It is
                  something that happens inside them. Our job is to engineer
                  that experience with the same rigour and intention that an
                  architect brings to a building — except our structure must
                  stand for only one night, and be remembered for a lifetime.
                </blockquote>
                <cite className="text-[0.7rem] uppercase not-italic tracking-[0.12em] text-gold">
                  — Narendra Atkare, Founder &amp; Managing Director
                </cite>
              </Reveal>

              <Reveal className="space-y-5">
                <p className={bioParagraph}>
                  A respected leader and creative force in the events and
                  entertainment industry, Narendra Atkare has built a strong
                  reputation for delivering impactful experiences across product
                  launches, corporate conferences, wedding branding, and brand
                  activation campaigns. Based in Nagpur, Narendra is known for
                  combining strategic thinking with innovative event execution,
                  helping brands and organizations create memorable audience
                  engagement.
                </p>
                <p className={bioParagraph}>
                  With extensive experience in managing large-scale events and
                  experiential marketing initiatives, Narendra has successfully
                  led numerous high-profile projects for corporate clients,
                  social celebrations, and promotional campaigns. His expertise
                  spans concept development, event production, branding
                  strategy, audience engagement, and on-ground activation
                  management.
                </p>
                <p className={bioParagraph}>
                  Beyond his professional accomplishments, Narendra is
                  passionate about elevating the standards of the live events
                  industry through creativity, professionalism, and meaningful
                  brand storytelling. His commitment to delivering seamless and
                  impactful experiences has made him a trusted name in the event
                  management and entertainment space.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* LEADERSHIP PILLARS */}
      <Section className="bg-bg">
        <Container>
          <Reveal className="mb-16 max-w-180">
            <SectionLabel>Leadership Philosophy</SectionLabel>
            <h2 className="mb-4 font-serif text-[clamp(2rem,3.5vw,3rem)] font-normal leading-[1.15] text-fg">
              How <em className="italic text-gold">He Leads</em>
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-px border border-line bg-line min-[481px]:grid-cols-2 min-[1201px]:grid-cols-4">
            {pillars.map((p) => (
              <Reveal key={p.title} className="h-auto!">
                <div className="group h-full bg-bg px-8 py-10 transition-colors duration-300 hover:bg-[rgba(230,168,23,0.04)]">
                  <span className="mb-5 block text-[1.4rem] text-[rgba(230,168,23,0.3)] transition-colors duration-300 group-hover:text-gold">
                    {p.icon}
                  </span>
                  <h4 className="mb-3 font-serif text-base font-semibold text-fg">
                    {p.title}
                  </h4>
                  <p className="text-[0.83rem] leading-[1.8] text-fg2">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d1117_0%,#1a2540_50%,#0d1117_100%)] px-6 py-20 md:px-15 md:py-30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(230,168,23,0.09)_0%,transparent_65%)]" />
        <div className="relative z-2 mx-auto max-w-160 text-center">
          <span className="mb-4.5 inline-block text-[0.62rem] uppercase tracking-[0.3em] text-[rgba(230,168,23,0.7)]">
            Start a Conversation
          </span>
          <h2 className="mb-6 mt-4.5 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.1] text-fg">
            Have a Vision?
            <br />
            <em className="italic text-gold">Let's Talk.</em>
          </h2>
          <p className="mb-10 text-[0.95rem] font-light leading-[1.85] text-fg2">
            Narendra and the Unicorn Events team are always open to new
            partnerships and extraordinary briefs. Reach out and let's explore
            what we can build together.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <BtnGold to="/#contact">Get in Touch</BtnGold>
            <BtnOutline to="/team">Meet the Team</BtnOutline>
          </div>
        </div>
      </section>
    </>
  );
}
