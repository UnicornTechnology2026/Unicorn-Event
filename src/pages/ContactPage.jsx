import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Reveal, SectionLabel, Em } from "../components/TeamShared";
import { recordConsent, sendContact } from "../lib/contactApi";

/* ───────── validation (from contact.js) ───────── */
const nameRe = /^[A-Za-z\s'-]{2,}$/;
const rules = {
  first_name: { re: nameRe, msg: "Please enter a valid name (letters only)." },
  last_name: { re: nameRe, msg: "Please enter a valid name (letters only)." },
  email: {
    re: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    msg: "Please enter a valid email address.",
  },
  phone: { re: /^[0-9]{10}$/, msg: "Phone number must be exactly 10 digits." },
  zip_code: { re: /^[0-9]{6}$/, msg: "Zip code must be 6 digits." },
};
const requiredFields = [
  "first_name",
  "last_name",
  "email",
  "service",
  "message",
];

const CONSENT_TEXT = {
  service_contact:
    "I agree that Unicorn Events may contact me by phone or email about this enquiry and use the details I have submitted for that purpose, as described in the Privacy Policy.",
  marketing_email: "Email me offers, event ideas and news from Unicorn Events.",
  marketing_whatsapp:
    "Send me updates and offers on WhatsApp at the phone number I entered above.",
};

const eventTypes = [
  "Corporate Conference or Summit",
  "Brand Activation",
  "Product Launch",
  "Gala Dinner or Awards Ceremony",
  "Live Concert or Entertainment",
  "Artist / Talent Management",
  "Virtual or Hybrid Event",
  "Incentive Travel or Destination Event",
  "Festival or Public Event",
  "Luxury Wedding or Social Event",
  "Other",
];

const faqs = [
  {
    q: "How far in advance should I contact you?",
    a: "For large-scale productions, we recommend engaging our India-based team at least 6–12 months in advance to ensure seamless planning and execution. For smaller or mid-sized events, a lead time of 3–6 months is typically sufficient to maintain our quality standards and deliver a well-managed experience.",
  },
  {
    q: "Do you have a minimum budget requirement?",
    a: "Our productions are tailored to the scale and requirements of each event, ranging from smaller corporate gatherings to large flagship experiences. We maintain complete transparency on what can be achieved within your budget and expectations before any commitment is made, ensuring clarity and confidence at every stage.",
  },
  {
    q: "Can you produce events outside your office locations?",
    a: "While our operations are based from a single office in India, we have successfully delivered events across multiple locations and built strong on-ground vendor relationships. Wherever your event takes place, we ensure consistent quality and execution to our standards.",
  },
  {
    q: "Do you provide talent and entertainment booking?",
    a: "Yes. Our entertainment management division handles artist representation, talent booking, and live performance production. We have direct relationships with A-list performers, keynote speakers, and entertainment acts worldwide — removing the need for a separate agency.",
  },
  {
    q: "What happens after I submit an enquiry?",
    a: "A senior member of our production team will contact you within 24 hours to schedule an initial consultation. This is a no-obligation conversation where we learn about your vision, answer your questions, and assess how we can best support your project.",
  },
  {
    q: "Do you offer virtual and hybrid event production?",
    a: "Yes — we have extensive experience producing hybrid and fully virtual events to broadcast quality. From live streaming infrastructure and virtual platforms to interactive audience experiences, we ensure your digital audience receives an equally immersive experience.",
  },
];

/* ───────── icons ───────── */
const svgProps = {
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24",
  strokeWidth: 1.5,
};
const MailIcon = ({ className }) => (
  <svg className={className} {...svgProps}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
    />
  </svg>
);
const PhoneIcon = ({ className }) => (
  <svg className={className} {...svgProps}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
    />
  </svg>
);
const ClockIcon = ({ className }) => (
  <svg className={className} {...svgProps}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);
const InstagramIcon = ({ className }) => (
  <svg className={className} {...svgProps}>
    <rect
      x="2"
      y="2"
      width="20"
      height="20"
      rx="5"
      ry="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"
    />
  </svg>
);
const LinkedInIcon = ({ className }) => (
  <svg className={className} {...svgProps}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
    />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const FacebookIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 11.009 10.125 11.927v-8.437H7.078v-3.49h3.047V9.41c0-3.017 1.792-4.686 4.533-4.686 1.312 0 2.686.235 2.686.235v2.963h-1.514c-1.491 0-1.956.929-1.956 1.881v2.27h3.328l-.532 3.49h-2.796V24C19.612 23.082 24 18.092 24 12.073z" />
  </svg>
);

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

function Field({ label, id, error, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[0.68rem] font-medium uppercase tracking-[0.12em] text-fg2"
      >
        {label}
      </label>
      {children}
      {error && (
        <span className="mt-1.5 text-xs text-[rgba(220,80,80,0.9)]">
          {error}
        </span>
      )}
    </div>
  );
}

const initialValues = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  zip_code: "",
  service: "",
  event_date: "",
  event_location: "",
  message: "",
};
const initialConsents = {
  service_contact: false,
  marketing_email: false,
  marketing_whatsapp: false,
};

/* ───────── page ───────── */
export default function ContactPage() {
  const [values, setValues] = useState(initialValues);
  const [consents, setConsents] = useState(initialConsents);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };
  const setConsent = (e) => {
    const { name, checked } = e.target;
    setConsents((c) => ({ ...c, [name]: checked }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const er = {};
    requiredFields.forEach((f) => {
      if (!values[f].trim()) er[f] = " ";
    });
    Object.entries(rules).forEach(([f, { re, msg }]) => {
      const v = values[f].trim();
      if (v && !re.test(v)) er[f] = msg; // formats only checked when filled in
    });
    if (!consents.service_contact) er.service_contact = " ";
    if (consents.marketing_whatsapp && !values.phone.trim())
      er.phone = "A phone number is needed for WhatsApp updates.";
    return er;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    setSending(true);
    const data = Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k, v.trim()]),
    );
    try {
      // No consent record → no lead stored.
      const entries = Object.keys(consents).map((type) => ({
        type,
        granted: consents[type],
        text: CONSENT_TEXT[type],
      }));
      await recordConsent({
        email: data.email,
        phone: data.phone,
        source: "contact_form",
        entries,
      });
      await sendContact(data);
      setSent(true);
      document
        .getElementById("ct-success")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (err) {
      alert(
        "Sorry, something went wrong: " + (err.message || "Please try again."),
      );
    } finally {
      setSending(false);
    }
  };

  const cls = (name) => `${inputCls} ${errors[name] ? errCls : ""}`;
  const consentRow =
    "flex cursor-pointer items-start gap-3 text-[0.8rem] font-light leading-[1.65] text-fg2";

  return (
    <>
      <Navbar />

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
            &nbsp;/&nbsp;<span>Contact</span>
          </div>
          <span className="mb-4.5 block text-[0.62rem] uppercase tracking-[0.3em] text-gold">
            Get in Touch
          </span>
          <h1 className="mb-5 font-serif text-[2.4rem] font-normal leading-[1.1] text-fg min-[481px]:text-[clamp(2.6rem,5vw,4.2rem)]">
            Let's Create
            <br />
            Something <Em>Extraordinary.</Em>
          </h1>
          <p className="text-base font-light leading-[1.8] text-fg2">
            Tell us about your vision. Our producers are ready to listen,
            collaborate, and deliver an event that exceeds every expectation.
          </p>
        </div>

        {/* quick-contact strip */}
        <div className="relative z-2 mx-auto flex max-w-full flex-col items-stretch border-x border-t border-line bg-white/3 md:flex-row min-[1025px]:max-w-225">
          <div className="flex flex-1 items-center gap-4 px-6 py-4.5 md:px-10 md:py-6">
            <MailIcon className="h-5 w-5 shrink-0 text-gold" />
            <div>
              <span className="mb-1 block text-[0.6rem] uppercase tracking-[0.18em] text-fg2">
                Email Us
              </span>
              <a
                href="mailto:narendra@unicornevent.com"
                className="block text-[0.85rem] font-medium text-fg transition-colors duration-300 hover:text-gold"
              >
                narendra@unicornevent.com
              </a>
            </div>
          </div>
          <div className="h-px w-full shrink-0 bg-line md:h-auto md:w-px" />
          <div className="flex flex-1 items-center gap-4 px-6 py-4.5 md:px-10 md:py-6">
            <PhoneIcon className="h-5 w-5 shrink-0 text-gold" />
            <div>
              <span className="mb-1 block text-[0.6rem] uppercase tracking-[0.18em] text-fg2">
                Call Us
              </span>
              <a
                href="tel:+91-9921224567"
                className="block text-[0.85rem] font-medium text-fg transition-colors duration-300 hover:text-gold"
              >
                +91-9921224567
              </a>
            </div>
          </div>
          <div className="h-px w-full shrink-0 bg-line md:h-auto md:w-px" />
          <div className="flex flex-1 items-center gap-4 px-6 py-4.5 md:px-10 md:py-6">
            <ClockIcon className="h-5 w-5 shrink-0 text-gold" />
            <div>
              <span className="mb-1 block text-[0.6rem] uppercase tracking-[0.18em] text-fg2">
                Response Time
              </span>
              <span className="block text-[0.85rem] font-medium text-fg">
                Within 24 hours
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <section className="bg-bg p-0">
        <div className="mx-auto grid max-w-335 grid-cols-1 items-start gap-12 px-6 py-15 md:px-10 md:py-20 min-[1025px]:grid-cols-[1fr_360px] min-[1025px]:gap-14 min-[1201px]:gap-20 min-[1201px]:px-15 min-[1201px]:py-25">
          {/* FORM */}
          <div>
            <Reveal>
              <SectionLabel>Send an Enquiry</SectionLabel>
              <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] font-normal leading-[1.15] text-fg">
                Tell Us About
                <br />
                <Em>Your Project</Em>
              </h2>
              <div className="mb-10 mt-6 h-0.5 w-15 bg-gold" />
            </Reveal>

            {sent ? (
              <div
                id="ct-success"
                className="flex flex-col items-center border border-[rgba(230,168,23,0.2)] bg-[rgba(230,168,23,0.05)] px-10 py-16 text-center"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-[1.4rem] font-bold text-bg">
                  ✓
                </div>
                <h4 className="mb-3 font-serif text-2xl text-fg">
                  Enquiry Received
                </h4>
                <p className="max-w-100 text-[0.9rem] leading-[1.8] text-fg2">
                  Thank you for reaching out to Unicorn Events. A member of our
                  team will be in touch within 24 hours to discuss your project.
                </p>
              </div>
            ) : (
              <Reveal>
                <form
                  onSubmit={onSubmit}
                  noValidate
                  className="flex flex-col gap-5"
                >
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <Field
                      label="First Name *"
                      id="ct-first-name"
                      error={errors.first_name?.trim()}
                    >
                      <input
                        id="ct-first-name"
                        name="first_name"
                        type="text"
                        value={values.first_name}
                        onChange={set}
                        placeholder="Your first name"
                        className={cls("first_name")}
                      />
                    </Field>
                    <Field
                      label="Last Name *"
                      id="ct-last-name"
                      error={errors.last_name?.trim()}
                    >
                      <input
                        id="ct-last-name"
                        name="last_name"
                        type="text"
                        value={values.last_name}
                        onChange={set}
                        placeholder="Your last name"
                        className={cls("last_name")}
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <Field
                      label="Email Address *"
                      id="ct-email"
                      error={errors.email?.trim()}
                    >
                      <input
                        id="ct-email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={set}
                        placeholder="your@company.com"
                        className={cls("email")}
                      />
                    </Field>
                    <Field
                      label="Phone Number"
                      id="ct-phone"
                      error={errors.phone?.trim()}
                    >
                      <input
                        id="ct-phone"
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
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <Field
                      label="Zip Code"
                      id="ct-zip"
                      error={errors.zip_code?.trim()}
                    >
                      <input
                        id="ct-zip"
                        name="zip_code"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={values.zip_code}
                        onChange={set}
                        placeholder="440011"
                        className={cls("zip_code")}
                      />
                    </Field>
                    <Field
                      label="Type of Event *"
                      id="ct-service"
                      error={errors.service?.trim()}
                    >
                      <select
                        id="ct-service"
                        name="service"
                        value={values.service}
                        onChange={set}
                        style={selectArrow}
                        className={`${cls("service")} cursor-pointer pr-10 ${values.service ? "" : "text-[rgba(160,152,136,0.6)]"}`}
                      >
                        <option value="" disabled>
                          Select event type
                        </option>
                        {eventTypes.map((t) => (
                          <option
                            key={t}
                            value={t}
                            className="bg-[#1a2030] text-fg"
                          >
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <Field label="Approximate Event Date" id="ct-date">
                      <input
                        id="ct-date"
                        name="event_date"
                        type="text"
                        value={values.event_date}
                        onChange={set}
                        placeholder="e.g. September 2025"
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Event Location" id="ct-location">
                      <input
                        id="ct-location"
                        name="event_location"
                        type="text"
                        value={values.event_location}
                        onChange={set}
                        placeholder="City or country"
                        className={inputCls}
                      />
                    </Field>
                  </div>

                  <Field
                    label="Tell Us About Your Vision *"
                    id="ct-message"
                    error={errors.message?.trim()}
                  >
                    <textarea
                      id="ct-message"
                      name="message"
                      rows={6}
                      value={values.message}
                      onChange={set}
                      placeholder="Describe your event concept, objectives, audience, and any specific requirements..."
                      className={`${cls("message")} min-h-35 resize-y leading-[1.7]`}
                    />
                  </Field>

                  {/* consent (consent.css was not provided, so this styling is my own) */}
                  <div className="flex flex-col gap-3.5 rounded-btn border border-line bg-bg2 p-5">
                    <p className="text-[0.68rem] font-medium uppercase tracking-[0.12em] text-fg">
                      Your permissions
                    </p>

                    <label className={consentRow}>
                      <input
                        type="checkbox"
                        name="service_contact"
                        checked={consents.service_contact}
                        onChange={setConsent}
                        autoComplete="off"
                        className={`mt-0.75 h-4 w-4 shrink-0 cursor-pointer accent-gold ${errors.service_contact ? "outline-1 outline-[rgba(220,80,80,0.8)]" : ""}`}
                      />
                      <span>
                        I agree that Unicorn Events may contact me by phone or
                        email about this enquiry and use the details I have
                        submitted for that purpose, as described in the{" "}
                        <Link
                          to="/privacy-policy"
                          className="text-gold underline underline-offset-[3px]"
                        >
                          Privacy Policy
                        </Link>
                        . <em>(Required to handle your enquiry.)</em>
                      </span>
                    </label>

                    <p className="text-xs text-fg2">
                      Optional. You can say no to these and still send your
                      enquiry.
                    </p>

                    <label className={consentRow}>
                      <input
                        type="checkbox"
                        name="marketing_email"
                        checked={consents.marketing_email}
                        onChange={setConsent}
                        autoComplete="off"
                        className="mt-0.75 h-4 w-4 shrink-0 cursor-pointer accent-gold"
                      />
                      <span>{CONSENT_TEXT.marketing_email}</span>
                    </label>

                    <label className={consentRow}>
                      <input
                        type="checkbox"
                        name="marketing_whatsapp"
                        checked={consents.marketing_whatsapp}
                        onChange={setConsent}
                        autoComplete="off"
                        className="mt-0.75 h-4 w-4 shrink-0 cursor-pointer accent-gold"
                      />
                      <span>{CONSENT_TEXT.marketing_whatsapp}</span>
                    </label>

                    <p className="text-xs leading-[1.6] text-fg2">
                      You can change or withdraw any of these at any time from
                      the link in our messages, or on our{" "}
                      <Link to="/preferences" className="text-gold underline">
                        preferences page
                      </Link>
                      .
                    </p>
                  </div>

                  <p className="m-0 text-xs leading-[1.6] text-fg2">
                    By submitting this enquiry you agree to our{" "}
                    <Link
                      to="/terms"
                      target="_blank"
                      rel="noopener"
                      className="text-gold underline"
                    >
                      Terms &amp; Conditions
                    </Link>
                    .
                  </p>

                  <button
                    type="submit"
                    disabled={sending}
                    className="group flex w-full cursor-pointer items-center justify-between rounded-btn border-none bg-gold px-8 py-4 font-sans text-[0.72rem] font-bold uppercase tracking-[0.22em] text-bg transition-colors duration-300 hover:bg-gold2 disabled:cursor-not-allowed disabled:opacity-70 min-[481px]:max-w-75"
                  >
                    <span>{sending ? "Sending…" : "Submit Enquiry"}</span>
                    <span className="text-[1.2rem] font-normal transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </form>
              </Reveal>
            )}
          </div>

          {/* SIDEBAR */}
          <div className="items-start md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-4 min-[1025px]:sticky min-[1025px]:top-24">
            <Reveal className="mb-5 rounded-btn border border-line border-t-[3px] border-t-gold bg-bg2 p-9">
              <p className="mb-5 text-[0.875rem] leading-[1.8] text-fg2">
                382, Near Trikoni Garden,
                <br />
                Shankar Nagar, Nagpur
                <br />
                440010, (MS) INDIA
              </p>
              <div className="flex flex-col">
                <div className="flex items-center gap-2.5 border-t border-line py-2.5 text-[0.82rem] text-fg2 transition-colors duration-300 hover:text-gold">
                  <PhoneIcon className="h-3.75 w-3.75 shrink-0 text-gold" />
                  <a href="tel:+919921224567">+91-9921224567</a>
                </div>
                <div className="flex items-center gap-2.5 border-t border-line py-2.5 text-[0.82rem] text-fg2 transition-colors duration-300 hover:text-gold">
                  <MailIcon className="h-3.75 w-3.75 shrink-0 text-gold" />
                  <a href="mailto:narendra@unicornevent.com">
                    narendra@unicornevent.com
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal className="mb-5 flex items-start gap-3.5 rounded-btn border border-[rgba(230,168,23,0.15)] bg-[rgba(230,168,23,0.05)] px-6 py-5 text-[0.82rem] leading-[1.7] text-fg2">
              <div className="mt-0.5 shrink-0 text-base text-gold">◈</div>
              <p>
                <strong className="text-fg">Have a complaint?</strong> Contact
                our Grievance Officer, Narendra Atkare —{" "}
                <a
                  href="mailto:narendra@unicornevent.com"
                  className="text-gold"
                >
                  narendra@unicornevent.com
                </a>
                ,{" "}
                <a href="tel:+919921224567" className="text-gold">
                  +91-9921224567
                </a>{" "}
                — or{" "}
                <Link to="/grievance" className="text-gold underline">
                  raise a complaint and get a ticket number
                </Link>
                .
              </p>
            </Reveal>

            <Reveal className="rounded-btn border border-line bg-bg2 p-7 md:max-lg:col-span-2">
              <span className="mb-4 inline-block text-[0.62rem] uppercase tracking-[0.3em] text-gold">
                Follow Us
              </span>
              <div className="mt-1 flex flex-col gap-2">
                {[
                  {
                    href: "https://www.instagram.com/unicorn.events_management?igsh=Y3NyMndzOWIwNzAy",
                    label: "Instagram",
                    Icon: InstagramIcon,
                  },
                  {
                    href: "https://www.linkedin.com/in/narendra-atkare-13a35a70",
                    label: "LinkedIn",
                    Icon: LinkedInIcon,
                  },
                  {
                    href: "https://www.facebook.com/share/17SPPMV6B8/",
                    label: "Facebook",
                    Icon: FacebookIcon,
                  },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex items-center gap-3 rounded-btn border border-line px-3.5 py-2.5 text-[0.78rem] tracking-wider text-fg2 transition-colors duration-300 hover:border-[rgba(230,168,23,0.3)] hover:text-gold"
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-bg px-6 py-15 md:px-10 md:py-20 min-[1201px]:px-25 min-[1201px]:py-25">
        <Reveal className="mb-14">
          <SectionLabel>Common Questions</SectionLabel>
          <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] font-normal leading-[1.15] text-fg">
            Frequently Asked <Em>Questions</Em>
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
          {faqs.map((f) => (
            <Reveal key={f.q} className="h-full">
              <div className="h-full bg-bg px-10 py-9 transition-colors duration-300 hover:bg-[rgba(230,168,23,0.03)]">
                <div className="mb-3.5 font-serif text-base font-semibold leading-[1.35] text-fg">
                  {f.q}
                </div>
                <div className="text-[0.875rem] leading-[1.85] text-fg2">
                  {f.a}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
