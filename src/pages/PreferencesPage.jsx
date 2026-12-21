import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Footer from "../components/Footer";
import { getConsentStatus, updateConsent } from "../lib/ContactApi";

const POLICY_VERSION = "1.0"; // replace with the value from your consent.js
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const unsubMap = { email: "marketing_email", whatsapp: "marketing_whatsapp" };

const rows = [
  {
    purpose: "service_contact",
    title: "Contact about my enquiry",
    note: "Calls and emails about an enquiry or booking you made with us.",
    text: "Contact me about my enquiry",
  },
  {
    purpose: "marketing_email",
    title: "Marketing emails",
    note: "Offers, event ideas and news.",
    text: "Email me offers, event ideas and news from Unicorn Events.",
  },
  {
    purpose: "marketing_whatsapp",
    title: "WhatsApp updates",
    note: "Updates and offers on the number you gave us.",
    text: "Send me updates and offers on WhatsApp.",
  },
];

export default function PreferencesPage() {
  const [params] = useSearchParams();
  const token = params.get("t");
  const valid = Boolean(token && UUID.test(token));

  const [user, setUser] = useState(undefined); // undefined = loading, null = not found
  const [purposes, setPurposes] = useState({});
  const [saving, setSaving] = useState({});
  const [status, setStatus] = useState("");
  const started = useRef(false); // stops a double run in StrictMode

  const save = async (purpose, grant, source) => {
    const { text } = rows.find((r) => r.purpose === purpose);
    setPurposes((p) => ({ ...p, [purpose]: grant }));
    setSaving((s) => ({ ...s, [purpose]: true }));
    setStatus("Saving…");
    try {
      await updateConsent({
        token,
        purpose,
        grant,
        source,
        policyVersion: POLICY_VERSION,
        text: grant ? text : `Withdrawn: ${text}`,
        userAgent: navigator.userAgent,
      });
      setStatus(
        grant
          ? "Saved. You will receive these."
          : "Saved. We will not contact you for this.",
      );
    } catch {
      setPurposes((p) => ({ ...p, [purpose]: !grant }));
      setStatus("Could not save. Please try again.");
    } finally {
      setSaving((s) => ({ ...s, [purpose]: false }));
    }
  };

  useEffect(() => {
    if (!valid || started.current) return;
    started.current = true;

    getConsentStatus(token)
      .then((state) => {
        if (!state?.purposes) return setUser(null);
        setUser(state);
        setPurposes(state.purposes);

        // ?unsub=email or ?unsub=whatsapp: one-click withdrawal from an email link
        const target = unsubMap[params.get("unsub")];
        if (target && state.purposes[target])
          save(target, false, "unsubscribe_link");
      })
      .catch(() => setUser(null));
  }, [token]);

  let message = "Loading…";
  if (!token)
    message =
      "To change your preferences, open the link in our most recent message, or email narendra@unicornevent.com.";
  else if (!valid)
    message =
      "This link is invalid or incomplete. Please use the link from our most recent message, or email narendra@unicornevent.com.";
  else if (user === null)
    message =
      "We could not find your preferences. The link may be old. Please email narendra@unicornevent.com and we will update them for you.";
  else if (user) message = `Preferences for ${user.email}`;

  return (
    <>
      <main className="mx-auto max-w-160 px-5 pb-20 pt-32">
        <h1 className="mb-3 font-serif text-3xl md:text-4xl">
          Your communication preferences
        </h1>
        <p className="mb-6 text-fg2">{message}</p>

        <div>
          {rows.map((r) => (
            <div
              key={r.purpose}
              className="flex items-center justify-between gap-4 border-b border-line py-3.5"
            >
              <div>
                <strong>{r.title}</strong>
                <small className="block text-fg2">{r.note}</small>
              </div>
              <label className="relative h-6.5 w-12 shrink-0">
                <input
                  type="checkbox"
                  aria-label={r.title}
                  checked={Boolean(purposes[r.purpose])}
                  disabled={!user || saving[r.purpose]}
                  onChange={(e) =>
                    save(r.purpose, e.target.checked, "preference_page")
                  }
                  className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                />
                <span className="absolute inset-0 rounded-full bg-neutral-500 transition before:absolute before:left-0.75 before:top-0.75 before:size-5 before:rounded-full before:bg-white before:transition-transform peer-checked:bg-gold peer-checked:before:translate-x-5.5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold peer-disabled:opacity-50" />
              </label>
            </div>
          ))}
        </div>

        <p role="status" aria-live="polite" className="mt-3.5 min-h-6 text-sm">
          {status}
        </p>
        <p className="text-sm text-fg2">
          Changes save instantly. To ask us to delete your data, see the Privacy
          Policy.
        </p>
      </main>
    </>
  );
}
