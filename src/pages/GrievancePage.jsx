import { useState } from "react";
import { Link } from "react-router-dom";
import { Reveal, SectionLabel, Em } from "../components/TeamShared";
import { submitGrievance } from "../lib/ContactApi";

/* ───────── rules (from grievance.js) ───────── */
const rules = {
  name: {
    re: /^[A-Za-z\s.'-]{2,}$/,
    msg: "Please enter your name (letters only).",
  },
  email: {
    re: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    msg: "Please enter a valid email address.",
  },
  phone: { re: /^[0-9]{10}$/, msg: "Phone number must be exactly 10 digits." },
};
// message shown when a required field is empty ("" = highlight only, no text)
const requiredMsg = {
  category: "",
  name: "Please enter your name (letters only).",
  email: "Please enter a valid email address.",
  details: "Please describe your complaint.",
};

const categories = [
  { value: "data_privacy", label: "My personal data / privacy" },
  { value: "online_order", label: "Online booking, order or payment" },
  { value: "service", label: "Event service quality" },
  { value: "other", label: "Something else" },
];

const slaText = {
  data_privacy:
    "Acknowledged within 48 hours. Resolved within 90 days at the latest.",
  online_order: "Acknowledged within 48 hours. Resolved within 1 month.",
  service: "Acknowledged within 48 hours. Resolved within 1 month.",
  other: "Acknowledged within 48 hours. Resolved within 1 month.",
};

const timelines = [
  [
    "Data / privacy (DPDP Act, 2023)",
    "Within 48 hours",
    "Within 90 days at the latest",
  ],
  ["Online booking, order or payment", "Within 48 hours", "Within 1 month"],
  ["Other", "Within 48 hours", "Within 1 month"],
];

const fmt = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/* ───────── shared classes ───────── */
const inputCls =
  "w-full appearance-none rounded-btn border border-line bg-bg2 px-4 py-[13px] font-sans text-[0.9rem] font-light text-fg outline-none transition-colors duration-300 placeholder:text-[rgba(160,152,136,0.4)] focus:border-[rgba(230,168,23,0.5)] focus:bg-[rgba(230,168,23,0.03)]";
const errCls = "!border-[rgba(220,80,80,0.6)]";
const selectArrow = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23a09888' stroke-width='1.5'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5'/%3E%3C/svg%3E\")",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 14px center",
  backgroundSize: "16px",
};

function Field({ label, id, error, hint, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[0.68rem] font-medium uppercase tracking-[0.12em] text-fg2"
      >
        {label}
      </label>
      {children}
      {hint && (
        <span
          className="min-h-[1em] text-[0.78rem] text-gold"
          aria-live="polite"
        >
          {hint}
        </span>
      )}
      {error && (
        <span className="mt-1.5 text-xs text-[rgba(220,80,80,0.9)]">
          {error}
        </span>
      )}
    </div>
  );
}

const initial = {
  category: "",
  name: "",
  email: "",
  phone: "",
  reference: "",
  details: "",
  website: "", // honeypot
};

/* ───────── page ───────── */
export default function GrievancePage() {
  const [values, setValues] = useState(initial);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({}); // key present = invalid; value = message
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);

  const set = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (name in errors) setErrors(({ [name]: _, ...rest }) => rest);
  };

  const validate = () => {
    const er = {};
    Object.keys(requiredMsg).forEach((f) => {
      if (!values[f].trim()) er[f] = requiredMsg[f];
    });
    Object.entries(rules).forEach(([f, { re, msg }]) => {
      const v = values[f].trim();
      if (v && !re.test(v)) er[f] = msg;
    });
    if (!consent) er.consent = "";
    return er;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    // Honeypot: bots fill this; show a fake success and stop
    if (values.website) {
      setResult({ fake: true });
      return;
    }

    setSending(true);
    try {
      const res = await submitGrievance({
        category: values.category,
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        reference: values.reference.trim(),
        details: values.details.trim(),
      });
      setResult(res);
      requestAnimationFrame(() =>
        document
          .getElementById("gr-success")
          ?.scrollIntoView({ behavior: "smooth", block: "center" }),
      );
    } catch {
      alert(
        "Sorry, we could not register your complaint. Please try again or email narendra@unicornevent.com.",
      );
    } finally {
      setSending(false);
    }
  };

  const cls = (name) => `${inputCls} ${name in errors ? errCls : ""}`;
  const infoLine =
    "flex items-center gap-[10px] border-t border-line py-[10px] text-[0.82rem] text-fg2 transition-colors duration-300 hover:text-gold";

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-110 overflow-hidden bg-[linear-gradient(135deg,#0d1117_0%,#121b2e_50%,#0d1117_100%)] px-6 pt-35 md:px-10 md:pt-40 min-[1201px]:px-15">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_0%,rgba(230,168,23,0.08)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_79px,rgba(255,255,255,0.015)_79px,rgba(255,255,255,0.015)_80px)]" />
        <div className="relative z-2 mx-auto max-w-170 pb-14 text-center">
          <div className="mb-6 text-[0.62rem] uppercase tracking-[0.15em] text-fg2">
            <Link
              to="/"
              className="text-gold transition-opacity duration-300 hover:opacity-60"
            >
              Home
            </Link>
            &nbsp;/&nbsp;<span>Grievance Redressal</span>
          </div>
          <span className="mb-4.5 block text-[0.62rem] uppercase tracking-[0.3em] text-gold">
            We're Listening
          </span>
          <h1 className="mb-5 font-serif text-[2.4rem] font-normal leading-[1.1] text-fg min-[481px]:text-[clamp(2.6rem,5vw,4.2rem)]">
            Grievance Officer
            <br />
            &amp; <Em>Complaints</Em>
          </h1>
          <p className="text-base font-light leading-[1.8] text-fg2">
            Have a concern about your data, a booking or a payment? Raise it
            here and you will get a ticket number to track it.
          </p>
        </div>
      </section>

      {/* MAIN */}
      <section className="bg-bg p-0">
        <div className="mx-auto grid max-w-335 grid-cols-1 items-start gap-12 px-6 py-15 md:px-10 md:py-20 min-[1025px]:grid-cols-[1fr_360px] min-[1025px]:gap-14 min-[1201px]:gap-20 min-[1201px]:px-15 min-[1201px]:py-25">
          {/* FORM */}
          <div>
            <div>
              <SectionLabel>Raise a Complaint</SectionLabel>
              <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] font-normal leading-[1.15] text-fg">
                Tell Us
                <br />
                <Em>What Went Wrong</Em>
              </h2>
              <div className="mb-10 mt-6 h-0.5 w-15 bg-gold" />
            </div>

            {result ? (
              <div
                id="gr-success"
                role="status"
                className="flex flex-col items-center border border-[rgba(230,168,23,0.2)] bg-[rgba(230,168,23,0.05)] px-10 py-16 text-center"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-[1.4rem] font-bold text-bg">
                  ✓
                </div>
                <h4 className="mb-3 font-serif text-2xl text-fg">
                  Complaint Registered
                </h4>
                {result.fake ? (
                  <p className="max-w-100 text-[0.9rem] leading-[1.8] text-fg2">
                    Thank you. Your complaint has been received.
                  </p>
                ) : (
                  <>
                    <p className="text-[0.9rem] text-fg2">
                      Your ticket number is
                    </p>
                    <p className="my-1.5 mb-3.5 select-all font-serif text-[1.8rem] tracking-[0.06em] text-gold">
                      {result.ticket_no}
                    </p>
                    <p className="max-w-100 text-[0.9rem] leading-[1.8] text-fg2">
                      Please quote it in any follow-up. We will acknowledge by{" "}
                      <strong className="text-fg">{fmt(result.ack_due)}</strong>{" "}
                      and aim to resolve it by{" "}
                      <strong className="text-fg">
                        {fmt(result.resolve_by)}
                      </strong>
                      .
                    </p>
                  </>
                )}
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="flex flex-col gap-5"
              >
                <Field
                  label="Complaint Type *"
                  id="gr-category"
                  error={errors.category}
                  hint={slaText[values.category]}
                >
                  <select
                    id="gr-category"
                    name="category"
                    value={values.category}
                    onChange={set}
                    style={selectArrow}
                    className={`${cls("category")} cursor-pointer pr-10 ${values.category ? "" : "text-[rgba(160,152,136,0.6)]"}`}
                  >
                    <option value="" disabled>
                      Select a type
                    </option>
                    {categories.map((c) => (
                      <option
                        key={c.value}
                        value={c.value}
                        className="bg-[#1a2030] text-fg"
                      >
                        {c.label}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <Field label="Full Name *" id="gr-name" error={errors.name}>
                    <input
                      id="gr-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={set}
                      placeholder="Your full name"
                      className={cls("name")}
                    />
                  </Field>
                  <Field
                    label="Email Address *"
                    id="gr-email"
                    error={errors.email}
                  >
                    <input
                      id="gr-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={set}
                      placeholder="your@email.com"
                      className={cls("email")}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <Field
                    label="Phone Number"
                    id="gr-phone"
                    error={errors.phone}
                  >
                    <input
                      id="gr-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={values.phone}
                      onChange={set}
                      placeholder="10-digit mobile number"
                      className={cls("phone")}
                    />
                  </Field>
                  <Field label="Booking / Payment Reference" id="gr-ref">
                    <input
                      id="gr-ref"
                      name="reference"
                      type="text"
                      maxLength={100}
                      value={values.reference}
                      onChange={set}
                      placeholder="If you have one"
                      className={inputCls}
                    />
                  </Field>
                </div>

                <Field
                  label="Describe Your Complaint *"
                  id="gr-details"
                  error={errors.details}
                >
                  <textarea
                    id="gr-details"
                    name="details"
                    rows={6}
                    maxLength={4000}
                    value={values.details}
                    onChange={set}
                    placeholder="What happened, when, and what outcome you are looking for..."
                    className={`${cls("details")} min-h-35 resize-y leading-[1.7]`}
                  />
                </Field>

                {/* honeypot: real users never see this */}
                <input
                  type="text"
                  name="website"
                  value={values.website}
                  onChange={set}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute left-[-9999px] h-px w-px opacity-0"
                />

                <label className="flex cursor-pointer items-start gap-3.5 text-[0.8rem] font-light leading-[1.65] text-fg2">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if ("consent" in errors)
                        setErrors(({ consent: _, ...rest }) => rest);
                    }}
                    className={`mt-0.75 h-4.5 w-4.5 shrink-0 cursor-pointer accent-gold ${"consent" in errors ? "outline-1 outline-[rgba(220,80,80,0.8)]" : ""}`}
                  />
                  <span>
                    I agree that Unicorn Events may use these details to
                    investigate and reply to my complaint, as described in the{" "}
                    <Link
                      to="/privacy-policy"
                      className="text-gold underline underline-offset-[3px]"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={sending}
                  className="group flex w-full cursor-pointer items-center justify-between rounded-btn border-none bg-gold px-8 py-4 font-sans text-[0.72rem] font-bold uppercase tracking-[0.22em] text-bg transition-colors duration-300 hover:bg-gold2 disabled:cursor-not-allowed disabled:opacity-70 min-[481px]:max-w-75"
                >
                  <span>{sending ? "Submitting…" : "Submit Complaint"}</span>
                  <span className="text-[1.2rem] font-normal transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* SIDEBAR */}
          <div className="items-start md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-4 min-[1025px]:sticky min-[1025px]:top-24">
            <div className="mb-5 rounded-btn border border-line border-t-[3px] border-t-gold bg-bg2 p-9">
              <span className="mb-4 inline-block text-[0.62rem] uppercase tracking-[0.3em] text-gold">
                Grievance Officer
              </span>
              <h3 className="mb-1 mt-3 font-serif text-[1.5rem] text-fg">
                Narendra Atkare
              </h3>
              <p className="mb-4.5 text-[0.85rem] text-fg2">Director</p>
              <div className="flex flex-col">
                <div className={infoLine}>
                  <a href="mailto:narendra@unicornevent.com">
                    narendra@unicornevent.com
                  </a>
                </div>
                <div className={infoLine}>
                  <a href="tel:+919921224567">+91-9921224567</a>
                </div>
              </div>
              <p className="mb-5 mt-5 text-[0.875rem] leading-[1.8] text-fg2">
                Unicorn Event Management &amp; Marketing Pvt. Ltd.
                <br />
                382, Near Trikoni Garden, Shankar Nagar,
                <br />
                Nagpur, Maharashtra – 440010
              </p>
              <p className="mt-3 text-[0.8rem] text-fg2">
                Monday to Saturday, 10:00 AM – 6:00 PM IST
              </p>
            </div>

            <div className="mb-5 flex items-start gap-3.5 rounded-btn border border-[rgba(230,168,23,0.15)] bg-[rgba(230,168,23,0.05)] px-6 py-5 text-[0.82rem] leading-[1.7] text-fg2">
              <div className="mt-0.5 shrink-0 text-base text-gold">◈</div>
              <p>
                Prefer email? Write to the address above and mention your
                complaint type. We will reply with a ticket number.
              </p>
            </div>

            <Reveal className="mt-7 md:max-lg:col-span-2">
              <span className="mb-4 inline-block text-[0.62rem] uppercase tracking-[0.3em] text-gold">
                Our Response Times
              </span>
              <div className="overflow-x-auto">
                <table className="mt-3.5 w-full border-collapse text-[0.8rem]">
                  <thead>
                    <tr>
                      {["Complaint", "Acknowledged", "Resolved"].map((h) => (
                        <th
                          key={h}
                          className="border border-line bg-bg2 px-3 py-2.5 text-left align-top font-semibold text-gold"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {timelines.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell) => (
                          <td
                            key={cell}
                            className="border border-line px-3 py-2.5 text-left align-top text-fg2"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-fg2">
                If we have not resolved a data complaint, you may approach the
                Data Protection Board of India.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
