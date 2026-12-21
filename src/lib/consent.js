import { useSyncExternalStore } from "react";

const KEY = "unicorn-cookie-consent";
const YEAR = 365 * 24 * 60 * 60 * 1000; // your policy says 12 months
export const OPEN_EVENT = "open-cookie-settings";

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && Date.now() - saved.savedAt < YEAR ? saved : null;
  } catch {
    return null;
  }
}

let current = load();
const listeners = new Set();

const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export const useConsent = () => useSyncExternalStore(subscribe, () => current);
export const openCookieSettings = () =>
  window.dispatchEvent(new Event(OPEN_EVENT));

export function saveConsent(choices) {
  const withdrawn = ["analytics", "marketing"].some(
    (k) => current?.[k] && !choices[k],
  );
  current = { ...choices, savedAt: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // storage blocked: the choice lasts for this visit only
  }
  listeners.forEach((fn) => fn());

  if (withdrawn) {
    // remove tracking cookies, then reload so loaded scripts stop
    document.cookie.split(";").forEach((c) => {
      const name = c.split("=")[0].trim();
      if (!/^(_ga|_gid|_gcl|_fbp)/.test(name)) return;
      const root = location.hostname.split(".").slice(-2).join(".");
      ["", `;domain=.${root}`].forEach((domain) => {
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${domain}`;
      });
    });
    location.reload();
  }
}
