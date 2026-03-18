import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await getDb();
    const faqs = await db
      .collection("testimonials")
      .find({})
      .sort({ order: 1, createdAt: 1 })
      .toArray();
    return NextResponse.json(faqs);
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const db = await getDb();
    const count = await db.collection("testimonials").countDocuments();
    const doc = {
      name: body.name,
      initials: body.initials,
      color: body.color,
      rating: body.rating,
      review: body.review,
      date: body.date,
      order: body.order ?? count,
      createdAt: new Date(),
    };
    const result = await db.collection("testimonials").insertOne(doc);
    return NextResponse.json({ success: true, id: result.insertedId }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
