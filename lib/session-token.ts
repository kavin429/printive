import { createHmac, timingSafeEqual } from "node:crypto";
import type { SessionUser } from "./types";

export const SESSION_COOKIE = "printive_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

const secret = process.env.SESSION_SECRET ?? "printive-local-dev-secret-change-me";

type TokenPayload = SessionUser & { exp: number };

function signature(payload: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createToken(user: SessionUser) {
  const payload: TokenPayload = { ...user, exp: Date.now() + SESSION_MAX_AGE * 1000 };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${encoded}.${signature(encoded)}`;
}

export function verifyToken(token: string | undefined): SessionUser | null {
  if (!token) return null;

  const [encoded, suppliedSignature] = token.split(".");
  if (!encoded || !suppliedSignature) return null;

  const expected = Buffer.from(signature(encoded));
  const actual = Buffer.from(suppliedSignature);
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as TokenPayload;
    if (typeof payload.id !== "number" || typeof payload.exp !== "number") return null;
    if (payload.exp < Date.now()) return null;
    if (payload.role !== "admin" && payload.role !== "customer") return null;

    return {
      id: payload.id,
      name: String(payload.name ?? ""),
      email: String(payload.email ?? ""),
      role: payload.role,
    };
  } catch {
    return null;
  }
}
