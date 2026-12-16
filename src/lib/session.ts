import crypto from "crypto";
import { cookies } from "next/headers";

export interface SessionUser {
  id: string;
  fullName: string;
  email: string;
  phone?: string | null;
  vendorSlug?: string | null;
}

const SESSION_COOKIE_NAME = "morah_session_v1";
const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 14; // 14 days

function getSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    process.env.PAYSTACK_SECRET_KEY ||
    "morah-dev-fallback-secret-change-in-prod"
  );
}

function signPayload(encodedPayload: string): string {
  return crypto
    .createHmac("sha256", getSecret())
    .update(encodedPayload)
    .digest("base64url");
}

export function encodeSessionToken(user: SessionUser): string {
  const payloadJson = JSON.stringify(user);
  const encoded = Buffer.from(payloadJson, "utf8").toString("base64url");
  const sig = signPayload(encoded);
  return `${encoded}.${sig}`;
}

export function decodeSessionToken(token?: string | null): SessionUser | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;

  const expectedSig = signPayload(encoded);
  if (sig.length !== expectedSig.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as SessionUser;
    if (!parsed?.id || !parsed?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function setSessionCookie(user: SessionUser): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, encodeSessionToken(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SEC,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return decodeSessionToken(raw);
}
