import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { heroMedia } from "../../data/home";
import ConsentEmbed from "../ConsentEmbed";

export default function Hero() {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, show: false });

  const onMove = (e) => {
    const r = sectionRef.current.getBoundingClientRect();
    setCursor({ x: e.clientX - r.left, y: e.clientY - r.top, show: true });
  };

  const fullscreen = () => {
    const el = mediaRef.current;
    if (el?.requestFullscreen) el.requestFullscreen();
    else if (el?.webkitEnterFullscreen) el.webkitEnterFullscreen();
  };

  const hasMedia = Boolean(heroMedia.src);
  const isYT = heroMedia.type === "youtube";

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={onMove}
      onMouseLeave={() => setCursor((c) => ({ ...c, show: false }))}
      className="relative flex h-screen min-h-150 cursor-none items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#0d1117_0%,#1a2540_50%,#0d1117_100%)] text-center"
    >
      {hasMedia && !isYT && (
        <video
          ref={mediaRef}
          className="absolute inset-0 z-0 h-full w-full object-cover"
          src={heroMedia.src}
          autoPlay
          muted
          loop
          playsInline
          onClick={fullscreen}
        />
      )}
      {hasMedia && isYT && (
        <div
          ref={mediaRef}
          className="absolute inset-0 z-0"
          onClick={fullscreen}
        >
          <ConsentEmbed label="video" className="h-full">
            <iframe
              title="Unicorn Events showreel"
              className="mt-20 h-[90%] w-full border-0"
              src={`https://www.youtube.com/embed/${heroMedia.src}?autoplay=1&mute=1&loop=1&playlist=${heroMedia.src}&controls=0&rel=0`}
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          </ConsentEmbed>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 z-1 bg-[linear-gradient(to_bottom,rgba(13,17,23,0.55)_0%,rgba(13,17,23,0.4)_50%,rgba(13,17,23,0.85)_100%)]" />

      <div className="pointer-events-none relative z-2 max-w-215 px-6">
        <h1 className="mb-7 font-serif text-[clamp(2.8rem,7vw,5.5rem)] font-normal leading-[1.1] max-md:mt-40">
          <span className="mb-2.5 block text-base font-medium uppercase tracking-[3px] opacity-90">
            Corporate &amp; Event Management
          </span>
          <span className="block">We create</span>
          <span className="block">
            <em className="italic text-gold">Extraordinary</em>
          </span>
          <span className="block">Experiences</span>
        </h1>

        <p className="mx-auto my-6.5 max-w-180 leading-[1.7]">
          Premium event management, brand activations, product launches,
          conferences, weddings, and unforgettable experience in India.
        </p>

        <div className="pointer-events-auto flex flex-wrap justify-center gap-4">
          <Link
            to="/services#panel-events"
            className="cursor-pointer rounded-btn bg-gold px-9 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-bg transition hover:bg-gold2"
          >
            Explore Our Work
          </Link>
          <Link
            to="/contact"
            className="cursor-pointer rounded-btn border border-white/35 px-9 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-fg transition hover:border-gold hover:text-gold"
          >
            Get In Touch
          </Link>
        </div>
      </div>

      <div className="absolute bottom-9 left-1/2 z-2 flex -translate-x-1/2 animate-bob flex-col items-center gap-2 text-[0.6rem] uppercase tracking-[0.2em] text-fg2">
        Scroll
        <span className="h-10 w-px bg-linear-to-b from-gold to-transparent" />
      </div>

      {/* Custom "WATCH FULL VIDEO" cursor */}
      {hasMedia && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 md:block ${
            cursor.show ? "opacity-100" : "opacity-0"
          }`}
          style={{ left: cursor.x, top: cursor.y }}
        >
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full drop-shadow-[0_0_6px_rgba(0,0,0,0.6)]"
          >
            <defs>
              <path
                id="watch-circle-path"
                d="M 60,60 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
              />
            </defs>
            <g
              className="animate-watch"
              style={{ transformOrigin: "60px 60px" }}
            >
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="white"
                strokeWidth="1.2"
                opacity="0.9"
              />
              <text
                fill="white"
                fontSize="10.5"
                letterSpacing="3.2"
                fontFamily="Inter, sans-serif"
                fontWeight="500"
              >
                <textPath href="#watch-circle-path">
                  WATCH FULL VIDEO • WATCH FULL VIDEO •
                </textPath>
              </text>
            </g>
            <polygon
              className="animate-play"
              style={{ transformOrigin: "60px 60px" }}
              points="52,44 52,76 80,60"
              fill="white"
            />
          </svg>
        </div>
      )}
    </section>
  );
}
