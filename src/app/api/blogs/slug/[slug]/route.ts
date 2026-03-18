import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const db = await getDb();

    // Find blog by slug
    const blog = await db.collection("blogs").findOne({ slug });

    if (!blog) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    // Get related posts (same category, excluding current)
    const relatedPosts = await db
      .collection("blogs")
      .find({
        slug: { $ne: slug },
        category: blog.category,
        status: "published"
      })
      .limit(3)
      .toArray();

    // Get popular posts (excluding current)
    const popularPosts = await db
      .collection("blogs")
      .find({
        slug: { $ne: slug },
        status: "published"
      })
      .sort({ createdAt: -1 })
      .limit(4)
      .toArray();

    return NextResponse.json({
      ...blog,
      relatedPosts,
      popularPosts
    });
  } catch (error) {
    console.error("Error fetching blog:", error);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}
