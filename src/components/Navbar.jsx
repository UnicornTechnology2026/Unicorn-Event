import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  {
    label: "Team",
    children: [
      { label: "Our Director", to: "/director" },
      { label: "Our Team", to: "/team" },
    ],
  },
  { label: "Careers", to: "/careers" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Contact", to: "/contact" },
];

const linkClass = ({ isActive }) =>
  `text-base font-medium uppercase tracking-[0.18em] transition-colors hover:text-gold ${
    isActive ? "text-gold" : "text-fg2"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrolled = scrollY > 20;
  // logo fades out and collapses over the first 150px of scroll (your hide-logo animation)
  const p = Math.min(scrollY / 150, 1);
  const teamActive = pathname === "/director" || pathname === "/team";

  return (
    <>
      <nav
        id="navbar"
        className={`fixed inset-x-0 top-0 z-1000 flex h-22.5 items-center justify-between px-6 transition-all duration-500 md:px-10 ${
          scrolled || open
            ? "bg-bg/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md"
            : ""
        }`}
      >
        <Link
          to="/"
          className="flex overflow-hidden"
          style={{
            opacity: 1 - p,
            maxWidth: 200 * (1 - p),
            pointerEvents: p >= 1 ? "none" : "auto",
          }}
        >
          <img
            src="/assets/logo.png"
            alt="Unicorn Events Logo"
            className="h-18.75 w-auto object-contain drop-shadow-[0_0_6px_rgba(230,168,23,0.15)]"
          />
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) =>
            l.children ? (
              <li key={l.label} className="group relative">
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className={`flex items-center gap-1.25 text-base font-medium uppercase tracking-[0.18em] transition-colors group-hover:text-gold ${
                    teamActive ? "text-gold" : "text-fg2"
                  }`}
                >
                  {l.label}
                  <span className="inline-block h-1.25 w-1.25 -translate-y-0.5 rotate-45 border-b border-r border-current opacity-60 transition-transform group-hover:rotate-[-135deg]" />
                </a>

                {/* pt-[18px] bridges the gap so the menu stays open while moving the mouse down */}
                <div className="invisible absolute left-1/2 top-full z-2000 -translate-x-1/2 translate-y-2 pt-4.5 opacity-0 transition duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="min-w-200px border border-line border-t-2 border-t-gold bg-bg/98 py-2 shadow-[0_16px_48px_rgba(0,0,0,0.5)] backdrop-blur-xl">
                    {l.children.map((c) => (
                      <NavLink
                        key={c.to}
                        to={c.to}
                        className={({ isActive }) =>
                          `block border-b border-line px-6 py-2.75 text-[0.68rem] uppercase tracking-[0.16em] transition last:border-b-0 hover:bg-gold/5 hover:text-gold ${
                            isActive ? "text-gold" : "text-fg2"
                          }`
                        }
                      >
                        {c.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </li>
            ) : (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === "/"} className={linkClass}>
                  {l.label}
                </NavLink>
              </li>
            ),
          )}
        </ul>

        <button
          id="hamburger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex flex-col gap-1.25 p-1 md:hidden"
        >
          <span
            className={`block h-[1.5px] w-6 bg-fg transition-all ${open ? "translate-y-[6.5px] rotate-45" : ""}`}
          />
          <span
            className={`block h-[1.5px] w-6 bg-fg transition-all ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-[1.5px] w-6 bg-fg transition-all ${open ? "translate-y-[-6.5px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-22.5 z-999 border-b border-line bg-bg/98 px-6 pb-8 pt-6 backdrop-blur-xl md:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        {links.map((l) =>
          l.children ? (
            l.children.map((c) => (
              <NavLink
                key={c.to}
                to={c.to}
                className={({ isActive }) =>
                  `block border-b border-line py-3 pl-7 text-xs uppercase tracking-[0.2em] transition-colors hover:text-gold ${
                    isActive ? "text-gold" : "text-fg2"
                  }`
                }
              >
                — {c.label}
              </NavLink>
            ))
          ) : (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `block border-b border-line py-3 text-xs uppercase tracking-[0.2em] transition-colors hover:text-gold ${
                  isActive ? "text-gold" : "text-fg2"
                }`
              }
            >
              {l.label}
            </NavLink>
          ),
        )}
      </div>
    </>
  );
}
