import crypto from "crypto";

function b64url(input: string) {
  return Buffer.from(input).toString("base64url");
}
function b64urlDecode(input: string) {
  return Buffer.from(input, "base64url").toString("utf8");
}

function getSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("Missing SESSION_SECRET in .env.local");
  return secret;
}

export function getLoginEnv() {
  const email = process.env.LOGIN_EMAIL || "";
  const password = process.env.LOGIN_PASSWORD || "";
  if (!email || !password) {
    throw new Error("Missing LOGIN_EMAIL or LOGIN_PASSWORD in .env.local");
  }
  return { email, password };
}

export function signSession(email: string, ttlSeconds = 60 * 60 * 8) {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;

  const payload = email + "|" + String(exp);
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");

  return b64url(payload + "|" + sig);
}

export function verifySession(token: string) {
  try {
    const decoded = b64urlDecode(token);
    const parts = decoded.split("|");
    const email = parts[0];
    const expStr = parts[1];
    const sig = parts[2];

    const exp = Number(expStr);

    if (!email || !exp || !sig) return { ok: false as const };
    if (Math.floor(Date.now() / 1000) > exp) return { ok: false as const };

    const payload = email + "|" + String(exp);
    const expected = crypto
      .createHmac("sha256", getSecret())
      .update(payload)
      .digest("base64url");

    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
      return { ok: false as const };
    }

    return { ok: true as const, email };
  } catch {
    return { ok: false as const };
  }
}