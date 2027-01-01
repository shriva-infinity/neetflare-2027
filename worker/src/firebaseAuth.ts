/**
 * Web-Crypto Firebase ID Token verifier & Firestore REST Admin Auth helper
 * for Cloudflare Workers (zero Node.js dependencies).
 */

export interface WorkerEnv {
  GEMINI_API_KEY: string;
  FIREBASE_PROJECT_ID: string;
  FIREBASE_CLIENT_EMAIL: string;
  FIREBASE_PRIVATE_KEY: string;
  ALLOWED_ORIGIN?: string;
}

export interface VerifiedFirebaseToken {
  uid: string;
  email: string;
  name?: string;
}

const FIREBASE_JWKS_URL =
  "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";

function base64UrlDecode(input: string): Uint8Array {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((input.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function base64UrlEncode(bytes: Uint8Array): string {
  let str = "";
  for (let i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
  return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function utf8Encode(str: string): Uint8Array {
  return new TextEncoder().encode(str);
}

/**
 * Cryptographically verifies a Firebase ID token against Google's official JWKS.
 */
export async function verifyFirebaseIdToken(
  token: string,
  projectId: string
): Promise<VerifiedFirebaseToken> {
  const parts = token.split(".");
  if (parts.length !== 3) {
    throw new Error("Malformed authentication token.");
  }

  const header = JSON.parse(new TextDecoder().decode(base64UrlDecode(parts[0]))) as {
    alg: string;
    kid: string;
  };
  const payload = JSON.parse(new TextDecoder().decode(base64UrlDecode(parts[1]))) as {
    iss: string;
    aud: string;
    sub: string;
    exp: number;
    iat: number;
    email?: string;
    name?: string;
  };

  if (header.alg !== "RS256" || !header.kid) {
    throw new Error("Unsupported token algorithm.");
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (payload.exp <= nowSec) {
    throw new Error("Session expired. Please sign in again.");
  }
  if (payload.aud !== projectId) {
    throw new Error("Token audience mismatch.");
  }
  if (payload.iss !== `https://securetoken.google.com/${projectId}`) {
    throw new Error("Token issuer mismatch.");
  }
  if (!payload.sub) {
    throw new Error("Token missing user UID.");
  }

  const jwksRes = await fetch(FIREBASE_JWKS_URL, { cf: { cacheTtl: 3600 } } as RequestInit);
  if (!jwksRes.ok) {
    throw new Error("Unable to fetch Firebase public keys.");
  }
  const jwks = (await jwksRes.json()) as { keys: Array<JsonWebKey & { kid: string }> };
  const jwk = jwks.keys.find((k) => k.kid === header.kid);
  if (!jwk) {
    throw new Error("Signing key not found.");
  }

  const cryptoKey = await crypto.subtle.importKey(
    "jwk",
    jwk,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["verify"]
  );

  const signingInput = utf8Encode(`${parts[0]}.${parts[1]}`);
  const signature = base64UrlDecode(parts[2]);

  const isValid = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    signature as BufferSource,
    signingInput as BufferSource
  );
  if (!isValid) {
    throw new Error("Invalid token signature.");
  }

  return {
    uid: payload.sub,
    email: payload.email || "",
    name: payload.name,
  };
}

/**
 * Mints a short-lived Google OAuth2 access token for Firestore REST API using Service Account credentials.
 */
export async function getFirestoreAdminAccessToken(env: WorkerEnv): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(utf8Encode(JSON.stringify({ alg: "RS256", typ: "JWT" })));
  const claimSet = base64UrlEncode(
    utf8Encode(
      JSON.stringify({
        iss: env.FIREBASE_CLIENT_EMAIL,
        scope: "https://www.googleapis.com/auth/datastore",
        aud: "https://oauth2.googleapis.com/token",
        iat: now,
        exp: now + 3000,
      })
    )
  );

  const pem = env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n")
    .replace("-----BEGIN PRIVATE KEY-----", "")
    .replace("-----END PRIVATE KEY-----", "")
    .replace(/\s+/g, "");

  const binaryDer = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const privateKey = await crypto.subtle.importKey(
    "pkcs8",
    binaryDer,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = new Uint8Array(
    await crypto.subtle.sign("RSASSA-PKCS1-v1_5", privateKey, utf8Encode(`${header}.${claimSet}`) as BufferSource)
  );

  const assertion = `${header}.${claimSet}.${base64UrlEncode(signature)}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  if (!tokenRes.ok) {
    throw new Error("Failed to authenticate Worker with Firestore.");
  }
  const data = (await tokenRes.json()) as { access_token: string };
  return data.access_token;
}

export function firestoreDocUrl(projectId: string, docPath: string): string {
  return `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${docPath}`;
}
