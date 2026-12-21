const icons = {
  monitor:
    "M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3",
  user: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z",
  brush:
    "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42",
  map: "M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z",
  pin: "M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z",
  stand:
    "M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6",
  team: "M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z",
  chart:
    "M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z",
  horn: "M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 010 3.46",
  screen:
    "M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z",
  photo:
    "M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z",
  heart:
    "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z",
  camera:
    "M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z",
  coin: "M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  gear: "M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
};

// turns [a, b] pairs into {title, text}, with an optional icon
const list = (rows) =>
  rows.map(([title, text, icon]) => ({ title, text, icon: icons[icon] }));

export const services = [
  {
    id: "events",
    tab: "Events",
    bg: "bg-[#0a0f18] bg-[radial-gradient(ellipse_70%_80%_at_80%_50%,#1a2540,transparent_60%)]",
    image: "/assets/event.png",
    title: ["Corporate &", "Live Events"],
    desc: "From intimate board dinners to stadium-scale concerts, we architect events that become the benchmark for your industry. Every logistics detail, every lighting cue, every guest touchpoint — obsessively considered.",
    cta: "Brief Us On Your Event",
    heading: ["Every Detail", "Precisely Orchestrated"],
    paras: [
      "Unicorn Events has spent nearly two decades building an unmatched reputation for producing corporate events that go beyond agendas — they become stories. Our team handles every layer from concept and creative direction to technical production and post-event reporting.",
      "Whether it's a leadership summit for 50 or a product launch for 5,000, we bring the same level of craft: meticulous planning, seasoned crew, and a relentless pursuit of the extraordinary.",
    ],
    offerings: list([
      [
        "Corporate Conferences & Summits",
        "Large-format productions with multi-stage coordination, live streaming, and full AV/technical direction.",
      ],
      [
        "Product Launches & Galas",
        "High-impact reveals with immersive environments, curated entertainment, and press-ready aesthetics.",
      ],
      [
        "Live Shows & Concerts",
        "End-to-end artist management, stage design, ticketing, crowd management, and venue transformation.",
      ],
      [
        "Award Ceremonies & Dinners",
        "Elegant productions with bespoke decor, keynote direction, and seamless entertainment transitions.",
      ],
    ]),
    pillars: list([
      [
        "Technical Production",
        "State-of-the-art AV, LED walls, lighting rigs, and live broadcast infrastructure.",
        "monitor",
      ],
      [
        "Artist & Guest Management",
        "End-to-end talent coordination, hospitality, and on-ground concierge services.",
        "user",
      ],
      [
        "Creative Direction",
        "Concept development, theming, decor design, and immersive environment crafting.",
        "brush",
      ],
      [
        "Logistics & Permits",
        "Venue scouting, licensing, transport, security briefings, and contingency planning.",
        "map",
      ],
    ]),
    processLabel: "Our Process",
    steps: list([
      ["Discovery", "Deep dive into your objectives, audience, and vision."],
      ["Concept", "Creative brief, moodboards, and event architecture."],
      ["Production", "Vendor coordination, tech setup, and rehearsals."],
      ["Execution", "On-ground management and real-time problem solving."],
      ["Debrief", "Post-event analytics, reporting, and learnings."],
    ]),
    quote: "Every event is a story. We make sure yours is unforgettable.",
    closing: ["Ready to Create", "Something", "Extraordinary?"],
    buttons: ["Start Planning", "See Our Brands"],
  },
  {
    id: "activation",
    tab: "Activation",
    bg: "bg-[#0a100a] bg-[radial-gradient(ellipse_70%_80%_at_80%_50%,#1a2e18,transparent_60%)]",
    image: "/assets/portfolio/activation/activation-port-12.webp",
    title: ["Brand", "Activations"],
    desc: "We turn brands into living experiences. Our activation campaigns are engineered to spark genuine consumer connections — on-ground, on-road, and on everyone's social feed.",
    cta: "Plan Your Activation",
    heading: ["Making Brands", "Unforgettable"],
    paras: [
      "In a world of shrinking attention spans, we create brand moments that stop people in their tracks. Our activation unit specialises in multi-city rollouts, pop-up experiences, and experiential marketing campaigns that drive measurable engagement.",
      "From petrol pumps to premium malls, from college campuses to industry expos — we find your audience and bring your brand directly into their world.",
    ],
    offerings: list([
      [
        "Outdoor & On-Ground Activations",
        "High-footfall locations, branded kiosks, sampling campaigns, and live demonstrations.",
      ],
      [
        "Experiential Pop-Ups",
        "Immersive brand spaces that invite participation, create social moments, and drive recall.",
      ],
      [
        "Mall & Retail Activations",
        "Curated in-store and atrium experiences with trained brand ambassadors and interactive setups.",
      ],
      [
        "Multi-City Roadshows",
        "Coordinated simultaneous activations across markets with centralised creative and local execution.",
      ],
    ]),
    pillars: list([
      [
        "Geo-Targeted Deployment",
        "Data-driven city selection, venue sourcing, and audience mapping for maximum impact.",
        "pin",
      ],
      [
        "Branded Infrastructure",
        "Custom fabrication of stands, kiosks, backdrops, and interactive installations.",
        "stand",
      ],
      [
        "Ambassador Management",
        "Recruiting, training, and managing on-ground brand representatives across all activations.",
        "team",
      ],
      [
        "Campaign Analytics",
        "Real-time reporting on footfall, engagement rates, and lead generation per location.",
        "chart",
      ],
    ]),
    processLabel: "Our Process",
    steps: list([
      ["Strategy", "Audience analysis, geography, and campaign objectives."],
      [
        "Creative",
        "Activation concept, visual identity, and experience design.",
      ],
      [
        "Fabrication",
        "Infrastructure build, branding production, and tech integration.",
      ],
      ["Activation", "Staffed rollout with daily performance monitoring."],
      ["Report", "Comprehensive ROI report with consumer insights."],
    ]),
    quote: "We turn your brand into an experience people live — not just see.",
    closing: ["Let's Activate", "Your", "Brand Story"],
    buttons: ["Get Started", "See Our Brands"],
  },
  {
    id: "branding",
    tab: "Branding",
    bg: "bg-[#090a14] bg-[radial-gradient(ellipse_70%_80%_at_80%_50%,#101828,transparent_60%)]",
    image: "/assets/portfolio/branding/branding-port-4.webp",
    title: ["Strategic", "Branding"],
    desc: "We build brands that command attention and earn loyalty. From identity design and campaign strategy to OOH and digital, we give your brand a voice worth listening to.",
    cta: "Build Your Brand",
    heading: ["Brands That", "Mean Something"],
    paras: [
      "Great brands are not designed — they're discovered. Our branding practice helps you uncover what makes your business genuinely distinctive, then we build every touchpoint around that truth.",
      "From visual identity and brand guidelines to multi-channel campaigns and outdoor advertising, Unicorn provides the full spectrum of branding services under one roof.",
    ],
    offerings: list([
      [
        "Brand Identity & Guidelines",
        "Logo design, typography, colour systems, and comprehensive brand standards documentation.",
      ],
      [
        "Campaign Strategy & Execution",
        "360° campaign planning across outdoor, digital, print, and experiential touchpoints.",
      ],
      [
        "Outdoor & OOH Advertising",
        "Hoarding, transit media, kiosk branding, and large-format print production.",
      ],
      [
        "Event Branding & Collateral",
        "Branded environments, stage graphics, merchandise, and all event communication design.",
      ],
    ]),
    pillars: list([
      [
        "Visual Identity",
        "Logo, colour, and typography systems that are ownable, distinctive, and built to last.",
        "brush",
      ],
      [
        "Brand Strategy",
        "Positioning, messaging frameworks, competitive analysis, and brand architecture.",
        "horn",
      ],
      [
        "Digital Presence",
        "Social media visual identity, digital ad creatives, and online campaign management.",
        "screen",
      ],
      [
        "Print & OOH Production",
        "End-to-end production for hoardings, banners, brochures, and all print collateral.",
        "photo",
      ],
    ]),
    processLabel: "Our Process",
    steps: list([
      [
        "Audit",
        "Review existing brand assets, market position, and competitor landscape.",
      ],
      ["Strategy", "Define positioning, personality, and brand architecture."],
      [
        "Design",
        "Visual identity development, guidelines, and asset creation.",
      ],
      ["Campaign", "Multi-channel campaign planning, production, and launch."],
      ["Measure", "Track brand awareness, recall, and campaign performance."],
    ]),
    quote: "Your brand has a voice. We make the world listen.",
    closing: ["Build a Brand", "the World", "Remembers"],
    buttons: ["Start a Project", "Our Clients"],
  },
  {
    id: "wedding",
    tab: "Wedding",
    bg: "bg-[#110a0f] bg-[radial-gradient(ellipse_70%_80%_at_80%_50%,#2a1520,transparent_60%)]",
    image: "/assets/portfolio/Wedding/wedding-port-9.webp",
    title: ["Luxury", "Weddings"],
    desc: "Your love story deserves an extraordinary stage. We design and produce bespoke weddings where every detail — from florals to fireworks — is a reflection of who you are.",
    cta: "Begin Your Journey",
    heading: ["Your Day,", "Perfectly Told"],
    paras: [
      "A Unicorn wedding is not just an event — it's a cinematic experience designed around your unique story. Our wedding specialists bring together the finest vendors, the most evocative venues, and the most thoughtful details to craft a celebration you and your guests will hold in memory forever.",
      "We handle everything from the first site visit to the final farewell — so you can be fully present on the most important day of your life.",
    ],
    offerings: list([
      [
        "Complete Wedding Planning",
        "End-to-end coordination across all functions — sangeet, mehendi, baraat, reception, and beyond.",
      ],
      [
        "Decor & Floral Design",
        "Bespoke floral installations, mandap design, table settings, and lighting atmospheres.",
      ],
      [
        "Entertainment Curation",
        "Choreographed performances, celebrity appearances, live bands, and curated DJ experiences.",
      ],
      [
        "Destination Weddings",
        "Complete destination management including travel, accommodation, and venue transformation.",
      ],
    ]),
    pillars: list([
      [
        "Personalised Design",
        "Every element is custom-crafted to reflect your personalities, culture, and love story.",
        "heart",
      ],
      [
        "Photography & Film",
        "Premium photography and cinematic videography coordination with top visual artists.",
        "camera",
      ],
      [
        "Budget Management",
        "Transparent, detailed budgeting with no hidden costs and vendor negotiation on your behalf.",
        "coin",
      ],
      [
        "Day-of Coordination",
        "Dedicated on-ground team ensuring every moment runs flawlessly, exactly as envisioned.",
        "gear",
      ],
    ]),
    processLabel: "Your Journey With Us",
    steps: list([
      ["Consultation", "We listen deeply to your vision and love story."],
      ["Vision Board", "Mood boards, themes, palette, and venue shortlist."],
      ["Design", "Full decor concept, vendor selections, timeline."],
      [
        "Coordination",
        "Managing all vendors and logistics leading up to the day.",
      ],
      ["Your Day", "We handle everything. You simply celebrate."],
    ]),
    quote: "Extraordinary weddings for extraordinary love stories.",
    closing: ["Your Dream Wedding", "Starts with a", "Conversation"],
    buttons: ["Enquire Now", "See Our Brand"],
  },
];
