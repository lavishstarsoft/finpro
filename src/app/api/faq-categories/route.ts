import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

const DEFAULT_CATEGORIES = [
  { name: "General", icon: "HelpCircle", color: "blue" },
  { name: "Tax & GST", icon: "FileText", color: "sky" },
  { name: "Business Registration", icon: "Building2", color: "indigo" },
  { name: "Virtual CFO", icon: "TrendingUp", color: "emerald" },
  { name: "Accounting", icon: "BookOpen", color: "amber" },
  { name: "Project Finance", icon: "Landmark", color: "rose" },
];

export async function GET() {
  try {
    const db = await getDb();
    const doc = await db.collection("settings").findOne({ key: "faq-categories" });
    return NextResponse.json(doc?.categories || DEFAULT_CATEGORIES);
  } catch {
    return NextResponse.json(DEFAULT_CATEGORIES);
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const db = await getDb();
    await db.collection("settings").updateOne(
      { key: "faq-categories" },
      { $set: { key: "faq-categories", categories: body.categories, updatedAt: new Date() } },
      { upsert: true }
    );
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}
