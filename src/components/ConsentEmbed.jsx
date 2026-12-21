import { saveConsent, useConsent } from "../lib/consent";

export default function ConsentEmbed({ label, className = "", children }) {
  const consent = useConsent();
  if (consent?.embedded) return children;

  const allow = (e) => {
    e.stopPropagation(); // stops the hero's fullscreen click
    saveConsent({
      analytics: false,
      marketing: false,
      ...consent,
      embedded: true,
    });
  };

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 bg-bg3 p-4 text-center ${className}`}
    >
      <p className="text-xs text-fg2">
        The {label} is off because of your cookie settings.
      </p>
      <button
        type="button"
        onClick={allow}
        className="cursor-pointer rounded-btn border border-gold px-4 py-2 text-xs text-gold hover:bg-gold hover:text-bg"
      >
        Show {label}
      </button>
    </div>
  );
}
