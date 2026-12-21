import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const filters = ["All", "Events", "Branding", "Activation", "Wedding"];

// makes "assets/x.webp" or "./assets/x.webp" work on any route
const toPath = (src) =>
  /^(https?:|\/)/.test(src) ? src : `/${src.replace(/^\.\//, "")}`;

export default function PortfolioPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState("All");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/assets/portfolio-manifest.json", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) => {
        const local = Array.isArray(data) ? data : (data.items ?? []);
        return supabase
          .from("portfolio_items")
          .select("*")
          .order("created_at", { ascending: false })
          .then(({ data: added }) => {
            setItems([...(added ?? []), ...local]);
            setLoading(false);
          });
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        console.error("[Portfolio] Failed to load images:", err);
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const filtered =
    active === "All" ? items : items.filter((i) => i.category === active);
  const message = loading
    ? "Loading portfolio…"
    : !filtered.length
      ? "No items found."
      : null;

  return (
    <>
      <section className="bg-[#0f1115] pb-25 pt-35">
        <div className="mx-auto max-w-300 px-6 md:px-10">
          <div className="mb-12.5 text-center">
            <span className="text-sm uppercase tracking-[3px] text-[#d4a017]">
              Our Work
            </span>
            <h2 className="mt-2.5 font-serif text-[34px] font-semibold text-white md:text-5xl">
              Featured Portfolio
            </h2>
          </div>

          <div className="mb-12.5 flex flex-wrap justify-center gap-3">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={active === f}
                onClick={() => setActive(f)}
                className={`cursor-pointer rounded-btn border border-white/15 px-6 py-3 transition hover:bg-[#d4a017] hover:text-black ${
                  active === f ? "bg-[#d4a017] text-black" : "text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {message ? (
            <p className="py-8 opacity-60">{message}</p>
          ) : (
            <div className="grid grid-cols-1 gap-5 min-[577px]:grid-cols-2 min-[993px]:grid-cols-4">
              {filtered.map((item) => (
                <div
                  key={item.src}
                  className="aspect-4/3 overflow-hidden rounded-btn bg-bg2"
                >
                  <img
                    src={toPath(item.src)}
                    alt={item.alt || item.category}
                    loading="lazy"
                    draggable="false"
                    className="size-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
