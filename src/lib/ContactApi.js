/**
 * Replaces js/api.js (UnicornAPI.sendContact) and js/consent.js (UnicornConsent.record).
 * I did not have those two files, so these are placeholders — point them at your real endpoints
 * or paste your original api.js / consent.js and I will port them exactly.
 */

import { supabase } from "./supabase";

async function save(table, data) {
  const { error } = await supabase.from(table).insert({ data });
  if (error) throw error;
}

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
export function recordConsent(data) {
  return save("consents", data);
}

export function sendContact(data) {
  return save("contact_enquiries", data);
}

/**
 * Replaces UnicornAPI.submitGrievance.
 * Expected response: { ticket_no, ack_due, resolve_by }  (dates as ISO strings)
 */
export function submitGrievance(data) {
  return post("/grievance", data);
}

export function sendWedding(data) {
  return save("wedding_enquiries", data);
}

export async function getJobs() {
  const { data, error } = await supabase
    .from("job_openings")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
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
