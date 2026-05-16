const DEFAULT_LOCAL_API_URL = "http://localhost:5001";
const PLACEHOLDER_API_HOSTS = new Set(["api.example.com", "example.com"]);

function trimTrailingSlash(value: string) {
  return value.endsWith("/") ? value.slice(0, -1) : value;
}

function resolveApiBaseUrl() {
  const configuredUrl = trimTrailingSlash(process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "");

  if (!configuredUrl) {
    return DEFAULT_LOCAL_API_URL;
  }

  try {
    const parsedUrl = new URL(configuredUrl);

    if (PLACEHOLDER_API_HOSTS.has(parsedUrl.hostname)) {
      return DEFAULT_LOCAL_API_URL;
    }
  } catch {
    return DEFAULT_LOCAL_API_URL;
  }

  return configuredUrl;
}

export const API_BASE_URL = resolveApiBaseUrl();

function normalizeApiPath(path: string) {
  return path.startsWith("/") ? path : `/${path}`;
}

export function getServerApiUrl(path: string) {
  return `${API_BASE_URL}${normalizeApiPath(path)}`;
}

export function getApiUrl(path: string) {
  const normalizedPath = normalizeApiPath(path);

  // Browser requests stay on the current origin and rely on a Next.js rewrite
  // so the client does not need to know which backend host or port is active.
  if (typeof window !== "undefined") {
    return normalizedPath;
  }

  return getServerApiUrl(normalizedPath);
}
