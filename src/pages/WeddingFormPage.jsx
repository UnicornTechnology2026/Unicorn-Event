import { useEffect, useRef, useState } from "react";
import Footer from "../components/Footer";
import { recordConsent, sendWedding } from "../lib/ContactApi";

const nameRe = /^[A-Za-z\s'-]{2,}$/;
const NAME_MSG = "Please enter a valid name (letters only).";
const patterns = {
  name: [nameRe, NAME_MSG],
  mobile: [/^[0-9]{10}$/, "Mobile number must be exactly 10 digits."],
  email: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address."],
  city: [nameRe, "Please enter a valid city name (letters only)."],
  bride_name: [nameRe, NAME_MSG],
  groom_name: [nameRe, NAME_MSG],
};
const textFields = [
  "name",
  "mobile",
  "email",
  "city",
  "bride_name",
  "groom_name",
  "wedding_date",
  "venue_location",
  "guests",
  "budget",
];
const eventOptions = [
  "Wedding",
  "Haldi",
  "Sangeet",
  "Reception",
  "Mehendi",
  "Other",
];

const consentText = {
  service_contact:
    "I agree that Unicorn Events may contact me by phone or email about this wedding enquiry and use the details I have submitted for that purpose, as described in the Privacy Policy.",
  marketing_email: "Email me offers, event ideas and news from Unicorn Events.",
  marketing_whatsapp:
    "Send me updates and offers on WhatsApp at the mobile number I entered above.",
};

const input =
  "w-full appearance-none rounded-btn border bg-bg px-4 py-3.25 text-[0.9rem] font-light text-fg outline-none [color-scheme:dark] placeholder:text-fg2/35 focus:border-gold/50";
const labelCls =
  "text-[0.68rem] font-medium uppercase tracking-[0.12em] text-fg2";
const red = "text-xs text-red-400";

const Star = () => <span className="text-gold"> *</span>;

function Section({ step, title, accent, center, children }) {
  return (
    <section className="mb-7 border border-t-3 border-line border-t-gold bg-bg2 px-6 py-8 md:px-12 md:py-11">
      <div className={center ? "text-center" : ""}>
        <div className="text-[0.62rem] uppercase tracking-[0.3em] text-gold">
          {step}
        </div>
        <h2 className="font-serif text-[clamp(1.5rem,2.5vw,2rem)] font-normal">
          {title} <em className="text-gold">{accent}</em>
        </h2>
        <div
          className={`mb-9 mt-4.5 h-0.5 w-12 bg-gold ${center ? "mx-auto" : ""}`}
        />
      </div>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  );
}

export default function WeddingFormPage() {
  const [values, setValues] = useState(() =>
    Object.fromEntries(
      [...textFields, "venue_type", "event_other", "special"].map((k) => [
        k,
        "",
      ]),
    ),
  );
  const [events, setEvents] = useState([]);
  const [consents, setConsents] = useState({
    service_contact: false,
    marketing_email: false,
    marketing_whatsapp: false,
  });
  const [errors, setErrors] = useState({});
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const dropdown = useRef(null);
  const form = useRef(null);

  useEffect(() => {
    const close = (e) =>
      !dropdown.current?.contains(e.target) && setOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const toggleEvent = (option) => {
    const checked = events.includes(option);
    setEvents(
      eventOptions.filter((o) =>
        o === option ? !checked : events.includes(o),
      ),
    );
    if (option === "Other") {
      if (checked) set("event_other", "");
      else setOpen(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    [...textFields, "venue_type"].forEach((k) => {
      const value = values[k].trim();
      if (!value) found[k] = patterns[k]?.[1] ?? "This field is required.";
      else if (patterns[k] && !patterns[k][0].test(value))
        found[k] = patterns[k][1];
    });
    if (values.guests && Number(values.guests) < 1)
      found.guests = "Enter at least 1 guest.";
    if (values.budget && Number(values.budget) < 0)
      found.budget = "Budget cannot be negative.";
    if (!consents.service_contact)
      found.service_contact =
        "Please tick this box so we can respond to your enquiry.";
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() =>
        form.current
          .querySelector("[data-error]")
          ?.scrollIntoView({ behavior: "smooth", block: "center" }),
      );
      return;
    }

    setStatus("sending");
    const data = Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k, v.trim()]),
    );
    const theme = events
      .map((o) =>
        o === "Other" && data.event_other ? `Other: ${data.event_other}` : o,
      )
      .join(", ");
    try {
      // No consent record → no lead stored.
      await recordConsent({
        email: data.email,
        phone: data.mobile,
        source: "wedding_form",
        entries: Object.entries(consents).map(([type, granted]) => ({
          type,
          granted,
          text: consentText[type],
        })),
      });
      await sendWedding({
        ...data,
        theme: theme || "None selected",
        special: data.special || "—",
      });
      setStatus("sent");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error("Error saving enquiry:", err);
      setStatus("failed");
    }
  };

  // Plain function (not a component) so inputs keep focus while typing
  const field = (name, label, placeholder, props = {}) => (
    <div
      className="flex flex-col gap-2"
      data-error={errors[name] ? true : undefined}
    >
      <label htmlFor={name} className={labelCls}>
        {label}
        <Star />
      </label>
      <input
        id={name}
        placeholder={placeholder}
        value={values[name]}
        onChange={(e) =>
          set(
            name,
            name === "mobile"
              ? e.target.value.replace(/\D/g, "")
              : e.target.value,
          )
        }
        className={`${input} ${errors[name] ? "border-red-400/60" : "border-line"}`}
        {...props}
      />
      {errors[name] && <span className={red}>{errors[name]}</span>}
    </div>
  );

  const consentRow = (type, children) => (
    <label className="flex cursor-pointer gap-3 text-[0.8rem] leading-relaxed text-fg2">
      <input
        type="checkbox"
        className="mt-1 accent-gold"
        checked={consents[type]}
        onChange={(e) => setConsents({ ...consents, [type]: e.target.checked })}
      />
      <span>{children}</span>
    </label>
  );

  const privacy = (
    <a
      href="/privacy-policy"
      target="_blank"
      rel="noopener"
      className="text-gold underline"
    >
      Privacy Policy
    </a>
  );

  return (
    <>
      <section className="bg-[linear-gradient(135deg,#0d1117,#121b2e_50%,#0d1117)] px-6 pb-10 pt-37.5 text-center md:px-15 md:pb-14 md:pt-42.5">
        <span className="text-[0.62rem] uppercase tracking-[0.3em] text-gold">
          Unicorn Events
        </span>
        <h1 className="my-4 font-serif text-[clamp(2.4rem,5vw,4rem)] font-normal leading-[1.1]">
          Wedding <em className="text-gold">Planning</em>
        </h1>
        <p className="mx-auto max-w-170 text-[0.95rem] leading-[1.8] text-fg2">
          Tell us about your dream day. Our wedding specialists will craft an
          experience that is uniquely, beautifully yours.
        </p>
      </section>

      <div className="px-6 pb-18 pt-12 md:px-15 md:pb-25 md:pt-18">
        <div className="mx-auto max-w-225">
          {status === "sent" ? (
            <div className="flex flex-col items-center border border-gold/20 bg-gold/5 px-10 py-18 text-center">
              <div className="mb-5 flex size-15 items-center justify-center rounded-full bg-gold text-2xl font-bold text-bg">
                ✓
              </div>
              <h4 className="mb-3 font-serif text-[1.7rem]">
                Enquiry Received!
              </h4>
              <p className="max-w-110 text-[0.9rem] text-fg2">
                Thank you for reaching out. Your wedding planning details have
                been sent to our team. We'll get back to you within 24 hours to
                begin crafting your perfect day.
              </p>
            </div>
          ) : (
            <form ref={form} onSubmit={submit} noValidate>
              <Section step="Step 01" title="Personal" accent="Details">
                <div className="grid gap-5 md:grid-cols-2">
                  {field("name", "Full Name", "Your full name")}
                  {field("mobile", "Mobile Number", "10-digit mobile number", {
                    type: "tel",
                    inputMode: "numeric",
                    maxLength: 10,
                  })}
                  {field("email", "Email ID", "your@email.com", {
                    type: "email",
                  })}
                  {field("city", "City", "Your city")}
                </div>
              </Section>

              <Section step="Step 02" title="The" accent="Big Day" center>
                <div className="grid gap-5 md:grid-cols-2">
                  {field("bride_name", "Bride's Name", "Bride's full name")}
                  {field("groom_name", "Groom's Name", "Groom's full name")}
                  {field("wedding_date", "Wedding Date", "", { type: "date" })}
                  {field(
                    "venue_location",
                    "Venue Location",
                    "City, venue or area",
                  )}
                  {field(
                    "guests",
                    "Number of Guests",
                    "Approximate guest count",
                    { type: "number", min: 1 },
                  )}
                </div>
              </Section>

              <Section step="Step 03" title="Budget" accent="Planning">
                <div className="md:w-1/2">
                  {field(
                    "budget",
                    "Expected Budget (₹)",
                    "Enter your estimated budget",
                    { type: "number", min: 0 },
                  )}
                </div>
              </Section>

              <Section step="Step 04" title="Your" accent="Preferences">
                <fieldset data-error={errors.venue_type ? true : undefined}>
                  <legend className={`${labelCls} mb-2`}>
                    Venue Preference
                    <Star />
                  </legend>
                  <div className="flex flex-col gap-4 md:flex-row">
                    {["Indoor", "Outdoor"].map((v) => (
                      <label
                        key={v}
                        className="flex flex-1 cursor-pointer items-center gap-2.5 border border-line bg-bg px-5 py-3 text-[0.85rem] text-fg2 has-checked:border-gold/50 has-checked:text-fg"
                      >
                        <input
                          type="radio"
                          name="venue_type"
                          className="accent-gold"
                          checked={values.venue_type === v}
                          onChange={() => set("venue_type", v)}
                        />
                        {v}
                      </label>
                    ))}
                  </div>
                  {errors.venue_type && (
                    <span className={red}>
                      Please choose a venue preference.
                    </span>
                  )}
                </fieldset>

                <div ref={dropdown} className="relative flex flex-col gap-2">
                  <span className={labelCls}>Types of Events</span>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                    className={`${input} flex cursor-pointer justify-between text-left ${open ? "border-gold/50" : "border-line"}`}
                  >
                    <span className={events.length ? "" : "text-fg2/55"}>
                      {events.join(", ") || "Choose event types…"}
                    </span>
                    <span
                      className={`transition-transform ${open ? "rotate-180" : ""}`}
                    >
                      ⌄
                    </span>
                  </button>
                  {open && (
                    <div className="absolute inset-x-0 top-full z-50 border border-gold/25 bg-[#1a2030]">
                      {eventOptions.map((o) => (
                        <label
                          key={o}
                          className="flex cursor-pointer gap-3.5 border-b border-line px-4.5 py-3 text-[0.85rem] text-fg2 last:border-0 hover:bg-gold/5"
                        >
                          <input
                            type="checkbox"
                            className="accent-gold"
                            checked={events.includes(o)}
                            onChange={() => toggleEvent(o)}
                          />
                          {o}
                        </label>
                      ))}
                    </div>
                  )}
                  {events.includes("Other") && (
                    <input
                      autoFocus
                      placeholder="Please specify the event type…"
                      value={values.event_other}
                      onChange={(e) => set("event_other", e.target.value)}
                      className={`${input} border-line`}
                    />
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="special" className={labelCls}>
                    Special Requirements
                  </label>
                  <textarea
                    id="special"
                    value={values.special}
                    onChange={(e) => set("special", e.target.value)}
                    placeholder="Any special requests, dietary needs, cultural traditions, accessibility requirements…"
                    className={`${input} min-h-32 resize-y border-line`}
                  />
                </div>

                <div
                  className="flex flex-col gap-3"
                  data-error={
                    errors.service_contact && !consents.service_contact
                      ? true
                      : undefined
                  }
                >
                  <p className={labelCls}>Your permissions</p>
                  {consentRow(
                    "service_contact",
                    <>
                      I agree that Unicorn Events may contact me by phone or
                      email about this wedding enquiry and use the details I
                      have submitted for that purpose, as described in the{" "}
                      {privacy}. <em>(Required to handle your enquiry.)</em>
                    </>,
                  )}
                  {errors.service_contact && !consents.service_contact && (
                    <span className={red}>{errors.service_contact}</span>
                  )}
                  <p className="text-xs text-fg2">
                    Optional. You can say no to these and still send your
                    enquiry.
                  </p>
                  {consentRow("marketing_email", consentText.marketing_email)}
                  {consentRow(
                    "marketing_whatsapp",
                    consentText.marketing_whatsapp,
                  )}
                  <p className="text-xs text-fg2">
                    You can change or withdraw any of these at any time from the
                    link in our messages, or on our{" "}
                    <a href="/preferences" className="text-gold underline">
                      preferences page
                    </a>
                    .
                  </p>
                </div>

                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <p className="text-xs leading-relaxed text-fg2">
                    <strong className="text-fg">Your data is safe.</strong>
                    <br />
                    Details will be sent directly to our wedding team. By
                    submitting, you agree to our{" "}
                    <a
                      href="/terms"
                      target="_blank"
                      rel="noopener"
                      className="text-gold underline"
                    >
                      Terms &amp; Conditions
                    </a>{" "}
                    and {privacy}.
                  </p>
                  <button
                    disabled={status === "sending"}
                    className="flex shrink-0 cursor-pointer justify-between gap-5 bg-gold px-9 py-4 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-bg hover:bg-gold2 disabled:opacity-60 md:min-w-65"
                  >
                    {status === "sending" ? "Sending…" : "Submit Enquiry"}{" "}
                    <span>→</span>
                  </button>
                </div>
                {status === "failed" && (
                  <p className="text-[0.8rem] text-red-400">
                    ⚠ Failed to send. Please try again or contact us directly at
                    narendra@unicornevent.com
                  </p>
                )}
              </Section>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
