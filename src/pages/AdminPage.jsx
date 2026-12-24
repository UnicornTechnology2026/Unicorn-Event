import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { typeMap } from "./CareersPage";

const input =
  "w-full rounded-md border border-white/10 bg-[#0f1115] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#d4a017] focus:ring-2 focus:ring-[#d4a017]/30";
const btn =
  "rounded-md bg-[#d4a017] px-5 py-2.5 text-sm font-semibold text-black hover:bg-[#e8b62a] disabled:opacity-50";
const ghost =
  "rounded-md border border-white/15 px-3 py-1.5 text-xs text-white/80 hover:border-[#d4a017]";
const card = "rounded-xl border border-white/10 bg-[#171a21]";

// [column, label, kind, required]
const TABS = {
  job_openings: {
    label: "Careers",
    fields: [
      ["title", "Job title", "text", true],
      ["dept", "Department", "text", true],
      ["type", "Job type", Object.entries(typeMap), true],
      ["location", "Location"],
      ["experience", "Experience"],
      ["salary", "Salary"],
      ["skills", "Skills (comma separated)", "list"],
      ["desc", "Description", "area", true],
      ["urgent", "Urgent", "check"],
    ],
  },
  portfolio_items: {
    label: "Portfolio",
    fields: [
      ["src", "Photo", "image", true],
      [
        "category",
        "Category",
        ["Events", "Branding", "Activation", "Wedding"].map((c) => [c, c]),
        true,
      ],
      ["alt", "Caption"],
    ],
  },
  team_members: {
    label: "Team",
    fields: [
      ["image", "Photo", "image"],
      ["name", "Name", "text", true],
      ["role", "Role", "text", true],
      ["bio", "Description", "area", true],
    ],
  },
  contact_enquiries: { label: "Contact enquiries" },
  wedding_enquiries: { label: "Wedding forms" },
  hero_video: { label: "Hero video" },
};

async function upload(file) {
  const path = `${crypto.randomUUID()}.${file.name.split(".").pop()}`;
  const { error } = await supabase.storage.from("media").upload(path, file);
  if (error) throw error;
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}

function Panel({ table }) {
  const { fields } = TABS[table];
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState("Loading…");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const { data, error } = await supabase
      .from(table)
      .select("*")
      .order("created_at", { ascending: false });
    setRows(data ?? []);
    setMsg(error ? error.message : data.length ? "" : "Nothing here yet.");
  };
  useEffect(() => {
    load();
  }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async (e) => {
    e.preventDefault();
    const el = e.target;
    setBusy(true);
    try {
      const row = {};
      for (const [k, label, kind, required] of fields) {
        let v = form[k];
        if (kind === "image" && v instanceof File) v = await upload(v);
        if (kind === "list")
          v = String(v ?? "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        if (kind === "check") v = !!v;
        if (required && !v) throw new Error(`${label} is required`);
        row[k] = v ?? null;
      }
      const q = supabase.from(table);
      const { error } = form.id
        ? await q.update(row).eq("id", form.id)
        : await q.insert(row);
      if (error) throw error;
      setForm({});
      el.reset();
      await load();
    } catch (err) {
      setMsg(err.message);
    }
    setBusy(false);
  };

  const remove = async (id) => {
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) setMsg(error.message);
    else load();
  };

  const photos = table === "portfolio_items" || table === "team_members";
  const wide = (kind) => kind === "area" || kind === "image" || kind === "list";

  return (
    <div className="grid gap-6">
      {fields && (
        <form
          onSubmit={save}
          className={`${card} grid gap-4 p-6 sm:grid-cols-2`}
        >
          <h3 className="font-serif text-lg sm:col-span-2">
            {form.id ? "Edit entry" : "Add new"}
          </h3>
          {fields.map(([k, label, kind]) => (
            <label
              key={k}
              className={`grid content-start gap-1.5 text-sm text-white/60 ${wide(kind) ? "sm:col-span-2" : ""}`}
            >
              {label}
              {Array.isArray(kind) ? (
                <select
                  className={input}
                  value={form[k] ?? ""}
                  onChange={(e) => set(k, e.target.value)}
                >
                  <option value="">Select…</option>
                  {kind.map(([v, t]) => (
                    <option key={v} value={v}>
                      {t}
                    </option>
                  ))}
                </select>
              ) : kind === "area" ? (
                <textarea
                  rows={4}
                  className={input}
                  value={form[k] ?? ""}
                  onChange={(e) => set(k, e.target.value)}
                />
              ) : kind === "check" ? (
                <input
                  type="checkbox"
                  className="size-5 accent-[#d4a017]"
                  checked={!!form[k]}
                  onChange={(e) => set(k, e.target.checked)}
                />
              ) : kind === "image" ? (
                <input
                  type="file"
                  accept="image/*"
                  className={`${input} border-dashed file:mr-3 file:rounded file:border-0 file:bg-[#d4a017] file:px-3 file:py-1 file:text-black`}
                  onChange={(e) => set(k, e.target.files[0] ?? form[k])}
                />
              ) : (
                <input
                  className={input}
                  value={form[k] ?? ""}
                  onChange={(e) => set(k, e.target.value)}
                />
              )}
            </label>
          ))}
          <div className="flex gap-3 sm:col-span-2">
            <button className={btn} disabled={busy}>
              {busy ? "Saving…" : form.id ? "Save changes" : "Add"}
            </button>
            {form.id && (
              <button
                type="button"
                className={ghost}
                onClick={() => setForm({})}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}
      {msg && (
        <p role="status" className={`${card} p-4 text-sm text-white/70`}>
          {msg}
        </p>
      )}
      <div
        className={
          photos ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-4"
        }
      >
        {rows.map((r) => (
          <article
            key={r.id}
            className={`${card} flex flex-col overflow-hidden`}
          >
            {(r.src || r.image) && (
              <img
                src={r.src || r.image}
                alt=""
                className="aspect-4/3 w-full object-cover object-top"
              />
            )}
            <div className="flex-1 p-4 text-sm wrap-break-words">
              {r.data ? (
                <dl className="grid gap-3 sm:grid-cols-2">
                  {Object.entries(r.data).map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs capitalize text-white/45">
                        {k.replaceAll("_", " ")}
                      </dt>
                      <dd>{String(v)}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <>
                  <h4 className="font-serif text-base">
                    {r.title || r.name || r.category}
                  </h4>
                  <p className="text-[#d4a017]">{r.dept || r.role || r.alt}</p>
                </>
              )}
            </div>
            <div className="flex items-center gap-2 border-t border-white/10 px-4 py-3">
              <span className="mr-auto text-xs text-white/40">
                {new Date(r.created_at).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
              {fields && (
                <button
                  className={ghost}
                  onClick={() => {
                    setForm({ ...r, skills: r.skills?.join(", ") });
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  Edit
                </button>
              )}
              <button
                className={`${ghost} text-red-400`}
                onClick={() => confirm("Delete this entry?") && remove(r.id)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function HeroVideoPanel() {
  const [link, setLink] = useState("");
  const [saved, setSaved] = useState("");
  const [msg, setMsg] = useState("");

  const load = async () => {
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("key", "hero_video");
    if (error) setMsg(error.message);
    const id = data?.[0]?.value ?? "";
    setSaved(id);
    return id;
  };

  useEffect(() => {
    load().then((id) => id && setLink(`https://youtu.be/${id}`));
  }, []);

  const save = async (e) => {
    e.preventDefault();
    const text = link.trim();
    const id =
      text.match(
        /(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/,
      )?.[1] ?? (/^[\w-]{11}$/.test(text) ? text : "");
    if (text && !id) return setMsg("That doesn't look like a YouTube link.");

    const { error } = await supabase
      .from("site_settings")
      .update({ value: id })
      .eq("key", "hero_video");
    if (error) return setMsg(error.message);
    setMsg((await load()) === id ? "Saved." : "Not saved. Check the SQL step.");
  };

  return (
    <form onSubmit={save} className={`${card} grid gap-4 p-6`}>
      <label className="grid gap-1.5 text-sm text-white/60">
        YouTube link (leave empty to remove the video)
        <input
          className={input}
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="https://youtu.be/..."
        />
      </label>
      <button className={`${btn} justify-self-start`}>Save video</button>
      {msg && (
        <p role="status" className="text-sm text-white/70">
          {msg}
        </p>
      )}
      {saved && (
        <img
          src={`https://img.youtube.com/vi/${saved}/hqdefault.jpg`}
          alt="Current video thumbnail"
          className="max-w-xs rounded-lg"
        />
      )}
    </form>
  );
}

export default function AdminPage() {
  const [ok, setOk] = useState(false);
  const [tab, setTab] = useState("job_openings");
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);

  const check = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) return;
    const { data } = await supabase.rpc("is_admin");
    setOk(!!data);
    if (!data) setError("This account is not an admin.");
  };
  useEffect(() => {
    check();
  }, []);

  const login = async (e) => {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.target));
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) return setError(error.message);
    setError("");
    check();
  };

  if (!ok)
    return (
      <section className="grid min-h-screen bg-[#0f1115] text-white scheme-dark md:grid-cols-2">
        <div className="hidden flex-col justify-end border-r-4 border-[#d4a017] bg-[radial-gradient(circle_at_30%_20%,#3a2d0b,#0f1115_65%)] p-14 md:flex">
          <h1 className="font-serif text-6xl font-bold leading-tight">
            Unicorn
            <br />
            Events
          </h1>
          <p className="mt-4 max-w-sm text-white/60">
            Manage job openings, photos, your team and client enquiries.
          </p>
        </div>
        <div className="flex items-center justify-center p-6">
          <form onSubmit={login} className="grid w-full max-w-sm gap-4">
            <h2 className="font-serif text-3xl">Admin sign in</h2>
            <label className="grid gap-1.5 text-sm text-white/60">
              Email
              <input
                name="email"
                type="email"
                autoComplete="username"
                required
                className={input}
              />
            </label>
            <label className="grid gap-1.5 text-sm text-white/60">
              Password
              <input
                name="password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                required
                className={input}
              />
            </label>
            <label className="flex items-center gap-2 text-sm text-white/60">
              <input
                type="checkbox"
                className="accent-[#d4a017]"
                onChange={(e) => setShow(e.target.checked)}
              />
              Show password
            </label>
            <button className={btn}>Sign in</button>
            {error && (
              <p role="alert" className="text-sm text-red-400">
                {error}
              </p>
            )}
          </form>
        </div>
      </section>
    );

  return (
    <div className="min-h-screen bg-[#0f1115] text-white scheme-dark md:flex">
      <aside className="flex flex-col gap-4 border-b border-white/10 bg-[#171a21] p-4 md:sticky md:top-0 md:h-screen md:w-60 md:border-b-0 md:border-r">
        <p className="font-serif text-xl font-bold">Unicorn Events</p>
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {Object.entries(TABS).map(([k, t]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`whitespace-nowrap rounded-md px-3 py-2.5 text-left text-sm ${tab === k ? "bg-[#d4a017] font-semibold text-black" : "text-white/70 hover:bg-white/5"}`}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <div className="flex gap-2 md:mt-auto">
          <a href="/" className={ghost}>
            View website
          </a>
          <button
            className={ghost}
            onClick={async () => {
              await supabase.auth.signOut();
              setOk(false);
            }}
          >
            Log out
          </button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-5 md:p-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 font-serif text-3xl">{TABS[tab].label}</h2>
          {tab === "hero_video" ? (
            <HeroVideoPanel />
          ) : (
            <Panel key={tab} table={tab} />
          )}
        </div>
      </main>
    </div>
  );
}
