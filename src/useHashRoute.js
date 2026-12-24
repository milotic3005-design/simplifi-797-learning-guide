import { useSyncExternalStore } from "react";

// Addresses look like "#/learn/3" or "#/bud". Anything else (including the
// "#access_token=..." links used by sign-in emails) counts as the home page.
const subscribe = (fn) => {
  window.addEventListener("hashchange", fn);
  return () => window.removeEventListener("hashchange", fn);
};
const read = () => window.location.hash;

export function useHashRoute() {
  const hash = useSyncExternalStore(subscribe, read);
  const [, page = "", item = ""] = hash.startsWith("#/") ? hash.split("/") : [];
  return { page, item };
}
