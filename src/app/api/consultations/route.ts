import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await getDb();
    const consultations = await db
      .collection("consultations")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    return NextResponse.json(consultations);
  } catch {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const db = await getDb();
    const doc = {
      ...body,
      status: "new",
      createdAt: new Date(),
    };
    const result = await db.collection("consultations").insertOne(doc);
    return NextResponse.json({ success: true, id: result.insertedId }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
