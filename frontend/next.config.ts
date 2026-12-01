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

const s3PublicUrl =
  process.env.NEXT_PUBLIC_S3_PUBLIC_URL ||
  process.env.S3_PUBLIC_URL ||
  process.env.NEXT_PUBLIC_R2_PUBLIC_URL ||
  process.env.R2_PUBLIC_URL ||
  "";

const remotePatterns = [
  {
    protocol: "https" as const,
    hostname: "res.cloudinary.com"
  },
  {
    protocol: "https" as const,
    hostname: "*.r2.dev"
  },
  {
    protocol: "https" as const,
    hostname: "*.supabase.co"
  }
];

if (s3PublicUrl) {
  try {
    const hostname = new URL(s3PublicUrl).hostname;
    if (hostname && hostname !== "*.r2.dev" && hostname !== "*.supabase.co") {
      remotePatterns.push({
        protocol: "https" as const,
        hostname
      });
    }
  } catch {}
}

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    unoptimized: true,
    remotePatterns,
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment"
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
