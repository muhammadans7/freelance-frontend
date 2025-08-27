const ACCESS_KEY = "accessToken";
const REFRESH_KEY = "refreshToken";

let accessToken = null;
let refreshToken = null;

function normalizeToken(val) {
  if (!val && val !== "") return null;
  let s = val;
  if (typeof s !== "string") {
    try {
      s = String(s);
    } catch (e) {
      return null;
    }
  }
  s = s.trim();
  if (
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    s = s.slice(1, -1);
  }
  return s || null;
}

if (typeof window !== "undefined") {
  try {
    accessToken = normalizeToken(localStorage.getItem(ACCESS_KEY) || null);
    refreshToken = normalizeToken(localStorage.getItem(REFRESH_KEY) || null);
  } catch (e) {
    accessToken = null;
    refreshToken = null;
  }
}

const listeners = new Set();

export function getToken() {
  return accessToken;
}

export function setToken(t, { persist = true } = {}) {
  accessToken = normalizeToken(t);
  if (typeof window !== "undefined") {
    try {
      if (persist && accessToken) {
        localStorage.setItem(ACCESS_KEY, accessToken);
      } else {
        localStorage.removeItem(ACCESS_KEY);
      }
    } catch (e) {}
  }
  listeners.forEach((fn) => {
    try {
      fn(accessToken);
    } catch (e) {}
  });
}

export function clearToken() {
  accessToken = null;
  refreshToken = null;
  try {
    if (typeof window !== "undefined") {
      localStorage.removeItem(ACCESS_KEY);
      localStorage.removeItem(REFRESH_KEY);
    }
  } catch (e) {}
  listeners.forEach((fn) => {
    try {
      fn(accessToken);
    } catch (e) {}
  });
}

export function getRefreshToken() {
  return refreshToken;
}

export function setRefreshToken(t, { persist = true } = {}) {
  refreshToken = normalizeToken(t);
  if (typeof window !== "undefined") {
    try {
      if (persist && refreshToken) {
        localStorage.setItem(REFRESH_KEY, refreshToken);
      } else {
        localStorage.removeItem(REFRESH_KEY);
      }
    } catch (e) {}
  }
  listeners.forEach((fn) => {
    try {
      fn(accessToken);
    } catch (e) {}
  });
}

export function clearRefreshToken() {
  refreshToken = null;
  try {
    if (typeof window !== "undefined") localStorage.removeItem(REFRESH_KEY);
  } catch (e) {}
  listeners.forEach((fn) => {
    try {
      fn(accessToken);
    } catch (e) {}
  });
}

export function clearAllTokens() {
  accessToken = null;
  refreshToken = null;
  try {
    if (typeof window !== "undefined") {
      localStorage.removeItem(ACCESS_KEY);
      localStorage.removeItem(REFRESH_KEY);
    }
  } catch (e) {}
  listeners.forEach((fn) => {
    try {
      fn(null);
    } catch (e) {}
  });
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === ACCESS_KEY) {
      const newVal = (() => {
        try {
          return normalizeToken(localStorage.getItem(ACCESS_KEY));
        } catch (err) {
          return null;
        }
      })();
      accessToken = newVal;
      listeners.forEach((fn) => {
        try {
          fn(accessToken);
        } catch (err) {}
      });
    }
    if (e.key === REFRESH_KEY) {
      const newVal = (() => {
        try {
          return normalizeToken(localStorage.getItem(REFRESH_KEY));
        } catch (err) {
          return null;
        }
      })();
      refreshToken = newVal;
      listeners.forEach((fn) => {
        try {
          fn(accessToken);
        } catch (err) {}
      });
    }
  });
}

export default {
  getToken,
  setToken,
  clearToken,
  getRefreshToken,
  setRefreshToken,
  clearRefreshToken,
  clearAllTokens,
  subscribe,
};
