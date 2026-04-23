import { createHmac, timingSafeEqual } from "node:crypto";

type Role = "owner" | "admin" | "analyst" | "support";

export interface SessionClaims {
  sub: string;
  merchantId: string;
  role: Role;
  iat: number;
  exp: number;
}

function toBase64Url(value: string): string {
  return Buffer.from(value, "utf-8").toString("base64url");
}

function fromBase64Url(value: string): string {
  return Buffer.from(value, "base64url").toString("utf-8");
}

function sign(value: string, secret: string): string {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export function createSessionToken(
  claims: Omit<SessionClaims, "iat" | "exp"> & { ttlSeconds?: number },
  secret: string,
): string {
  const iat = Math.floor(Date.now() / 1000);
  const exp = iat + (claims.ttlSeconds ?? 60 * 60 * 12);
  const payload: SessionClaims = {
    sub: claims.sub,
    merchantId: claims.merchantId,
    role: claims.role,
    iat,
    exp,
  };

  const encoded = toBase64Url(JSON.stringify(payload));
  const signature = sign(encoded, secret);
  return `${encoded}.${signature}`;
}

export function verifySessionToken(
  token: string,
  secret: string,
): SessionClaims | null {
  const [encoded, providedSignature] = token.split(".");
  if (!encoded || !providedSignature) {
    return null;
  }

  const expectedSignature = sign(encoded, secret);
  if (providedSignature.length !== expectedSignature.length) {
    return null;
  }
  const validSignature = timingSafeEqual(
    Buffer.from(providedSignature),
    Buffer.from(expectedSignature),
  );
  if (!validSignature) {
    return null;
  }

  const payload = JSON.parse(fromBase64Url(encoded)) as SessionClaims;
  const now = Math.floor(Date.now() / 1000);
  if (payload.exp < now) {
    return null;
  }

  return payload;
}

export function requireRole(
  claims: SessionClaims | null,
  allowed: Role[],
): asserts claims is SessionClaims {
  if (!claims || !allowed.includes(claims.role)) {
    throw new Error("Unauthorized for this action.");
  }
}
