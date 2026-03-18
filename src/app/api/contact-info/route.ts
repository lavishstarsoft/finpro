import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

const DEFAULT_CONTACT_INFO = {
  key: "contact-info",
  address: {
    line1: "Finpro Consulting & Outsourcing",
    line2: "Hyderabad, Telangana, India",
  },
  phones: ["+91 98765 43210", "+91 90000 12345"],
  emails: ["info@finproconsulting.in", "support@finproconsulting.in"],
  workingHours: {
    weekdays: "Mon – Sat: 9:00 AM – 7:00 PM",
    weekend: "Sunday: Closed",
  },
  mapUrl: "https://maps.google.com",
};

export async function GET() {
  try {
    const db = await getDb();
    const doc = await db
      .collection("settings")
      .findOne({ key: "contact-info" });
    return NextResponse.json(doc || DEFAULT_CONTACT_INFO);
  } catch {
    return NextResponse.json(DEFAULT_CONTACT_INFO);
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const db = await getDb();
    const update = {
      key: "contact-info",
      address: body.address,
      phones: body.phones,
      emails: body.emails,
      workingHours: body.workingHours,
      mapUrl: body.mapUrl,
      updatedAt: new Date(),
    };
    await db
      .collection("settings")
      .updateOne(
        { key: "contact-info" },
        { $set: update },
        { upsert: true }
      );
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}
