import bcrypt from "bcrypt";
import { getDb } from "./mongodb";

// Web Crypto API — works in both Node.js (18+) and Edge Runtime (middleware)

export const COOKIE_NAME = "finpro_admin_session";
export const COOKIE_MAX_AGE = 60 * 60 * 8; // 8 hours
const SALT_ROUNDS = 12;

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

// Password utilities
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function comparePassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

// Admin user management
export type AdminUser = {
  _id?: any; // MongoDB ObjectId
  username: string;
  password: string; // hashed
  email?: string;
  role: string;
  createdAt: Date;
  lastLogin?: Date;
};

export async function findAdminByUsername(username: string): Promise<AdminUser | null> {
  try {
    const db = await getDb();
    const admin = await db.collection("admins").findOne({ username });
    return admin as AdminUser | null;
  } catch {
    return null;
  }
}

export async function createAdmin(username: string, password: string, email?: string): Promise<boolean> {
  try {
    const db = await getDb();
    const hashedPassword = await hashPassword(password);

    const admin: AdminUser = {
      username,
      password: hashedPassword,
      email,
      role: "admin",
      createdAt: new Date(),
    };

    await db.collection("admins").insertOne(admin);
    return true;
  } catch {
    return false;
  }
}

export async function validateAdminLogin(username: string, password: string): Promise<AdminUser | null> {
  const admin = await findAdminByUsername(username);
  if (!admin) return null;

  const isValid = await comparePassword(password, admin.password);
  if (!isValid) return null;

  // Update last login
  try {
    const db = await getDb();
    await db.collection("admins").updateOne(
      { username },
      { $set: { lastLogin: new Date() } }
    );
  } catch {
    // Ignore error - login still valid
  }

  return admin;
}

// Initialize default admin if none exists
export async function ensureDefaultAdmin(): Promise<void> {
  try {
    const db = await getDb();
    const adminCount = await db.collection("admins").countDocuments();

    if (adminCount === 0) {
      // Create default admin
      await createAdmin("admin", "finpro@2026", "admin@finpro.com");
      console.log("✅ Default admin user created: admin / finpro@2026");
    }
  } catch (error) {
    console.error("❌ Failed to ensure default admin:", error);
  }
}