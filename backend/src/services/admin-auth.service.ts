import { createHmac, timingSafeEqual } from "crypto";
import { env } from "../config/env";
import { createHttpError } from "../utils/http-error";

const TOKEN_TTL_MS = 1000 * 60 * 60 * 12;

interface AdminTokenPayload {
  email: string;
  exp: number;
}

function sign(value: string) {
  return createHmac("sha256", env.adminTokenSecret).update(value).digest("base64url");
}

function safeCompare(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);

  if (left.length !== right.length) {
    return false;
  }

  return timingSafeEqual(left, right);
}

class AdminAuthService {
  getAdminEmail() {
    return env.adminEmail;
  }

  login(email?: string, password?: string) {
    const normalizedEmail = email?.trim().toLowerCase();
    const expectedEmail = env.adminEmail.trim().toLowerCase();

    if (normalizedEmail !== expectedEmail || password !== env.adminPassword) {
      throw createHttpError(401, "Invalid email or password.");
    }

    const payload: AdminTokenPayload = {
      email: expectedEmail,
      exp: Date.now() + TOKEN_TTL_MS
    };

    const encodedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
    const signature = sign(encodedPayload);

    return `${encodedPayload}.${signature}`;
  }

  verify(token?: string | null) {
    if (!token) {
      return null;
    }

    const [encodedPayload, signature] = token.split(".");

    if (!encodedPayload || !signature || !safeCompare(sign(encodedPayload), signature)) {
      return null;
    }

    try {
      const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8")) as AdminTokenPayload;

      if (payload.exp < Date.now()) {
        return null;
      }

      if (payload.email !== env.adminEmail.trim().toLowerCase()) {
        return null;
      }

      return payload;
    } catch {
      return null;
    }
  }
}

export const adminAuthService = new AdminAuthService();
