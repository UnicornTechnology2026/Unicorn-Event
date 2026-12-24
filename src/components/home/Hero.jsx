import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { heroMedia as fallbackMedia } from "../../data/home";
import { useConsent } from "../../lib/consent";
import { supabase } from "../../lib/supabase";
import ConsentEmbed from "../ConsentEmbed";

export default function Hero() {
  const sectionRef = useRef(null);
  const consent = useConsent();
  const [cursor, setCursor] = useState({ x: 0, y: 0, show: false });
  const [open, setOpen] = useState(false);
  const [videoId, setVideoId] = useState("");

  useEffect(() => {
    supabase
      .from("site_settings")
      .select("*")
      .eq("key", "hero_video")
      .then(({ data }) => setVideoId(data?.[0]?.value ?? ""));
  }, []);

  const heroMedia = videoId ? { type: "youtube", src: videoId } : fallbackMedia;
  const hasMedia = Boolean(heroMedia.src);
  const isYT = heroMedia.type === "youtube";
  const canPlay = hasMedia && (!isYT || consent?.embedded);
  const yt = `https://www.youtube.com/embed/${heroMedia.src}`;

  const onMove = (e) => {
    const r = sectionRef.current.getBoundingClientRect();
    const onButton = Boolean(e.target.closest("a, button"));
    setCursor({ x: e.clientX - r.left, y: e.clientY - r.top, show: !onButton });
  };

  const onClick = (e) => {
    if (canPlay && !e.target.closest("a, button")) setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section
      id="home"
      ref={sectionRef}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={() => setCursor((c) => ({ ...c, show: false }))}
      className={`relative flex h-screen min-h-150 items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#0d1117_0%,#1a2540_50%,#0d1117_100%)] text-center ${canPlay ? "cursor-pointer md:cursor-none" : ""}`}
    >
      {hasMedia && !isYT && (
        <video
          className="absolute inset-0 z-0 h-full w-full object-cover"
          src={heroMedia.src}
          autoPlay
          muted
          loop
          playsInline
        />
      )}

      {hasMedia && isYT && (
        <div className="absolute inset-0 z-0 overflow-hidden">
          <ConsentEmbed label="video" className="h-full">
            {!open && (
              <iframe
                title="Unicorn Events background video"
                tabIndex={-1}
                className="pointer-events-none absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 border-0"
                style={{
                  width: "max(100vw, 178vh, 1067px)",
                  height: "max(100vh, 56.25vw, 600px)",
                }}
                src={`${yt}?autoplay=1&mute=1&loop=1&playlist=${heroMedia.src}&controls=0&rel=0&playsinline=1`}
                allow="autoplay; encrypted-media"
              />
            )}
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

      {canPlay && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 md:block ${cursor.show ? "opacity-100" : "opacity-0"}`}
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
            <g>
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 60 60"
                to="360 60 60"
                dur="8s"
                repeatCount="indefinite"
              />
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

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Full video"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-4 bg-black/95 p-4"
          >
            <button
              type="button"
              autoFocus
              className="cursor-pointer self-end rounded-btn border border-white/40 px-4 py-2 text-xs text-white"
            >
              Close ✕
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="aspect-video w-[min(100%,150vh)]"
            >
              {isYT ? (
                <iframe
                  title="Unicorn Events full video"
                  className="h-full w-full border-0"
                  src={`${yt}?autoplay=1&rel=0`}
                  allow="autoplay; fullscreen; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <video
                  className="h-full w-full"
                  src={heroMedia.src}
                  controls
                  autoPlay
                />
              )}
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
