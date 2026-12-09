// localStorage that never throws (private browsing, storage turned off).
export function readStore(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
export function writeStore(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* not saved: the question is asked again on the next visit */
  }
}
