import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await getDb();
    const [consultations, contacts, blogs] = await Promise.all([
      db.collection("consultations").countDocuments(),
      db.collection("contacts").countDocuments(),
      db.collection("blogs").countDocuments(),
    ]);
    const newConsultations = await db.collection("consultations").countDocuments({ status: "new" });
    const newContacts = await db.collection("contacts").countDocuments({ status: "new" });

    const recentConsultations = await db
      .collection("consultations")
      .find({})
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray();

    const recentContacts = await db
      .collection("contacts")
      .find({})
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray();

    return NextResponse.json({
      consultations,
      contacts,
      blogs,
      newConsultations,
      newContacts,
      recentConsultations,
      recentContacts,
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
