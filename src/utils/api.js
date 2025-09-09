const API_BASE = import.meta.env.VITE_API_URL || "";
import tokenStore from "./tokenStore";

function buildUrl(path) {
  if (/^https?:\/\//.test(path)) return path;
  if (import.meta.env.DEV && path.startsWith("/api")) return path;
  if (path.startsWith("/")) return `${API_BASE}${path}`;
  return API_BASE ? `${API_BASE}/${path}` : path;
}

let isRefreshing = false;
let refreshPromise = null;

async function doRefresh() {
  if (isRefreshing) return refreshPromise;
  const refresh = tokenStore.getRefreshToken();
  if (!refresh) throw new Error("no_refresh_token");
  isRefreshing = true;
  refreshPromise = (async () => {
    const url = buildUrl("/api/auth/token/refresh/");
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });
    if (!res.ok) {
      throw res;
    }
    const data = await res.json();
    const newAccess = data.access || (data.tokens && data.tokens.access);
    const newRefresh = data.refresh || (data.tokens && data.tokens.refresh);
    if (newAccess) tokenStore.setToken(newAccess);
    if (newRefresh) tokenStore.setRefreshToken(newRefresh);
    return data;
  })().finally(() => {
    isRefreshing = false;
    refreshPromise = null;
  });
  return refreshPromise;
}

export async function apiFetch(path, options = {}, attemptRefresh = true) {
  const url = buildUrl(path);
  const defaultHeaders = { "Content-Type": "application/json" };
  const authToken = tokenStore.getToken();
  const authHeader = authToken ? { Authorization: `Bearer ${authToken}` } : {};
  const headers = {
    ...defaultHeaders,
    ...authHeader,
    ...(options.headers || {}),
  };
  const opts = { ...options, headers };

  if (
    opts.body &&
    typeof opts.body === "object" &&
    !(opts.body instanceof FormData)
  ) {
    opts.body = JSON.stringify(opts.body);
  }

  const res = await fetch(url, opts);
  const contentType = res.headers.get("content-type") || "";
  let data = null;
  if (contentType.includes("application/json")) {
    data = await res.json();
  } else {
    data = await res.text();
  }

  if (!res.ok) {
    // Don't attempt refresh for login/signup endpoints
    const isAuthEndpoint =
      path.includes("/auth/login") ||
      path.includes("/auth/signup") ||
      path.includes("/verify-otp");

    if (res.status === 401 && attemptRefresh && !isAuthEndpoint) {
      try {
        await doRefresh();
        return apiFetch(path, options, false);
      } catch (refreshErr) {
        try {
          tokenStore.clearToken();
          tokenStore.clearRefreshToken();
        } catch (e) {}
        // Don't automatically redirect - let components handle auth failures
        const err = new Error("Unauthorized");
        err.status = 401;
        err.data = { message: "Unauthorized" };
        throw err;
      }
    }

    const err = new Error(data?.detail || res.statusText);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

// Public API fetch that doesn't send authentication headers
export async function publicApiFetch(path, options = {}) {
  const url = buildUrl(path);
  const defaultHeaders = { "Content-Type": "application/json" };
  const headers = {
    ...defaultHeaders,
    ...(options.headers || {}),
  };
  const opts = { ...options, headers };

  if (
    opts.body &&
    typeof opts.body === "object" &&
    !(opts.body instanceof FormData)
  ) {
    opts.body = JSON.stringify(opts.body);
  }

  const res = await fetch(url, opts);
  const contentType = res.headers.get("content-type") || "";
  let data = null;
  if (contentType.includes("application/json")) {
    data = await res.json();
  } else {
    data = await res.text();
  }

  if (!res.ok) {
    const err = new Error(data?.detail || res.statusText);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

export default {
  buildUrl,
  apiFetch,
  publicApiFetch,
  setToken: tokenStore.setToken,
  getToken: tokenStore.getToken,
  setRefreshToken: tokenStore.setRefreshToken,
  getRefreshToken: tokenStore.getRefreshToken,
  clearToken: tokenStore.clearToken,
};
