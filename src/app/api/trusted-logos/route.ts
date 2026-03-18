import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

const DEFAULT_LOGOS = [
  { name: "TechNova", text: "TechNova", style: "font-bold tracking-tight text-lg md:text-xl" },
  { name: "GreenLeaf", text: "GreenLeaf", style: "font-semibold italic text-lg md:text-xl" },
  { name: "CloudSync", text: "Cloud·Sync", style: "font-bold tracking-widest uppercase text-sm md:text-base" },
  { name: "Buildcraft", text: "BUILDCRAFT", style: "font-extrabold tracking-[0.2em] uppercase text-sm md:text-base" },
  { name: "Novarise", text: "novarise", style: "font-light tracking-wider lowercase text-xl md:text-2xl" },
  { name: "UrbanEdge", text: "UrbanEdge", style: "font-black italic text-lg md:text-xl" },
  { name: "Finstack", text: "FINSTACK", style: "font-bold tracking-[0.15em] uppercase text-sm md:text-base" },
  { name: "Meridian", text: "meridian", style: "font-extralight tracking-[0.3em] uppercase text-base md:text-lg" },
  { name: "PrimeArc", text: "Prime/Arc", style: "font-semibold text-lg md:text-xl" },
  { name: "Zentrade", text: "ZENTRADE", style: "font-extrabold tracking-tight uppercase text-lg md:text-xl" },
  { name: "AuraFin", text: "aura.fin", style: "font-medium tracking-wider lowercase text-lg md:text-xl" },
  { name: "VectorBay", text: "VectorBay", style: "font-bold italic tracking-tight text-lg md:text-xl" },
];

export async function GET() {
  try {
    const db = await getDb();
    const doc = await db.collection("settings").findOne({ key: "trusted-logos" });
    return NextResponse.json(doc?.logos || DEFAULT_LOGOS);
  } catch {
    return NextResponse.json(DEFAULT_LOGOS);
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const db = await getDb();
    await db.collection("settings").updateOne(
      { key: "trusted-logos" },
      { $set: { key: "trusted-logos", logos: body.logos, updatedAt: new Date() } },
      { upsert: true }
    );
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}
