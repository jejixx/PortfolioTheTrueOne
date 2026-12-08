import { createHash, timingSafeEqual } from "node:crypto";
import { jwtVerify, SignJWT } from "jose";
import { isSessionActive } from "@/lib/session-store";

export const AUTH_COOKIE = "portfolio_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;

function getSecret() {
  const secret = process.env.AUTH_SECRET;
  return secret ? new TextEncoder().encode(secret) : null;
}

export function safeCompare(a: string, b: string): boolean {
  const digestA = createHash("sha256").update(a).digest();
  const digestB = createHash("sha256").update(b).digest();
  return timingSafeEqual(digestA, digestB);
}

export function sanitizeRedirectPath(
  value: unknown,
  fallback = "/admin/connexions",
): string {
  if (typeof value !== "string") {
    return fallback;
  }

  const trimmed = value.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/\\") ||
    trimmed === "/login" ||
    trimmed.startsWith("/login/") ||
    trimmed.startsWith("/login?")
  ) {
    return fallback;
  }

  return trimmed;
}

export function getConfiguredCredentials() {
  const username = process.env.AUTH_USERNAME;
  const password = process.env.AUTH_PASSWORD;
  const secret = getSecret();

  if (!username || !password || !secret) {
    return null;
  }

  return { username, password, secret };
}

export async function createSessionToken(username: string) {
  const config = getConfiguredCredentials();

  if (!config) {
    throw new Error("Authentication is not configured.");
  }

  const sessionId = crypto.randomUUID();
  const token = await new SignJWT({ username })
    .setProtectedHeader({ alg: "HS256" })
    .setJti(sessionId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(config.secret);

  return { token, sessionId };
}

export async function isValidSession(token: string | undefined) {
  const secret = getSecret();

  if (!token || !secret) {
    return false;
  }

  try {
    const { payload } = await jwtVerify(token, secret);
    if (typeof payload.jti !== "string") return false;
    return await isSessionActive(payload.jti);
  } catch {
    return false;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure:
    process.env.NODE_ENV === "production" &&
    !(process.env.NEXT_PUBLIC_SITE_URL ?? "").startsWith("http://"),
  path: "/",
  maxAge: SESSION_DURATION_SECONDS,
};
