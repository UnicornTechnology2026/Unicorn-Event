import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { typeMap } from "./CareersPage";

const input =
  "w-full rounded border border-white/15 bg-white/5 px-3 py-2 text-sm text-white";
const btn =
  "rounded bg-[#d4a017] px-4 py-2 text-sm font-semibold text-black disabled:opacity-50";
const card = "rounded-lg border border-white/10 bg-white/5 p-4";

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

  return (
    <div className="grid gap-4">
      {fields && (
        <form onSubmit={save} className={`${card} grid gap-3 sm:grid-cols-2`}>
          {fields.map(([k, label, kind]) => (
            <label key={k} className="grid gap-1 text-xs text-white/70">
              {label}
              {Array.isArray(kind) ? (
                <select
                  className={input}
                  value={form[k] ?? ""}
                  onChange={(e) => set(k, e.target.value)}
                >
                  <option value="" className="text-black">
                    Select…
                  </option>
                  {kind.map(([v, t]) => (
                    <option key={v} value={v} className="text-black">
                      {t}
                    </option>
                  ))}
                </select>
              ) : kind === "area" ? (
                <textarea
                  rows={3}
                  className={input}
                  value={form[k] ?? ""}
                  onChange={(e) => set(k, e.target.value)}
                />
              ) : kind === "check" ? (
                <input
                  type="checkbox"
                  className="size-5"
                  checked={!!form[k]}
                  onChange={(e) => set(k, e.target.checked)}
                />
              ) : kind === "image" ? (
                <input
                  type="file"
                  accept="image/*"
                  className={input}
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
              {busy ? "Saving…" : form.id ? "Update" : "Add"}
            </button>
            {form.id && (
              <button type="button" onClick={() => setForm({})}>
                Cancel
              </button>
            )}
          </div>
        </form>
      )}
      {msg && <p className="text-sm text-white/60">{msg}</p>}
      {rows.map((r) => (
        <article
          key={r.id}
          className={`${card} flex flex-wrap items-start gap-4`}
        >
          {(r.src || r.image) && (
            <img
              src={r.src || r.image}
              alt=""
              className="size-20 rounded object-cover"
            />
          )}
          <div className="min-w-0 flex-1 text-sm wrap-break-words">
            {r.data ? (
              Object.entries(r.data).map(([k, v]) => (
                <p key={k}>
                  <span className="capitalize text-[#d4a017]">
                    {k.replaceAll("_", " ")}:
                  </span>{" "}
                  {String(v)}
                </p>
              ))
            ) : (
              <p>
                <b>{r.title || r.name || r.category}</b>{" "}
                {r.dept || r.role || r.alt}
              </p>
            )}
            <p className="text-xs text-white/40">
              {new Date(r.created_at).toLocaleString("en-IN")}
            </p>
          </div>
          {fields && (
            <button
              onClick={() => setForm({ ...r, skills: r.skills?.join(", ") })}
              className="text-sm text-[#d4a017]"
            >
              Edit
            </button>
          )}
          <button
            onClick={() => confirm("Delete this entry?") && remove(r.id)}
            className="text-sm text-red-400"
          >
            Delete
          </button>
        </article>
      ))}
    </div>
  );
}

export default function AdminPage() {
  const [ok, setOk] = useState(false);
  const [tab, setTab] = useState("job_openings");
  const [error, setError] = useState("");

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
      <section className="flex min-h-screen items-center justify-center bg-[#0f1115] px-5 text-white">
        <form onSubmit={login} className={`${card} grid w-full max-w-sm gap-3`}>
          <h1 className="text-xl font-bold">Admin Login</h1>
          <input
            name="email"
            type="email"
            required
            placeholder="Email"
            className={input}
          />
          <input
            name="password"
            type="password"
            required
            placeholder="Password"
            className={input}
          />
          <button className={btn}>Sign in</button>
          {error && <p className="text-sm text-red-400">{error}</p>}
        </form>
      </section>
    );

  return (
    <section className="min-h-screen bg-[#0f1115] px-4 py-8 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex justify-between">
          <h1 className="text-2xl font-bold">Unicorn Events Admin</h1>
          <button
            onClick={async () => {
              await supabase.auth.signOut();
              setOk(false);
            }}
          >
            Log out
          </button>
        </div>
        <nav className="mb-6 flex flex-wrap gap-2">
          {Object.entries(TABS).map(([k, t]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={
                tab === k
                  ? btn
                  : "rounded border border-white/15 px-4 py-2 text-sm"
              }
            >
              {t.label}
            </button>
          ))}
        </nav>
        <Panel key={tab} table={tab} />
      </div>
    </section>
  );
}
