import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const F = ({ children }) => (
  <mark className="rounded-xs bg-gold/18 px-1 text-gold">{children}</mark>
);
const Mail = ({ to = "support@unicornevent.com" }) => (
  <a href={`mailto:${to}`}>{to}</a>
);

const sections = [
  [
    "Who we are & acceptance",
    "1. Who we are & acceptance",
    <>
      <p>
        These Terms &amp; Conditions (“Terms”) apply to your use of this website
        and to any services supplied by{" "}
        <strong>Unicorn Event Management &amp; Marketing Pvt. Ltd.</strong>{" "}
        (“Unicorn Events”, “we”, “us”), registered office 382, Near Trikoni
        Garden, Shankar Nagar, Nagpur, Maharashtra – 440010, India.
      </p>
      <p>
        By using this website, submitting an enquiry, or confirming a booking,
        you agree to these Terms. If you do not agree, please do not use the
        website or book our services.
      </p>
      <p>
        If you sign a quotation or event agreement with us, that document and
        these Terms together form your contract. If they conflict, the signed
        document prevails.
      </p>
    </>,
  ],
  [
    "Our services",
    "2. Our services",
    <>
      <p>
        We plan and produce corporate events, brand activations, branding and
        collateral, weddings and social events, artist and talent management,
        and virtual or hybrid events.
      </p>
      <p>
        Information on this website is general and is not an offer. A booking is
        confirmed only when (a) we issue a written quotation, (b) you accept it
        in writing, and (c) we receive the advance payment. Until then, no date
        or resource is reserved for you.
      </p>
    </>,
  ],
  [
    "Pricing & taxes",
    "3. Pricing & taxes",
    <ul>
      <li>
        All prices are in Indian Rupees (INR) and exclude GST and other
        applicable taxes unless the quotation says otherwise.
      </li>
      <li>
        A quotation is valid for <F>[15]</F> days from its date.
      </li>
      <li>
        Quotations are based on your brief. If the guest count, venue, date,
        duration, design or other scope changes, the price may change. We will
        confirm any change in writing before we proceed.
      </li>
      <li>
        Third-party costs (venues, artists, licences, permits, travel) are
        either included in the quotation or billed at actual cost with your
        prior approval. Items marked “estimate” may vary.
      </li>
    </ul>,
  ],
  [
    "Payment",
    "4. Payment",
    <ul>
      <li>
        <strong>Advance:</strong> <F>[50]%</F> of the contract value is payable
        to confirm your booking. Further instalments follow the quotation. The
        balance is due in full <F>[7]</F> days before the event unless we agree
        otherwise in writing.
      </li>
      <li>
        <strong>How to pay:</strong> bank transfer (NEFT/RTGS/IMPS), UPI, or
        cheque / demand draft, as shown on our invoice. Please pay only to the
        account details printed on our official invoice, and confirm any change
        of bank details by phone with us before paying.
      </li>
      <li>
        <strong>Invoices:</strong> we issue a GST invoice for every payment
        received.
      </li>
      <li>
        <strong>Late payment:</strong> overdue amounts carry interest at{" "}
        <F>[1.5]%</F> per month, and we may pause work or services until the
        amount is paid.
      </li>
      <li>
        <strong>Invoice queries:</strong> tell us within <F>[7]</F> days of the
        invoice and pay the undisputed part meanwhile.
      </li>
    </ul>,
  ],
  [
    "Cancellation & refunds",
    "5. Cancellation, postponement & refunds",
    <>
      <h3>If you cancel</h3>
      <p>
        Please give notice in writing to <Mail />. The cancellation charge
        depends on how far ahead of the event date we receive your notice:
      </p>
      <div className="my-3.5 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[0.85rem] text-fg2">
          <thead>
            <tr>
              {[
                "Notice before event date",
                "Cancellation charge (% of contract value)",
              ].map((h) => (
                <th
                  key={h}
                  className="border border-line bg-bg2 px-3.5 py-2.75 font-semibold text-gold"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["More than 60 days", "[10]%"],
              ["30 to 60 days", "[30]%"],
              ["15 to 29 days", "[60]%"],
              ["Less than 15 days", "[100]%"],
            ].map(([a, b]) => (
              <tr key={a}>
                <td className="border border-line px-3.5 py-2.75">{a}</td>
                <td className="border border-line px-3.5 py-2.75">
                  <F>{b}</F>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[0.8rem]! text-fg2!">
        Amounts you have already paid are adjusted against the charge and any
        balance is refunded. If third-party costs we have committed and cannot
        recover are higher than the percentage above, those costs are payable
        instead.
      </p>
      <h3>Postponement</h3>
      <p>
        You may move your event once, without our fee, if you tell us at least{" "}
        <F>[30]</F> days before the event and the new date is within <F>[6]</F>{" "}
        months, subject to availability. Any charges that venues, artists or
        vendors make for the change are passed on to you. Otherwise the request
        is treated as a cancellation.
      </p>
      <h3>If we cancel</h3>
      <p>
        If we cancel for a reason within our control, we will refund everything
        you paid for the cancelled services (or offer an alternative if you
        prefer).
      </p>
      <h3>Refunds</h3>
      <ul>
        <li>
          Refunds are made to the account or method you paid from within{" "}
          <F>[15]</F> working days of the cancellation being confirmed.
        </li>
        <li>
          Custom-made or printed items already produced, and fees already paid
          to artists, venues or authorities that cannot be recovered, are not
          refundable.
        </li>
        <li>
          If an artist becomes unavailable, we will offer a substitute of
          comparable standing or refund that artist’s fee.
        </li>
      </ul>
    </>,
  ],
  [
    "Your responsibilities",
    "6. Your responsibilities",
    <ul>
      <li>
        Give us accurate and complete information, and timely approvals. Delays
        can affect delivery and cost.
      </li>
      <li>
        Unless our quotation says we obtain them, you are responsible for
        permissions from the police and local authorities, and for music and
        performance licences (such as IPRS and PPL) for your event.
      </li>
      <li>
        Provide access to the venue, power and a safe place to work as agreed.
      </li>
      <li>
        Tell us in advance about special needs (accessibility, dietary, cultural
        or religious requirements).
      </li>
      <li>
        You are responsible for your guests’ conduct and for the safety of
        personal belongings.
      </li>
      <li>
        Anything you give us (logos, music, images, scripts) must not infringe
        anyone else’s rights.
      </li>
    </ul>,
  ],
  [
    "Vendors, venues & artists",
    "7. Vendors, venues & artists",
    <p>
      We choose, coordinate and manage venues, vendors, technicians and artists
      with care. They are independent businesses and their own terms and venue
      rules also apply. If a supplier becomes unavailable, we may substitute one
      of equal or better quality, and will tell you promptly.
    </p>,
  ],
  [
    "Force majeure",
    "8. Force majeure",
    <p>
      Neither of us is responsible for failure or delay caused by events beyond
      reasonable control, such as natural disasters, severe weather, fire,
      epidemics, government orders or restrictions, riots, strikes, power or
      network failure, or security threats. If this happens we will work with
      you to reschedule or adjust the event. If the event cannot go ahead, we
      will refund what you have paid, less the costs we have already incurred
      and cannot recover.
    </p>,
  ],
  [
    "Limits of liability",
    "9. Limits of liability",
    <ul>
      <li>We will perform our services with reasonable skill and care.</li>
      <li>
        To the extent the law allows, we are not liable for indirect or
        consequential loss, including loss of profit, revenue, goodwill or
        business opportunity.
      </li>
      <li>
        Our total liability for any claim connected with a booking is limited to
        the amount you paid us for the affected service.
      </li>
      <li>
        We are not liable for the acts of guests or third parties, loss of
        personal belongings, weather at outdoor events (we will suggest
        contingency plans), failure of venues, utilities or platforms outside
        our control, or delays caused by late information or approvals from you.
      </li>
      <li>
        Nothing in these Terms limits liability that cannot be limited by law
        (including fraud, wilful misconduct, or death or personal injury caused
        by negligence), or your rights as a consumer.
      </li>
      <li>
        We recommend event cancellation and liability insurance for high-value
        events.
      </li>
      <li>
        This website is provided “as is”. Information and images are indicative
        and may contain errors.
      </li>
    </ul>,
  ],
  [
    "Intellectual property",
    "10. Intellectual property & photography",
    <ul>
      <li>
        Our concepts, designs, layouts, proposals and collateral remain ours
        until paid for in full. Once paid, you may use the deliverables for your
        event and its publicity. Proposals shared at pitch stage may not be
        copied or given to others.
      </li>
      <li>
        You keep ownership of materials you give us and allow us to use them to
        deliver your event.
      </li>
      <li>
        We may photograph or film events for our portfolio, website and social
        media. For weddings and private events, tell us in writing before the
        event if you do not want this, and we will respect it.
      </li>
    </ul>,
  ],
  [
    "Website use & content you send us",
    "11. Website use & content you send us",
    <>
      <p>
        This applies to everything you send us through our forms, email or
        social pages, including enquiry messages, files and job applications,
        and any reviews, comments or listings if we introduce them.
      </p>
      <h3>User rules</h3>
      <ul>
        <li>
          Be truthful, and only share content you have the right to share.
        </li>
        <li>
          Do not send or post anything unlawful, defamatory, obscene, hateful or
          harassing, or that infringes someone else’s intellectual property or
          privacy. Do not share another person’s personal data without their
          consent.
        </li>
        <li>
          Do not send spam, fake enquiries or applications, or malicious code,
          and do not impersonate anyone.
        </li>
        <li>
          Do not scrape, overload or attempt to gain unauthorised access to the
          website or its admin areas.
        </li>
      </ul>
      <h3>What we may do</h3>
      <p>
        We may refuse, remove or block content or users that break these rules,
        and may report unlawful activity to the authorities. You keep ownership
        of what you send; you allow us to use it only to reply to you, deliver
        services and run our business. We do not publish your enquiries, and we
        display a review or testimonial only with your permission.
      </p>
      <h3>Reporting content &amp; complaints</h3>
      <p>
        If you think content on our website or pages is unlawful or infringes
        your rights, or you are unhappy with how we handled something you sent
        us, contact our Grievance Officer or{" "}
        <Link to="/grievance">raise a complaint online</Link>. You will receive
        a ticket number and we will acknowledge within 48 hours. We resolve
        complaints within 1 month, and complaints about personal data within 90
        days at the latest. We will tell you the outcome and, where appropriate,
        remove the content.
      </p>
    </>,
  ],
  [
    "Privacy & cookies",
    "12. Privacy & cookies",
    <p>
      How we use your personal data, and which cookies and tracking tools we
      use, is explained in our <Link to="/privacy-policy">Privacy Policy</Link>.
      You can change your cookie choices at any time through{" "}
      <a href="#cookie-settings">Cookie settings</a>.
    </p>,
  ],
  [
    "Complaints & disputes",
    "13. Complaints & dispute resolution",
    <>
      <ol>
        <li>
          <strong>Raise it with us.</strong> Use our{" "}
          <Link to="/grievance">complaints page</Link> or email the Grievance
          Officer. We acknowledge within 48 hours and resolve within 1 month
          (personal-data complaints: 90 days at the latest).
        </li>
        <li>
          <strong>Escalate.</strong> If you are not satisfied, ask in writing
          for a review by a director. We reply within <F>[15]</F> days.
        </li>
        <li>
          <strong>Settle amicably.</strong> Both sides will try in good faith to
          settle any dispute within <F>[30]</F> days of written notice of it.
        </li>
        <li>
          <strong>Arbitration.</strong> A dispute not settled that way is
          finally resolved by arbitration under the Arbitration and Conciliation
          Act, 1996, before a sole arbitrator appointed by mutual consent (or by
          the court if we cannot agree). The seat and venue are{" "}
          <strong>Nagpur</strong>, the language is English, and the award is
          final and binding.
        </li>
      </ol>
      <p>
        <strong>Consumers:</strong> if you are a consumer under the Consumer
        Protection Act, 2019, nothing here limits your right to approach a
        Consumer Disputes Redressal Commission or any other statutory forum
        instead of arbitration. For personal-data concerns you may also approach
        the Data Protection Board of India after using our grievance process.
      </p>
    </>,
  ],
  [
    "Governing law & courts",
    "14. Governing law & courts",
    <p>
      These Terms and any contract with us are governed by the laws of India.
      Subject to the arbitration clause above and your statutory consumer
      rights, the courts at <strong>Nagpur, Maharashtra</strong> have exclusive
      jurisdiction.
    </p>,
  ],
  [
    "Changes & general terms",
    "15. Changes & general terms",
    <ul>
      <li>
        We may update these Terms. The “last updated” date shows the latest
        version. The Terms in force when you confirmed a booking apply to that
        booking.
      </li>
      <li>
        These Terms, together with any signed quotation or agreement, are the
        whole agreement between us on their subject.
      </li>
      <li>
        If any part is found unenforceable, the rest stays in force. A delay in
        enforcing a right is not a waiver of it.
      </li>
      <li>
        You may not transfer your booking or rights to someone else without our
        written consent.
      </li>
      <li>
        Notices to us go to <Mail /> or our registered office. Notices to you go
        to the email address or address you gave us.
      </li>
    </ul>,
  ],
  [
    "Contact",
    "16. Contact",
    <>
      <p>
        <strong>Grievance Officer:</strong> Narendra Atkare, <F>Director</F>
        <br />
        Email: <Mail to="narendra@unicornevent.com" />
        <br />
        Phone: <a href="tel:+919921224567">+91-9921224567</a>
      </p>
      <p>
        Unicorn Event Management &amp; Marketing Pvt. Ltd.
        <br />
        382, Near Trikoni Garden, Shankar Nagar, Nagpur, Maharashtra – 440010
        <br />
        CIN: <F>[CIN]</F> &nbsp;|&nbsp; GSTIN: <F>[GSTIN]</F>
      </p>
    </>,
  ],
];

const prose =
  "text-[0.92rem] leading-[1.8] text-fg/80 [&_a]:text-gold [&_a]:underline [&_h3]:mb-2 [&_h3]:mt-5.5 [&_h3]:text-[0.78rem] [&_h3]:uppercase [&_h3]:tracking-[0.12em] [&_h3]:text-gold [&_li]:mb-2 [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:pl-5.5 [&_p]:mb-3 [&_strong]:font-semibold [&_strong]:text-fg [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-5.5";

export default function TermsPage() {
  return (
    <>
      <header className="bg-[linear-gradient(135deg,#0d1117,#121b2e_50%,#0d1117)] px-5 pb-10 pt-32.5 text-center min-[901px]:pb-14 min-[901px]:pt-40">
        <div className="mb-5 text-[0.62rem] uppercase tracking-[0.15em] text-fg2">
          <Link to="/" className="text-gold">
            Home
          </Link>
          &nbsp;/&nbsp;Terms &amp; Conditions
        </div>
        <h1 className="mb-3 font-serif text-[clamp(2rem,5vw,3.2rem)] font-semibold">
          Terms &amp; <em className="text-gold">Conditions</em>
        </h1>
        <p className="text-[0.85rem] text-fg2">
          Last updated: <time dateTime="2026-10-28">28 October 2026</time>
        </p>
      </header>

      <div className="mx-auto grid max-w-275 items-start gap-8 px-5 pb-18 pt-10 min-[901px]:grid-cols-[250px_1fr] min-[901px]:gap-14 min-[901px]:pb-24 min-[901px]:pt-14">
        <nav
          aria-label="Contents"
          className="flex flex-col border-b border-line pb-5 min-[901px]:sticky min-[901px]:top-27.5 min-[901px]:border-b-0 min-[901px]:border-r min-[901px]:pr-4"
        >
          <span className="mb-2.5 text-[0.62rem] uppercase tracking-[0.2em] text-gold">
            Contents
          </span>
          {sections.map(([short], i) => (
            <a
              key={short}
              href={`#tc-${i + 1}`}
              className="py-1.5 text-[0.8rem] text-fg2 hover:text-gold"
            >
              {i + 1}. {short}
            </a>
          ))}
        </nav>

        <article className="max-w-190">
          {sections.map(([short, title, body], i) => (
            <section
              key={short}
              id={`tc-${i + 1}`}
              className={`mb-11 scroll-mt-27.5 ${prose}`}
            >
              <h2 className="mb-3.5 border-b border-line pb-2.5 font-serif text-[1.45rem] font-semibold text-fg">
                {title}
              </h2>
              {body}
            </section>
          ))}
        </article>
      </div>

      <Footer />
    </>
  );
}
