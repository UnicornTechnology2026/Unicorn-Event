const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export default function Credentials() {
  return (
    <section className="bg-bg px-6 md:px-10">
      <div className="reveal mx-auto max-w-300">
        <div className="flex flex-wrap items-center justify-between gap-10 pb-13 pt-16 md:pt-25">
          {/* Text */}
          <div className="max-w-155">
            <span className="mb-2 flex items-baseline gap-3.5 text-xs font-medium uppercase tracking-[4px] text-[#d4a017] before:block before:h-px before:w-8.75 before:bg-[#d4a017] before:content-['']">
              Company Profile
            </span>
            <h2 className="mb-5 font-serif text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.15]">
              Download <em className="italic text-gold">Company Credentials</em>
            </h2>
            <p className="text-[0.9rem] leading-[1.75] text-fg2">
              Get an in-depth look at Unicorn Events — our legacy, portfolio
              highlights, marquee clients, and capabilities — in one
              comprehensive PDF document.
            </p>

            <div className="mt-4 flex flex-wrap gap-4.5 text-[0.68rem] uppercase tracking-[0.12em] text-fg2">
              <span className="flex items-center gap-1.5">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 text-gold"
                  {...stroke}
                >
                  <path d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                PDF Format
              </span>
              <span className="flex items-center gap-1.5">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 text-gold"
                  {...stroke}
                >
                  <path d="M12 16.5V9.75m0 6.75l-3-3m3 3l3-3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
                </svg>
                Instant Download
              </span>
            </div>
          </div>

          {/* Button */}
          <a
            href="/assets/document/UNICORN_CREDENTIALS.pdf"
            download="Unicorn-Events-Credentials.pdf"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-[3px] bg-gold px-9 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-bg transition hover:bg-gold2 max-[720px]:w-full max-[720px]:justify-center"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              aria-hidden="true"
              {...stroke}
            >
              <path d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 12m0 0l4.5-4.5M12 12V3" />
            </svg>
            Download Credentials
          </a>
        </div>
      </div>
    </section>
  );
}
