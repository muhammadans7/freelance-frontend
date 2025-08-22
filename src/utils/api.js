const API_BASE = import.meta.env.VITE_API_URL || "";

function buildUrl(path) {
  
  if (/^https?:\/\//.test(path)) return path;
  if (import.meta.env.DEV && path.startsWith("/api")) return path;
  if (path.startsWith("/")) return `${API_BASE}${path}`;
  return API_BASE ? `${API_BASE}/${path}` : path;
}

export async function apiFetch(path, options = {}) {
  const url = buildUrl(path);
  const defaultHeaders = { "Content-Type": "application/json" };
  const headers = { ...defaultHeaders, ...(options.headers || {}) };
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
};
