import { useSyncExternalStore } from "react";

// A very small shared store for things several unrelated components need to know:
//   ready       the loading screen has finished (or was skipped)
//   cleared     the first-visit disclaimer has been agreed to (or was agreed on an earlier visit)
//   healthBusy  the visitor is part-way through the business health check
//   prefill     what to put in the enquiry form: { need, details, source }
// Nothing here is saved anywhere; it lives only while the page is open.
let state = { ready: false, cleared: false, healthBusy: false, prefill: null };
const listeners = new Set();

function set(patch) {
  state = { ...state, ...patch };
  listeners.forEach((fn) => fn());
}
const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export const getAppState = () => state;
export const useAppState = () => useSyncExternalStore(subscribe, getAppState);

export const markReady = () => !state.ready && set({ ready: true });
export const markCleared = () => !state.cleared && set({ cleared: true });
export const setHealthBusy = (healthBusy) => state.healthBusy !== healthBusy && set({ healthBusy });
export const setPrefill = (prefill) => set({ prefill });
export const clearPrefill = () => state.prefill && set({ prefill: null });
