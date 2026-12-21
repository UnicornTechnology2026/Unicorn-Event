import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import { getJobs } from "../lib/ContactApi";

const EMAIL = "narendra@unicornevent.com";

const typeMap = {
  "full-time": "Full-Time",
  "part-time": "Part-Time",
  freelance: "Freelance",
  internship: "Internship",
};
const filters = [["all", "All"], ...Object.entries(typeMap)];

const icons = {
  star: "M11.48 3.5a.562.562 0 011.04 0l2.125 5.11a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z",
  team: "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z",
  growth:
    "M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6",
  globe:
    "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253",
  location:
    "M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z",
  clock: "M12 6v6h4.5 M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  money: "M12 6v12 M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  mail: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75",
};

const perks = [
  [
    "star",
    "Premium Clientele",
    "Work alongside Fortune 500 brands, industry legends, and high-profile personalities on projects that truly matter.",
  ],
  [
    "team",
    "Collaborative Culture",
    "A tight-knit team that celebrates wins together and lifts each other up through challenges. No ego, just excellence.",
  ],
  [
    "growth",
    "Rapid Growth",
    "Every project is a new frontier. Fast-track your career through diverse challenges and real leadership opportunities.",
  ],
  [
    "globe",
    "Pan-India Exposure",
    "Execute events across 20+ cities. Travel, discover new markets, and build a network that spans the entire country.",
  ],
];

// adds the suffix only if it is not already there
const withSuffix = (value, test, suffix) => {
  const s = String(value).trim();
  return test.test(s) ? s : `${s} ${suffix}`;
};

const container = "mx-auto max-w-300 px-5 md:px-10";
const heading =
  "mb-3 font-serif text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.2] [&_em]:text-gold";

const Icon = ({ name, className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={icons[name]} />
  </svg>
);

const Label = ({ children }) => (
  <span className="reveal mb-3 flex items-baseline gap-3.5 text-xs font-medium uppercase tracking-[4px] text-[#d4a017] before:h-px before:w-9 before:bg-[#d4a017]">
    {children}
  </span>
);

function JobCard({ job }) {
  const type = typeMap[job.type] || job.type;
  const tags = [
    ["location", job.location],
    ["clock", type],
    [
      "clock",
      job.experience && withSuffix(job.experience, /years?$/i, "years"),
    ],
    ["money", job.salary && withSuffix(job.salary, /lpa$/i, "LPA")],
  ].filter(([, text]) => text);

  return (
    <article className="group relative h-full overflow-hidden rounded-btn border border-line bg-bg3 p-7.5 transition hover:-translate-y-0.75 hover:border-gold/30">
      <span className="absolute left-0 top-0 h-0.5 w-0 bg-gold transition-all duration-400 group-hover:w-full" />
      <div className="mb-3.5 flex items-start justify-between gap-2.5">
        <div>
          <h3 className="mb-1.5 font-serif text-[1.2rem] font-semibold leading-[1.3]">
            {job.title}
          </h3>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-gold">
            {job.dept}
          </p>
        </div>
        <span
          className={`whitespace-nowrap rounded-btn border px-2.75 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] ${
            job.urgent
              ? "border-red-500/30 bg-red-500/10 text-[#e07070]"
              : "border-gold/30 bg-gold/10 text-gold"
          }`}
        >
          {job.urgent ? "Urgent" : type}
        </span>
      </div>
      <p className="mb-4.5 text-[0.87rem] leading-[1.75] text-fg2">
        {job.desc}
      </p>
      {job.skills?.length > 0 && (
        <div className="mb-4.5 flex flex-wrap gap-2">
          {job.skills.map((s) => (
            <span
              key={s}
              className="whitespace-nowrap rounded-btn border border-line bg-white/4 px-2.75 py-1 text-[0.72rem] text-fg2"
            >
              {s}
            </span>
          ))}
        </div>
      )}
      <div className="mb-4.5 flex flex-wrap gap-3 border-t border-line pt-4">
        {tags.map(([name, text], i) => (
          <span
            key={i}
            className="flex items-center gap-1.5 text-[0.73rem] text-fg2"
          >
            <Icon name={name} className="size-3" />
            {text}
          </span>
        ))}
      </div>
      <p className="rounded-btn border border-gold/20 bg-gold/5 px-3.5 py-3 text-[0.78rem] text-fg2">
        Apply:{" "}
        <a
          href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
          className="font-medium text-gold hover:text-gold2 hover:underline"
        >
          {EMAIL}
        </a>
      </p>
    </article>
  );
}

export default function CareersPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState("all");

  useEffect(() => {
    getJobs()
      .then((data) => setJobs(Array.isArray(data) ? data : (data.jobs ?? [])))
      .catch((err) => console.warn("[Careers] Could not load jobs:", err))
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    active === "all" ? jobs : jobs.filter((j) => j.type === active);

  return (
    <>
      {/* HERO */}
      <section className="relative bg-[linear-gradient(160deg,#0d1117,#111820_55%,#0d1117)] px-5 pb-20 pt-32.5 md:px-25 md:pb-27.5 md:pt-45">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_75%_50%,rgba(230,168,23,0.08),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-gold/35 to-transparent" />
        <div className="relative max-w-215">
          <Label>Join Our World</Label>
          <h1 className="reveal mb-10 font-serif text-[clamp(2.8rem,5vw,4.4rem)] font-bold leading-[1.1]">
            Shape <em className="text-gold">Extraordinary</em>
            <br />
            Experiences With Us
          </h1>
          <p className="reveal max-w-140 text-[1.05rem] leading-[1.85] text-fg2">
            At Unicorn Events, we don't just plan events — we craft memories.
            We're always looking for bold, passionate individuals who thrive in
            high-energy environments and love making the impossible happen.
          </p>
        </div>
      </section>

      {/* WHY JOIN US */}
      <section className="py-17 md:py-24">
        <div className={container}>
          <Label>Why Unicorn</Label>
          <h2 className={`reveal ${heading}`}>
            A Stage <em>Worth</em> Standing On
          </h2>
          <p className="reveal max-w-155 text-[0.97rem] leading-[1.85] text-fg2">
            We believe great events start with great people. Our culture is
            built on passion, precision, and the shared thrill of bringing
            visions to life.
          </p>
          <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5.5">
            {perks.map(([icon, title, text]) => (
              <div key={title} className="reveal">
                <div className="h-full rounded-btn border border-line bg-bg2 px-7 py-8.5 transition hover:-translate-y-1 hover:border-gold/40">
                  <div className="mb-4.5 flex size-11.5 items-center justify-center border border-gold/20 bg-gold/10 text-gold">
                    <Icon name={icon} className="size-5" />
                  </div>
                  <h3 className="mb-2 font-serif text-[1.15rem]">{title}</h3>
                  <p className="text-[0.88rem] leading-[1.7] text-fg2">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN ROLES */}
      <section id="open-roles" className="bg-bg2 py-17 md:py-24">
        <div className={container}>
          <div className="mb-11 flex flex-wrap items-end justify-between gap-5">
            <div>
              <Label>Open Positions</Label>
              <h2 className={`reveal ${heading}`}>
                Current <em>Opportunities</em>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active === value}
                  onClick={() => setActive(value)}
                  className={`cursor-pointer rounded-btn border px-5 py-2 text-[0.7rem] font-medium uppercase tracking-[0.15em] transition hover:border-gold hover:text-gold ${
                    active === value
                      ? "border-gold text-gold"
                      : "border-line text-fg2"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {filtered.length ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-5.5">
              {filtered.map((job, i) => (
                <div key={job.id ?? `${job.title}-${i}`} className="reveal">
                  <JobCard job={job} />
                </div>
              ))}
            </div>
          ) : (
            <p className="py-15 text-center text-fg2">
              {loading
                ? "Loading openings…"
                : "No openings right now. Check back soon."}
            </p>
          )}
        </div>
      </section>

      {/* EMAIL BANNER */}
      <section className="border-y border-line bg-bg2 px-5 py-15 text-center md:px-10 md:py-20">
        <span className="reveal block text-xs uppercase tracking-[4px] text-[#d4a017]">
          Get In Touch
        </span>
        <h2 className="reveal mb-3.5 mt-4 font-serif text-[clamp(1.8rem,3vw,2.6rem)] font-semibold">
          Don't See the Right <em className="text-gold">Fit?</em>
        </h2>
        <p className="reveal mx-auto mb-8 max-w-125 text-[0.97rem] leading-[1.8] text-fg2">
          We're always open to hearing from talented people. Drop us your resume
          and tell us what you bring — we'd love to know you.
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="inline-flex max-w-full items-center gap-3 break-all rounded-btn border border-gold/35 bg-gold/10 px-5 py-4 text-[0.95rem] font-medium text-gold transition hover:bg-gold/20 md:px-8"
        >
          <Icon name="mail" className="size-4.5 shrink-0" />
          {EMAIL}
        </a>
      </section>
    </>
  );
}
