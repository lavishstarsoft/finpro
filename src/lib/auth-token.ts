// Edge Runtime compatible auth functions (for middleware)
// No bcrypt or MongoDB imports here

export const COOKIE_NAME = "finpro_admin_session";
export const COOKIE_MAX_AGE = 60 * 60 * 8; // 8 hours

function secret(): string {
  return process.env.SESSION_SECRET ?? "finpro_fallback_secret_key_32ch!!";
}

async function hmacSign(data: string, key: string): Promise<string> {
  const enc = new TextEncoder();
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    enc.encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", cryptoKey, enc.encode(data));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function signToken(username: string): Promise<string> {
  const payload = `${username}:${Date.now()}`;
  const sig = await hmacSign(payload, secret());
  return btoa(`${payload}:${sig}`);
}

export async function verifyToken(token: string): Promise<boolean> {
  try {
    const decoded = atob(token);
    const lastColon = decoded.lastIndexOf(":");
    if (lastColon === -1) return false;
    const payload = decoded.slice(0, lastColon);
    const sig = decoded.slice(lastColon + 1);
    const expected = await hmacSign(payload, secret());
    return sig === expected;
  } catch {
    return false;
  }
}