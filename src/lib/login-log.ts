import { requireDatabase } from "@/lib/db";

export interface LoginAttempt {
  id: string;
  username: string;
  ip: string;
  userAgent: string;
  success: boolean;
  createdAt: string;
}

export async function recordLoginAttempt(attempt: Omit<LoginAttempt, "id">) {
  const database = requireDatabase();

  await database`
    INSERT INTO login_attempts (
      id, username, ip, user_agent, success, created_at
    )
    VALUES (
      ${crypto.randomUUID()},
      ${attempt.username},
      ${attempt.ip},
      ${attempt.userAgent},
      ${attempt.success},
      ${attempt.createdAt}
    )
  `;
}

export async function getLoginAttempts() {
  const database = requireDatabase();

  const rows = await database<
    Array<{
      id: string;
      username: string;
      ip: string;
      user_agent: string;
      success: boolean;
      created_at: Date;
    }>
  >`
    SELECT id, username, ip, user_agent, success, created_at
    FROM login_attempts
    ORDER BY created_at DESC
    LIMIT 500
  `;

  return rows.map((row) => ({
    id: row.id,
    username: row.username,
    ip: row.ip,
    userAgent: row.user_agent,
    success: row.success,
    createdAt: row.created_at.toISOString(),
  }));
}

export async function countRecentFailedLoginAttempts(
  ip: string,
  windowMinutes = 15,
): Promise<number> {
  const database = requireDatabase();
  const rows = await database<Array<{ count: string }>>`
    SELECT COUNT(*)::text AS count
    FROM login_attempts
    WHERE ip = ${ip}
      AND success = false
      AND created_at > NOW() - (${windowMinutes} * INTERVAL '1 minute')
  `;

  return Number(rows[0]?.count ?? 0);
}
