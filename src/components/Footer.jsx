import { Link } from "react-router-dom";
import ConsentEmbed from "./ConsentEmbed";
import { openCookieSettings } from "../lib/consent";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/unicorn.events_management?igsh=Y3NyMndzOWIwNzAy",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.75 w-3.75" {...stroke}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/unicorn-event-marketing",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.75 w-3.75" {...stroke}>
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/17SPPMV6B8/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.75 w-3.75" fill="currentColor">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 11.009 10.125 11.927v-8.437H7.078v-3.49h3.047V9.41c0-3.017 1.792-4.686 4.533-4.686 1.312 0 2.686.235 2.686.235v2.963h-1.514c-1.491 0-1.956.929-1.956 1.881v2.27h3.328l-.532 3.49h-2.796V24C19.612 23.082 24 18.092 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@unicornevents3370",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.75 w-3.75" {...stroke}>
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
      </svg>
    ),
  },
];

const navLinks = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Services", "/services"],
  ["Our Team", "/team"],
  ["Portfolio", "/portfolio"],
  ["Contact", "/contact"],
];

const serviceLinks = [
  ["Events", "/services#panel-events"],
  ["Activations", "/services#panel-activation"],
  ["Branding", "/services#panel-branding"],
  ["Wedding", "/services#panel-wedding"],
];

const MAP_SRC =
  "https://maps.google.com/maps?q=Unicorn%20Event%20Management%20and%20Marketing%20Pvt.%20Ltd.,%20382%20Trikoni%20Garden,%20Shankar%20Nagar,%20Nagpur%20440010&z=16&output=embed";
const MAP_LINK =
  "https://maps.google.com/?q=Unicorn+Event+Management+and+Marketing+Pvt.+Ltd.+382+Trikoni+Garden+Shankar+Nagar+Nagpur+440010";

const colTitle = "mb-5 font-serif text-[18px] font-semibold text-fg";
const colLink =
  "text-[0.8rem] uppercase tracking-[0.1em] text-fg2 transition-colors hover:text-gold";
const bottomLink =
  "text-[0.7rem] uppercase tracking-[0.1em] text-white/30 transition-colors hover:text-gold";

// onPrivacyOpen / onCookieSettings: connect these to your privacy modal and cookie banner.
export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg px-6 pb-6 pt-14 md:px-10 md:pb-8 md:pt-18">
      <div className="mx-auto mb-15 grid max-w-275 gap-8 md:grid-cols-2 md:gap-7.5 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        {/* Brand */}
        <div>
          <div className="font-serif text-[1.4rem] font-bold tracking-[0.15em] text-gold">
            UNICORN
          </div>
          <div className="mb-5 text-[0.55rem] uppercase tracking-[0.35em] text-fg">
            Event Management &amp; Marketing
          </div>
          <p className="mb-6 text-[0.85rem] leading-[1.8] text-fg2">
            The premier agency for luxury corporate events, immersive brand
            activations, and unforgettable entertainment experiences globally.
          </p>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-btn border border-line text-fg2 transition-colors hover:border-gold hover:text-gold"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className={colTitle}>Navigation</h4>
          <ul>
            {navLinks.map(([label, to]) => (
              <li key={to} className="mb-2.5">
                <Link to={to} className={colLink}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className={colTitle}>Services</h4>
          <ul>
            {serviceLinks.map(([label, to]) => (
              <li key={to} className="mb-2.5">
                <Link to={to} className={colLink}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Direction */}
        <div>
          <h4 className={colTitle}>Get Direction</h4>
          <p className="mb-3.5 text-[0.82rem] leading-[1.75] text-fg2">
            Address: 382, Trikoni Garden, Shankar Nagar,
            <br />
            Nagpur, Maharashtra – 440010
          </p>
          <div className="overflow-hidden rounded-sm border border-line">
            <ConsentEmbed label="map" className="h-40">
              <iframe
                title="Unicorn Events office on Google Maps"
                src={MAP_SRC}
                className="block h-40 w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </ConsentEmbed>
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 border-t border-line px-3.5 py-2.25 text-xs uppercase tracking-widest text-gold transition-colors hover:bg-gold/10"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" {...stroke}>
                <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              Open in Maps
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
        <p className="text-[0.7rem] uppercase tracking-widest text-white/30">
          &copy; {new Date().getFullYear()} Unicorn Event Marketing &amp;
          Management Pvt Ltd. All rights reserved.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/privacy-policy" className={bottomLink}>
            Privacy Policy
          </Link>
          <Link to="/terms" className={bottomLink}>
            Terms &amp; Conditions
          </Link>
          <button
            type="button"
            onClick={openCookieSettings}
            className={bottomLink}
          >
            Cookie settings
          </button>
          <Link to="/grievance" className={bottomLink}>
            Grievance Officer &amp; Complaints
          </Link>
        </div>
      </div>
    </footer>
  );
}
