import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { createAdmin, hashPassword } from "@/lib/auth";

export async function GET() {
  try {
    const db = await getDb();
    const admins = await db
      .collection("admins")
      .find({}, { projection: { password: 0 } }) // Don't include passwords
      .sort({ createdAt: -1 })
      .toArray();
    return NextResponse.json(admins);
  } catch {
    return NextResponse.json({ error: "Failed to fetch admins" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { username, password, email } = await req.json();

    if (!username || !password) {
      return NextResponse.json({ error: "Username and password are required" }, { status: 400 });
    }

    // Check if username already exists
    const db = await getDb();
    const existing = await db.collection("admins").findOne({ username });
    if (existing) {
      return NextResponse.json({ error: "Username already exists" }, { status: 409 });
    }

    const success = await createAdmin(username, password, email);

    if (success) {
      return NextResponse.json({ success: true, message: "Admin user created successfully" }, { status: 201 });
    } else {
      return NextResponse.json({ error: "Failed to create admin user" }, { status: 500 });
    }
  } catch {
    return NextResponse.json({ error: "Invalid request data" }, { status: 400 });
  }
}