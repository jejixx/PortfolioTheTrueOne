export function getClientIp(requestHeaders: Headers): string {
  const vercelForwarded = requestHeaders
    .get("x-vercel-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  if (vercelForwarded) {
    return vercelForwarded;
  }

  const realIp = requestHeaders.get("x-real-ip")?.trim();
  if (realIp) {
    return realIp;
  }

  const forwarded = requestHeaders
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  if (forwarded) {
    return forwarded;
  }

  return "inconnue";
}
