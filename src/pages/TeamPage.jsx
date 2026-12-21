import Navbar from "../components/Navbar";
import {
  Reveal,
  Container,
  Section,
  SectionLabel,
  SectionTitle,
  Em,
  PageHero,
  PageCta,
  BtnGold,
  BtnOutline,
} from "../components/TeamShared";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

/* ───────── data ─────────
   Replace with the entries that js/team.js was rendering.
   `image` is optional; initials are shown when it is missing. */
const defaultLeaders = [
  {
    name: "Tushar Yerpude",
    role: "Asst. Manager - Operations",
    image: "/assets/team/Mr.Tushar-Yerpude.png",
    bio: "He is a dedicated operations professional with a creative mindset. He is known for his innovative approach, attention to detail, and ability to ensure seamless and impactful experiences in every event he handles.",
  },
  {
    name: "Kirti Deshkar",
    role: "Business Development & Office Admin",
    image: "/assets/team/kirti-deshkar-img-1.jpg",
    bio: "She has strong experience in office administration and management, known for her professionalism. She manages daily office operations smoothly and ensures everything is well-organized and coordinated.",
  },
  {
    name: "Rashmi Kaware",
    role: "Business Development",
    image: "/assets/team/ms-rashmi-kaware.jpg",
    bio: "She is a creative professional with expertise in business development, production, and designing. She is known for her innovative mindset and smooth project coordination.",
  },
  {
    name: "Ritik Dhumal",
    role: "Executive Operations",
    image: "/assets/team/Mr.Ritik-Dhumal.png",
    bio: "He is a skilled operations professional known for efficiently managing and executing various events. He has strong experience in handling operational responsibilities and ensuring smooth on-ground execution.",
  },
  {
    name: "Parag Giradkar",
    role: "Software Developer & Business Development",
    image: "/assets/team/Mr.-Parag-Giradkar.png",
    bio: "He is a creative professional with strong expertise in business development and event execution. He is known for his innovative mindset and effective handling of project delivery.",
  },
  {
    name: "Tulsidas Kaurate",
    role: "Office Admin",
    image: "/assets/team/mr-tulsidas-kaurate-img-1.jpg",
    bio: "Tulsidas, our steadfast Office Admin, has been with Unicorn Events since day one, ensuring everything runs seamlessly. His loyalty and dedication make him the backbone of our journey.",
  },
  {
    name: "Salmon Thakur",
    role: "Office Admin",
    image: "/assets/team/mr-salmon-thakur-img-1.jpg",
    bio: "Salmon Thakur, our dedicated Office Admin, skillfully manages all office operations and ensures every event runs flawlessly. His efficiency and commitment keep Unicorn Events organized and thriving.",
  },
];

const joinValues = [
  {
    icon: "◈",
    title: "Creative Freedom",
    text: "We encourage every team member to bring their best ideas to the table — regardless of title or tenure.",
  },
  {
    icon: "◉",
    title: "Global Opportunity",
    text: "We offer genuine opportunities to work internationally throughout your career.",
  },
  {
    icon: "◎",
    title: "Meaningful Work",
    text: "Every production you work on will be remembered by thousands of people for years. The work here matters.",
  },
  {
    icon: "◇",
    title: "Real Development",
    text: "We invest in training, mentorship, and career development. Your growth is as important to us as your output.",
  },
];

const introText = "text-[0.95rem] font-light leading-[1.9] text-fg2";

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* ───────── page ───────── */
export default function TeamPage() {
  const [leaders, setLeaders] = useState(defaultLeaders);
  useEffect(() => {
    supabase
      .from("team_members")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => data?.length && setLeaders(data));
  }, []);
  return (
    <>
      <Navbar />

      <PageHero
        crumb="Our Team"
        label="The People Behind the Magic"
        title={
          <>
            Our <Em>Team</Em>
          </>
        }
        sub=" specialists across states — united by one standard: extraordinary."
      />

      {/* INTRO */}
      <Section className="bg-bg">
        <Container>
          <Reveal className="grid grid-cols-1 items-center gap-10 min-[1025px]:grid-cols-2 min-[1025px]:gap-18">
            <div>
              <SectionLabel>Who Builds the Magic</SectionLabel>
              <SectionTitle>
                World-Class Talent.
                <br />
                <Em>One Shared Standard.</Em>
              </SectionTitle>
            </div>
            <div>
              <p className={introText}>
                Every member of the Unicorn Events team was chosen for one
                reason: they are exceptional at what they do, and they care
                deeply about doing it well. From our lead producers and creative
                directors to our logistics coordinators and on-the-ground event
                managers, every person on our team shares the same commitment to
                excellence that has defined Unicorn Events since day one.
              </p>
              <p className={`${introText} mt-4`}>
                We are storytellers, builders, logisticians, creatives, and
                problem-solvers. We are a team that thrives under pressure,
                rises to every challenge, and always — always — delivers.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* LEADERSHIP TEAM */}
      <Section className="bg-bg2">
        <Container>
          <Reveal className="mb-16 max-w-180">
            <SectionLabel>The Leadership</SectionLabel>
            <SectionTitle>
              Senior <Em>Leadership Team</Em>
            </SectionTitle>
            <p className="mt-4 text-[0.95rem] leading-[1.85] text-fg2">
              The senior professionals who set the strategic direction and
              creative standard for Unicorn Events worldwide.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 min-[1025px]:grid-cols-2">
            {leaders.map((p) => (
              <Reveal key={p.name} className="h-full">
                <div className="h-full flex flex-col items-start gap-7 rounded-btn border border-line bg-bg p-6.25 transition-colors duration-300 hover:border-[rgba(230,168,23,0.3)] min-[481px]:flex-row">
                  <div className="flex h-56.25 w-56.25 shrink-0 items-center justify-center overflow-hidden border border-[rgba(230,168,23,0.25)] bg-[linear-gradient(135deg,rgba(230,168,23,0.15),rgba(230,168,23,0.05))]">
                    {p.image ? (
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-serif text-[1.2rem] font-bold tracking-wider text-gold">
                        {initials(p.name)}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="mb-1 font-serif text-[1.25rem] font-semibold text-fg">
                      {p.name}
                    </h3>
                    <span className="mb-3.5 block text-[0.65rem] uppercase tracking-[0.15em] text-gold">
                      {p.role}
                    </span>
                    <p className="mb-4 text-[0.875rem] leading-[1.8] text-fg2">
                      {p.bio}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* JOIN THE TEAM */}
      <Section className="bg-bg2">
        <Container>
          <Reveal className="grid grid-cols-1 items-start gap-12 min-[1025px]:grid-cols-2 min-[1025px]:gap-20">
            <div>
              <SectionLabel>Work With Us</SectionLabel>
              <SectionTitle>
                Join the <Em>Team</Em>
              </SectionTitle>
              <p className={introText}>
                We are always looking for exceptional talent — people who are
                passionate about events, committed to excellence, and ready to
                work at the highest level of the industry. If that sounds like
                you, we would love to hear from you.
              </p>
              <p className={`${introText} mt-4`}>
                We offer competitive packages, genuine career progression, and
                the opportunity to work on some of the most exciting and
                prestigious events in the world.
              </p>
              <div className="mt-9">
                <BtnGold to="/careers">View Open Roles</BtnGold>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {joinValues.map((v) => (
                <div
                  key={v.title}
                  className="flex gap-5 rounded-btn border border-line bg-bg p-6 transition-colors duration-300 hover:border-[rgba(230,168,23,0.25)]"
                >
                  <div className="mt-0.5 shrink-0 text-[1.1rem] text-[rgba(230,168,23,0.5)]">
                    {v.icon}
                  </div>
                  <div>
                    <h5 className="mb-1.5 font-serif text-base font-semibold text-fg">
                      {v.title}
                    </h5>
                    <p className="text-[0.83rem] leading-[1.75] text-fg2">
                      {v.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      <PageCta
        label="Ready to Begin"
        title={
          <>
            Let's Create
            <br />
            Something <Em>Extraordinary.</Em>
          </>
        }
        text="Whether you are a prospective client or a talented professional looking to join our team, we are ready to talk."
      >
        <BtnGold to="/contact">Start a Project</BtnGold>
        <BtnOutline to="/director">Meet Our Director</BtnOutline>
      </PageCta>
    </>
  );
}
