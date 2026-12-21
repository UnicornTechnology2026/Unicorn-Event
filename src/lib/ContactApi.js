/**
 * Replaces js/api.js (UnicornAPI.sendContact) and js/consent.js (UnicornConsent.record).
 * I did not have those two files, so these are placeholders — point them at your real endpoints
 * or paste your original api.js / consent.js and I will port them exactly.
 */

const BASE_URL = import.meta.env.VITE_API_URL ?? "/api";

async function post(path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(msg || `Request failed (${res.status})`);
  }
  return res.json().catch(() => ({}));
}

/** entries: [{ type, granted, text }] — one per consent checkbox */
export function recordConsent({ email, phone, source, entries }) {
  return post("/consent", { email, phone, source, entries });
}

export function sendContact(data) {
  return post("/contact", data);
}

/**
 * Replaces UnicornAPI.submitGrievance.
 * Expected response: { ticket_no, ack_due, resolve_by }  (dates as ISO strings)
 */
export function submitGrievance(data) {
  return post("/grievance", data);
}

export function sendWedding(data) {
  return post("/wedding", data);
}

export async function getJobs() {
  const res = await fetch(`${BASE_URL}/jobs`);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

export async function getConsentStatus(token) {
  const res = await fetch(
    `${BASE_URL}/consent/status?t=${encodeURIComponent(token)}`,
  );
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

export function updateConsent(data) {
  return post("/consent/update", data);
}
