import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const Table = ({ head, rows }) => (
  <div className="mb-4 overflow-x-auto">
    <table className="w-full min-w-120 border-collapse text-left text-[0.85rem] text-fg2">
      <thead>
        <tr>
          {head.map((h) => (
            <th
              key={h}
              className="border border-line bg-bg2 px-3.5 py-2.5 font-semibold text-gold"
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, i) => (
              <td
                key={i}
                className="border border-line px-3.5 py-2.5 align-top"
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Purpose = ({ name, children }) => (
  <>
    <strong>{name}</strong> — {children}
  </>
);

const sections = [
  [
    "Data we collect",
    "Data we collect",
    <Table
      head={["Data type", "Examples / how we get it"]}
      rows={[
        [
          "Name",
          "Contact, wedding and careers forms; bride & groom names on the wedding enquiry form",
        ],
        ["Phone number", "Mobile number you enter in our enquiry forms"],
        ["Email address", "Enquiry forms and any email you send us"],
        [
          "Address & location",
          "City, PIN code, event venue / location you share, billing or delivery address for confirmed bookings",
        ],
        [
          "IP address & device data",
          "Collected automatically by our hosting and database providers in server logs (browser type, pages visited, date/time)",
        ],
        [
          "Cookies & similar technologies",
          "Essential cookies / browser storage to keep the site working, analytics or advertising cookies only if enabled, and only with your consent",
        ],
        [
          "Payment information",
          "When you pay online, card / UPI / bank details are entered on our payment gateway’s secure page. We do not store full card numbers, CVV or UPI PINs — we only keep the payment reference, amount and status",
        ],
        [
          "Enquiry details",
          "Event type, date, guest count, budget, preferences and any message you write",
        ],
      ]}
    />,
  ],
  [
    "Why we use it",
    "Why we use your data",
    <Table
      head={["Purpose", "Data used"]}
      rows={[
        [
          <Purpose name="Order & service delivery">
            preparing quotes, confirming bookings, delivering event services,
            materials and invoices
          </Purpose>,
          "Name, phone, email, address, enquiry details, payment reference",
        ],
        [
          <Purpose name="Support">
            replying to enquiries, handling changes, complaints and follow-ups
          </Purpose>,
          "Name, phone, email, enquiry details",
        ],
        [
          <Purpose name="Marketing">
            sharing offers, event ideas and updates, and showing relevant ads.
            Sent only if you agree, and you can stop at any time
          </Purpose>,
          "Name, email, phone, marketing cookies",
        ],
        [
          <Purpose name="Analytics & site improvement">
            understanding how the site is used, fixing errors, preventing misuse
          </Purpose>,
          "IP address, device data, analytics cookies",
        ],
        [
          <Purpose name="Payments & legal compliance">
            processing payments, tax and accounting records, responding to
            lawful requests
          </Purpose>,
          "Name, address, payment reference",
        ],
      ].map((r, i) => Object.assign(r, { key: i }))}
    />,
  ],
  [
    "Retention & sharing",
    "How long we keep it & who we share it with",
    <>
      <h4>Retention</h4>
      <Table
        head={["Data", "Kept for"]}
        rows={[
          [
            "Enquiries that do not become a booking",
            "Up to 24 months after our last contact, then deleted",
          ],
          [
            "Booking, invoice and payment records",
            "Up to 8 years, as required by tax and company law",
          ],
          [
            "Marketing contact details",
            "Until you withdraw consent or ask us to delete them",
          ],
          ["Server logs (IP address, device data)", "Up to 90 days"],
          [
            "Analytics / advertising cookies",
            "Up to 13 months, or until you clear them",
          ],
        ]}
      />
      <h4>Who receives your data</h4>
      <p>
        We do not sell your personal data. We share it only with service
        providers who need it to serve you, under confidentiality and
        data-protection obligations:
      </p>
      <Table
        head={["Recipient", "Why"]}
        rows={[
          ["Payment gateway", "To process payments you make to us"],
          [
            "Courier & logistics partners",
            "To deliver invitations, collateral or event material to your address",
          ],
          [
            "CRM & email tools (including our database host and email delivery provider)",
            "To store enquiries securely and send you confirmations and replies",
          ],
          [
            "Advertising platforms (e.g. Google, Meta)",
            "To measure and show relevant ads — only if you accept marketing cookies",
          ],
          [
            "Venues, vendors & artists",
            "Only the minimum event details needed to deliver your confirmed event",
          ],
          ["Authorities", "Where required by law or a valid legal order"],
        ]}
      />
      <p>
        Our site also loads Google Fonts and an embedded Google Map in the
        footer, Google may receive your IP address when these load.
      </p>
    </>,
  ],
  [
    "Your rights & complaints",
    "Your rights, withdrawing consent & complaints",
    <>
      <h4>Withdraw consent</h4>
      <p>
        You can withdraw your consent at any time, as easily as you gave it —
        email or call us (details below), or use the “unsubscribe” link in any
        marketing message. Withdrawal does not affect processing done before you
        withdrew, and we may keep data we are legally required to retain.
      </p>
      <h4>Your rights</h4>
      <ul>
        <li>
          <strong>Access</strong> — ask for a summary of the personal data we
          hold about you and who it has been shared with.
        </li>
        <li>
          <strong>Correction &amp; update</strong> — ask us to fix or complete
          inaccurate data.
        </li>
        <li>
          <strong>Erasure</strong> — ask us to delete your data when it is no
          longer needed for the purpose it was collected.
        </li>
        <li>
          <strong>Grievance redressal</strong> — raise any concern about how we
          handle your data.
        </li>
        <li>
          <strong>Nominate</strong> — name another person to exercise your
          rights if you die or become unable to.
        </li>
      </ul>
      <h4>How to exercise your rights</h4>
      <p>
        Write to our Grievance Officer, <strong>Narendra Atkare</strong>{" "}
        Director, at{" "}
        <a href="mailto:narendra@unicornevent.com">narendra@unicornevent.com</a>{" "}
        or call <a href="tel:+919921224567">+91-9921224567</a>, or{" "}
        <Link to="/grievance">raise a complaint online</Link> to receive a
        ticket number. Postal address: 382, Trikoni Garden, Shankar Nagar,
        Nagpur, Maharashtra – 440010. We acknowledge every complaint within 48
        hours. Complaints about your personal data are answered within 90 days
        at the latest; complaints about online bookings or payments are resolved
        within 1 month.
      </p>
      <h4>Complain to the Data Protection Board</h4>
      <p>
        If we do not resolve your concern, you may file a complaint with the{" "}
        <strong>Data Protection Board of India</strong> under the DPDP Act,
        2023. Please contact our Grievance Officer first, as the Act expects you
        to use our grievance process before approaching the Board.
      </p>
    </>,
  ],
  [
    "Security",
    "How we keep your data secure",
    <>
      <ul>
        <li>
          All traffic between your browser and our site is encrypted using HTTPS
          / TLS.
        </li>
        <li>
          Enquiry data is stored with a reputable cloud database provider with
          encryption at rest.
        </li>
        <li>
          Access is limited to authorised staff who need it, behind a login.
        </li>
        <li>
          Payments are handled by a PCI-DSS compliant gateway; we never store
          card or UPI credentials.
        </li>
        <li>
          We review who has access and remove it when roles change or people
          leave.
        </li>
        <li>
          If a data breach affects you, we will notify you and the Data
          Protection Board as required by law.
        </li>
      </ul>
      <p>
        Some third-party tools also run on our site; they are listed, with their
        purpose, in section 6.
      </p>
    </>,
  ],
  [
    "Cookies & tracking",
    "Cookies & tracking",
    <>
      <p>
        When you first visit, we ask whether you accept, reject or want to
        choose which optional tools we use.{" "}
        <strong>Nothing optional loads until you agree.</strong> Rejecting is as
        easy as accepting and does not limit your use of the site.
      </p>
      <Table
        head={["Tool / provider", "Why we use it", "Category & when it runs"]}
        rows={[
          [
            "Our own site storage (cookie choice; staff login session)",
            "Remembers your cookie choice for 12 months and keeps authorised staff signed in. We do not use it to track you.",
            "Essential — always on",
          ],
          [
            "Google Analytics 4 (Google)",
            "Shows us which pages are visited and how, so we can improve the site. Sets cookies such as _ga (typically up to 2 years).",
            "Analytics — only if you accept analytics",
          ],
          [
            "Google Ads (Google)",
            "Measures how well our ads work and shows relevant ads. Sets cookies such as _gcl_au (about 90 days).",
            "Marketing — only if you accept marketing",
          ],
          [
            "Meta Pixel (Meta)",
            "Measures our Facebook/Instagram ads and shows relevant ones. Sets _fbp (about 90 days).",
            "Marketing — only if you accept marketing",
          ],
          [
            "Live chat widget ([name of chat provider])",
            "Lets you chat with our team. The provider may receive your IP address and the messages you type.",
            "Embedded content & chat — only if you allow it",
          ],
          [
            "Google Maps (Google)",
            "Shows our office location in the footer. Google may receive your IP address.",
            "Embedded content — only if you allow it",
          ],
          [
            "YouTube (Google)",
            "Plays the video on our home page. YouTube may receive your IP address and set cookies.",
            "Embedded content — only if you allow it",
          ],
        ]}
      />
      <h4>Change your choice</h4>
      <p>
        You can review or change your choice at any time using{" "}
        <a href="#cookie-settings">Cookie settings</a> here or in the footer of
        every page. If you withdraw a choice, we remove those tools' cookies and
        stop them from loading. You can also delete cookies in your browser
        settings.
      </p>
    </>,
  ],
];

const prose =
  "text-[0.92rem] leading-[1.8] text-fg/80 [&_a]:text-gold [&_a]:underline [&_h4]:mb-2 [&_h4]:mt-5 [&_h4]:text-[0.78rem] [&_h4]:uppercase [&_h4]:tracking-[0.12em] [&_h4]:text-gold [&_li]:mb-2 [&_p]:mb-3 [&_strong]:font-semibold [&_strong]:text-fg [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-5.5";

export default function PrivacyPolicyPage() {
  return (
    <>
      <main className="mx-auto max-w-225 px-5 pb-20 pt-32.5 md:pt-40">
        <span className="text-[0.62rem] uppercase tracking-[0.3em] text-gold">
          Your data, your rights
        </span>
        <h1 className="mb-2 mt-3 font-serif text-4xl md:text-5xl">
          Privacy Policy
        </h1>
        <p className="mb-6 text-sm text-fg2">
          Last updated: <time dateTime="2026-10-28">28 October 2026</time>
        </p>
        <p className="mb-6 text-[0.92rem] leading-[1.8] text-fg/80">
          Unicorn Event Marketing &amp; Management Pvt Ltd respects your
          privacy. This policy explains what personal data we collect, why, how
          long we keep it, who we share it with, and how you can control it. It
          is written to align with India’s Digital Personal Data Protection Act,
          2023 (DPDP Act).
        </p>

        <nav
          aria-label="Policy sections"
          className="mb-12 grid gap-2 border border-line bg-bg2 p-5 text-sm sm:grid-cols-2"
        >
          {sections.map(([short], i) => (
            <a
              key={short}
              href={`#pp-s${i + 1}`}
              className="text-fg2 hover:text-gold"
            >
              {i + 1}. {short}
            </a>
          ))}
        </nav>

        {sections.map(([short, title, body], i) => (
          <section
            key={short}
            id={`pp-s${i + 1}`}
            className={`mb-11 scroll-mt-27.5 ${prose}`}
          >
            <h2 className="mb-4 border-b border-line pb-2.5 font-serif text-[1.45rem] font-semibold text-fg">
              {i + 1}. {title}
            </h2>
            {body}
          </section>
        ))}

        <p className="text-sm text-fg2">
          We may update this policy from time to time. The “last updated” date
          above shows when it last changed.
        </p>
      </main>
    </>
  );
}
