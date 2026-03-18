import { NextRequest, NextResponse } from "next/server";
import { validateAdminLogin, ensureDefaultAdmin, COOKIE_MAX_AGE } from "@/lib/auth";
import { signToken, COOKIE_NAME } from "@/lib/auth-token";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json({ error: "Username and password are required" }, { status: 400 });
    }

    // Ensure default admin exists
    await ensureDefaultAdmin();

    // Validate login against database
    const admin = await validateAdminLogin(username, password);

    if (!admin) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = await signToken(admin.username);
    const res = NextResponse.json({
      success: true,
      user: {
        username: admin.username,
        email: admin.email,
        role: admin.role
      }
    });

    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: COOKIE_MAX_AGE,
      path: "/",
    });

    return res;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}