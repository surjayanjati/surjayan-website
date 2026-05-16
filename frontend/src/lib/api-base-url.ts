const DEFAULT_LOCAL_API_URL = "http://localhost:5001";
const PLACEHOLDER_API_HOSTS = new Set(["api.example.com", "example.com"]);
const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "::1"]);

function trimTrailingSlash(value: string) {
  return value.endsWith("/") ? value.slice(0, -1) : value;
}

function isLocalHostname(hostname: string) {
  return LOCAL_HOSTNAMES.has(hostname);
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

function resolveBrowserApiBaseUrl() {
  if (typeof window === "undefined") {
    return API_BASE_URL;
  }

  try {
    const configuredUrl = new URL(API_BASE_URL);
    const currentUrl = new URL(window.location.href);

    if (
      isLocalHostname(configuredUrl.hostname) &&
      !isLocalHostname(currentUrl.hostname)
    ) {
      return `${currentUrl.protocol}//${currentUrl.hostname}:5001`;
    }
  } catch {
    return API_BASE_URL;
  }

  return API_BASE_URL;
}

export function getApiUrl(path: string) {
  const baseUrl = resolveBrowserApiBaseUrl();
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
