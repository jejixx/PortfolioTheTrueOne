"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  countRecentFailedLoginAttempts,
  recordLoginAttempt,
} from "@/lib/login-log";
import {
  registerSession,
  revokeSession,
  updateSessionActivity,
} from "@/lib/session-store";
import {
  AUTH_COOKIE,
  createSessionToken,
  getConfiguredCredentials,
  safeCompare,
  sanitizeRedirectPath,
  sessionCookieOptions,
} from "@/lib/auth";

export interface LoginState {
  error?: string;
}

const RATE_LIMIT_MAX_ATTEMPTS = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const memoryFailures = new Map<string, number[]>();

function pruneMemoryFailures(ip: string, now: number): number[] {
  const recent = (memoryFailures.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length > 0) {
    memoryFailures.set(ip, recent);
  } else {
    memoryFailures.delete(ip);
  }
  return recent;
}

function recordMemoryFailure(ip: string) {
  const now = Date.now();
  const recent = pruneMemoryFailures(ip, now);
  recent.push(now);
  memoryFailures.set(ip, recent);
}

async function isRateLimited(ip: string): Promise<boolean> {
  const recentMemory = pruneMemoryFailures(ip, Date.now());
  if (recentMemory.length >= RATE_LIMIT_MAX_ATTEMPTS) {
    return true;
  }

  try {
    const dbFailures = await countRecentFailedLoginAttempts(ip, 15);
    return dbFailures >= RATE_LIMIT_MAX_ATTEMPTS;
  } catch (error) {
    console.error("[auth] Failed to query login_attempts:", error);
    return false;
  }
}

export async function loginAction(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const username = formData.get("username");
  const password = formData.get("password");
  const destination = sanitizeRedirectPath(
    formData.get("from"),
    "/admin/connexions",
  );
  const config = getConfiguredCredentials();
  const requestHeaders = await headers();
  const forwardedIp = requestHeaders.get("x-forwarded-for")?.split(",")[0];
  const ip =
    forwardedIp?.trim() || requestHeaders.get("x-real-ip") || "inconnue";
  const userAgent = requestHeaders.get("user-agent") || "inconnu";

  if (!config) {
    return {
      error:
        "La connexion n’est pas configurée. Définissez AUTH_USERNAME, AUTH_PASSWORD et AUTH_SECRET.",
    };
  }

  if (await isRateLimited(ip)) {
    return {
      error:
        "Trop de tentatives échouées. Veuillez réessayer dans 15 minutes.",
    };
  }

  const validCredentials =
    typeof username === "string" &&
    typeof password === "string" &&
    safeCompare(username, config.username) &&
    safeCompare(password, config.password);

  if (!validCredentials) {
    recordMemoryFailure(ip);
    try {
      await recordLoginAttempt({
        username: typeof username === "string" ? username : "inconnu",
        ip,
        userAgent,
        success: false,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error("[auth] Failed to record rejected login attempt:", error);
    }
    return { error: "Identifiant ou mot de passe incorrect." };
  }

  memoryFailures.delete(ip);

  try {
    await recordLoginAttempt({
      username,
      ip,
      userAgent,
      success: true,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[auth] Failed to record successful login attempt:", error);
  }

  const { token, sessionId } = await createSessionToken(username);

  try {
    await registerSession(sessionId, username);
  } catch (error) {
    console.error("[auth] Failed to register session:", error);
    return {
      error:
        "Base de données indisponible pour ouvrir la session. Vérifiez DATABASE_URL et la table auth_sessions.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, token, sessionCookieOptions);

  redirect(destination);
}

export async function logoutAction() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;

  if (token) {
    const config = getConfiguredCredentials();

    if (config) {
      const { jwtVerify } = await import("jose");

      try {
        const { payload } = await jwtVerify(token, config.secret);

        if (typeof payload.jti === "string") {
          await revokeSession(payload.jti);
        }
      } catch (error) {
        console.error("[auth] Failed to revoke session on logout:", error);
      }
    }
  }

  cookieStore.delete(AUTH_COOKIE);
  redirect("/");
}

export async function refreshSessionActivity() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;
  const config = getConfiguredCredentials();

  if (!token || !config) {
    return;
  }

  try {
    const { jwtVerify } = await import("jose");
    const { payload } = await jwtVerify(token, config.secret);

    if (typeof payload.jti === "string") {
      await updateSessionActivity(payload.jti);
    }
  } catch {
    // An expired or invalid session will be rejected by the proxy.
  }
}
