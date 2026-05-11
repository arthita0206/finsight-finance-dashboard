export function loadPreference(key, fallback) {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch (error) {
    return fallback;
  }
}

export function savePreference(key, value) {
  window.localStorage.setItem(key, value);
}
