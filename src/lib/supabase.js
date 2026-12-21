// Small Supabase client using fetch, so no package is needed
const URL_ = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const STORE = "ue_admin_session";

const read = () => JSON.parse(localStorage.getItem(STORE) || "null");
const keep = (s) =>
  localStorage.setItem(
    STORE,
    JSON.stringify({ ...s, expires: Date.now() + (s.expires_in - 60) * 1000 }),
  );

async function call(path, { method = "GET", body, headers = {}, token } = {}) {
  try {
    const res = await fetch(URL_ + path, {
      method,
      body,
      headers: {
        apikey: KEY,
        Authorization: `Bearer ${token || KEY}`,
        ...headers,
      },
    });
    const text = await res.text();
    const data = text ? JSON.parse(text) : null;
    if (res.ok) return { data, error: null };
    return {
      data: null,
      error: new Error(
        data?.message ||
          data?.msg ||
          data?.error_description ||
          `Error ${res.status}`,
      ),
    };
  } catch (error) {
    return { data: null, error };
  }
}

const json = (method, value, token) => ({
  method,
  token,
  body: JSON.stringify(value),
  headers: { "Content-Type": "application/json" },
});

async function session() {
  const s = read();
  if (!s || Date.now() < s.expires) return s;
  const { data } = await call(
    "/auth/v1/token?grant_type=refresh_token",
    json("POST", { refresh_token: s.refresh_token }),
  );
  if (data) keep(data);
  else localStorage.removeItem(STORE);
  return read();
}
const token = async () => (await session())?.access_token;

function from(table) {
  const params = new URLSearchParams();
  let method = "GET";
  let row;
  const q = {
    select: () => (params.set("select", "*"), q),
    order: (col, { ascending }) => (
      params.set("order", `${col}.${ascending ? "asc" : "desc"}`),
      q
    ),
    eq: (col, val) => (params.set(col, `eq.${val}`), q),
    insert: (r) => ((method = "POST"), (row = r), q),
    update: (r) => ((method = "PATCH"), (row = r), q),
    delete: () => ((method = "DELETE"), q),
    then: (ok, fail) =>
      token()
        .then((t) =>
          call(
            `/rest/v1/${table}?${params}`,
            row ? json(method, row, t) : { method, token: t },
          ),
        )
        .then(ok, fail),
  };
  return q;
}

export const supabase = {
  from,
  rpc: async (name) =>
    call(`/rest/v1/rpc/${name}`, json("POST", {}, await token())),
  auth: {
    getSession: async () => ({ data: { session: await session() } }),
    signInWithPassword: async (creds) => {
      const { data, error } = await call(
        "/auth/v1/token?grant_type=password",
        json("POST", creds),
      );
      if (data) keep(data);
      return { error };
    },
    signOut: async () => localStorage.removeItem(STORE),
  },
  storage: {
    from: (bucket) => ({
      upload: async (path, file) =>
        call(`/storage/v1/object/${bucket}/${path}`, {
          method: "POST",
          body: file,
          token: await token(),
          headers: { "Content-Type": file.type },
        }),
      getPublicUrl: (path) => ({
        data: {
          publicUrl: `${URL_}/storage/v1/object/public/${bucket}/${path}`,
        },
      }),
    }),
  },
};
