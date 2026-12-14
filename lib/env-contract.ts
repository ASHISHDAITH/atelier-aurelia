const FALLBACK_CANONICAL_ORIGIN = "https://atelier-aurelia.example";

const PLACEHOLDER_HOST_SUFFIXES = [".example", ".invalid", ".local", ".localhost"];

export function isVerifiedCanonicalOrigin(rawOrigin: string | undefined): boolean {
  if (!rawOrigin || !rawOrigin.trim()) return false;
  try {
    const parsed = new URL(rawOrigin.trim());
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    if (!host || host === "localhost" || host === "127.0.0.1" || host === "::1") return false;
    if (PLACEHOLDER_HOST_SUFFIXES.some((suffix) => host === suffix.slice(1) || host.endsWith(suffix))) {
      return false;
    }
    return parsed.origin === rawOrigin.trim().replace(/\/+$/, "");
  } catch {
    return false;
  }
}

export function getCanonicalOrigin(env: NodeJS.ProcessEnv = process.env): string {
  const candidate = env.ATELIER_CANONICAL_ORIGIN?.trim();
  if (candidate && isVerifiedCanonicalOrigin(candidate)) {
    return candidate.replace(/\/+$/, "");
  }
  return FALLBACK_CANONICAL_ORIGIN;
}

export function isHstsEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.ATELIER_ENABLE_HSTS === "true" && isVerifiedCanonicalOrigin(env.ATELIER_CANONICAL_ORIGIN);
}
