// Use <em> inside children for the gold italic word, e.g. Our <em>Expertise</em>
export default function SectionHeading({ eyebrow, children, desc }) {
  return (
    <div className="reveal">
      <span className="flex items-baseline gap-3.5 text-xs font-medium uppercase tracking-[4px] text-[#d4a017] before:block before:h-px before:w-8.75 before:bg-[#d4a017] before:content-['']">
        {eyebrow}
      </span>
      <h2 className="mb-5 mt-3 font-serif text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.15] [&_em]:italic [&_em]:text-gold">
        {children}
      </h2>
      {desc && (
        <p className="max-w-140 text-[0.95rem] leading-[1.85] text-fg2">
          {desc}
        </p>
      )}
    </div>
  );
}
