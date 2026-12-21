import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  OPEN_EVENT,
  openCookieSettings,
  saveConsent,
  useConsent,
} from "../lib/consent";

const categories = [
  [
    "essential",
    "Essential",
    "Remembers your cookie choice and keeps authorised staff signed in.",
  ],
  [
    "analytics",
    "Analytics",
    "Google Analytics shows us which pages are visited, so we can improve them.",
  ],
  [
    "marketing",
    "Marketing",
    "Google Ads and Meta Pixel measure our ads and show relevant ones.",
  ],
  [
    "embedded",
    "Maps, video and chat",
    "Google Maps, YouTube and live chat. These providers receive your IP address.",
  ],
];
const all = (value) => ({
  analytics: value,
  marketing: value,
  embedded: value,
});

const base =
  "cursor-pointer rounded-btn border px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
const solid = `${base} border-gold bg-gold text-bg hover:bg-gold2`;
const ghost = `${base} border-white/25 text-fg hover:border-gold hover:text-gold`;

export default function CookieConsent() {
  const consent = useConsent();
  const [draft, setDraft] = useState(all(false));
  const dialog = useRef(null);

  useEffect(() => {
    const open = () => {
      setDraft({ ...all(false), ...consent });
      if (!dialog.current.open) dialog.current.showModal();
    };
    // also catches the "Cookie settings" links in Terms and Privacy Policy
    const onClick = (e) => {
      if (!e.target.closest('a[href="#cookie-settings"]')) return;
      e.preventDefault();
      open();
    };
    window.addEventListener(OPEN_EVENT, open);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener(OPEN_EVENT, open);
      document.removeEventListener("click", onClick);
    };
  }, [consent]);

  const save = (choices) => {
    dialog.current.close();
    saveConsent(choices);
  };

  return (
    <>
      {!consent && (
        <aside
          aria-label="Cookie notice"
          className="fixed inset-x-3 bottom-3 z-1000 border border-t-3 border-line border-t-gold bg-bg2 p-6 shadow-2xl sm:right-auto sm:max-w-115"
        >
          <h2 className="mb-2 font-serif text-2xl">Your choice of cookies</h2>
          <p className="mb-5 text-[0.85rem] leading-relaxed text-fg2">
            We’d like to use optional cookies for analytics, ads, maps and
            video. Nothing optional loads unless you agree.{" "}
            <Link to="/privacy-policy" className="text-gold underline">
              Privacy Policy
            </Link>
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className={solid}
              onClick={() => save(all(true))}
            >
              Accept all
            </button>
            <button
              type="button"
              className={solid}
              onClick={() => save(all(false))}
            >
              Reject all
            </button>
            <button
              type="button"
              className={`${ghost} col-span-2`}
              onClick={openCookieSettings}
            >
              Choose cookies
            </button>
          </div>
        </aside>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="cookie-title"
        className="m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-150 overflow-y-auto border border-t-3 border-line border-t-gold bg-bg2 p-6 text-fg backdrop:bg-black/70 backdrop:backdrop-blur-sm md:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="cookie-title" className="font-serif text-3xl">
            Cookie settings
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current.close()}
            className="cursor-pointer text-3xl leading-none text-fg2 hover:text-gold"
          >
            ×
          </button>
        </div>
        <p className="mb-4 mt-2 text-sm text-fg2">
          Turn on only what you’re comfortable with. You can change this at any
          time.
        </p>

        {categories.map(([id, title, note]) => {
          const locked = id === "essential";
          return (
            <label
              key={id}
              className="flex items-center justify-between gap-5 border-b border-line py-4"
            >
              <span>
                <span className="block font-serif text-lg">{title}</span>
                <span className="block text-[0.8rem] leading-relaxed text-fg2">
                  {note}
                </span>
                {locked && <span className="text-xs text-gold">Always on</span>}
              </span>
              <input
                type="checkbox"
                role="switch"
                disabled={locked}
                checked={locked || draft[id]}
                onChange={(e) => setDraft({ ...draft, [id]: e.target.checked })}
                className="relative h-6.5 w-12 shrink-0 cursor-pointer appearance-none rounded-full bg-white/15 transition before:absolute before:left-0.75 before:top-0.75 before:size-5 before:rounded-full before:bg-fg before:transition-transform checked:bg-gold checked:before:translate-x-5.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-default disabled:opacity-60"
              />
            </label>
          );
        })}

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <button
            type="button"
            className={ghost}
            onClick={() => save(all(false))}
          >
            Reject all
          </button>
          <button
            type="button"
            className={ghost}
            onClick={() => save(all(true))}
          >
            Accept all
          </button>
          <button type="button" className={solid} onClick={() => save(draft)}>
            Save choices
          </button>
        </div>
      </dialog>
    </>
  );
}
