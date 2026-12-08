import { requireDatabase } from "@/lib/db";

export async function registerSession(sessionId: string, username: string) {
  const database = requireDatabase();

  await database`
    INSERT INTO auth_sessions (id, username, last_activity_at)
    VALUES (${sessionId}, ${username}, NOW())
  `;
}

export async function isSessionActive(sessionId: string) {
  const database = requireDatabase();
  const rows = await database`
    SELECT id
    FROM auth_sessions
    WHERE id = ${sessionId}
      AND revoked_at IS NULL
      AND last_activity_at > NOW() - INTERVAL '10 minutes'
    LIMIT 1
  `;

  return rows.length > 0;
}

export async function updateSessionActivity(sessionId: string) {
  const database = requireDatabase();

  await database`
    UPDATE auth_sessions
    SET last_activity_at = NOW()
    WHERE id = ${sessionId} AND revoked_at IS NULL
  `;
}

export async function revokeSession(sessionId: string) {
  const database = requireDatabase();

  await database`
    UPDATE auth_sessions
    SET revoked_at = NOW()
    WHERE id = ${sessionId} AND revoked_at IS NULL
  `;
}
