import type { NextConfig } from "next";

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

const apiBaseUrl = resolveApiBaseUrl();

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com"
      }
    ]
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiBaseUrl}/api/:path*`
      }
    ];
  }
};

export default nextConfig;
