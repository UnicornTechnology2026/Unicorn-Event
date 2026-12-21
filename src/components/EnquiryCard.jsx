const HEADER = [
  "first_name",
  "last_name",
  "name",
  "email",
  "phone",
  "mobile",
  "message",
  "special",
];
const label = (k) =>
  k.replaceAll("_", " ").replace(/^./, (c) => c.toUpperCase());

export default function EnquiryCard({ row, onDelete }) {
  const d = row.data;
  const name =
    [d.first_name, d.last_name].filter(Boolean).join(" ") ||
    d.name ||
    "Unnamed";
  const phone = d.phone || d.mobile;
  const note = d.message || d.special;
  const link =
    "rounded-md border border-white/15 px-3 py-2 text-sm hover:border-[#d4a017]";

  return (
    <article className="overflow-hidden rounded-xl border border-white/10 bg-[#171a21]">
      <header className="flex flex-wrap items-center gap-4 border-b border-white/10 p-5">
        <div className="flex size-12 items-center justify-center rounded-full bg-[#d4a017] font-serif text-lg font-bold text-black">
          {name[0].toUpperCase()}
        </div>
        <div className="mr-auto">
          <h3 className="font-serif text-xl">{name}</h3>
          <p className="text-xs text-white/45">
            Received{" "}
            {new Date(row.created_at).toLocaleString("en-IN", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </p>
        </div>
        {phone && (
          <a href={`tel:${phone}`} className={link}>
            {phone}
          </a>
        )}
        {d.email && (
          <a href={`mailto:${d.email}`} className={`${link} break-all`}>
            {d.email}
          </a>
        )}
      </header>

      <dl className="grid gap-5 p-5 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(d)
          .filter(([k]) => !HEADER.includes(k))
          .map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs text-white/45">{label(k)}</dt>
              <dd className="mt-1 text-sm wrap-break-words">
                {v || "Not provided"}
              </dd>
            </div>
          ))}
      </dl>

      {note && note !== "—" && (
        <p className="mx-5 mb-5 whitespace-pre-wrap wrap-break-words rounded-lg border-l-4 border-[#d4a017] bg-[#0f1115] p-4 text-sm">
          {note}
        </p>
      )}

      <footer className="flex justify-end border-t border-white/10 px-5 py-3">
        <button
          onClick={onDelete}
          className="text-sm text-red-400 hover:underline"
        >
          Delete enquiry
        </button>
      </footer>
    </article>
  );
}
