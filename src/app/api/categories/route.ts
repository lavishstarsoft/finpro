import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

// GET - Fetch all categories
export async function GET() {
  try {
    const db = await getDb();
    const categories = await db
      .collection("categories")
      .find({})
      .sort({ order: 1, name: 1 })
      .toArray();
    return NextResponse.json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}

// POST - Create new category
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, color, description } = body;

    if (!name || !name.trim()) {
      return NextResponse.json({ error: "Category name is required" }, { status: 400 });
    }

    const db = await getDb();

    // Check if category already exists
    const existing = await db.collection("categories").findOne({
      name: { $regex: new RegExp(`^${name.trim()}$`, 'i') }
    });

    if (existing) {
      return NextResponse.json({ error: "Category already exists" }, { status: 400 });
    }

    // Get max order
    const maxOrderDoc = await db.collection("categories").findOne({}, { sort: { order: -1 } });
    const nextOrder = (maxOrderDoc?.order || 0) + 1;

    const doc = {
      name: name.trim(),
      slug: name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      color: color || "blue",
      description: description || "",
      order: nextOrder,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection("categories").insertOne(doc);

    return NextResponse.json({
      success: true,
      id: result.insertedId,
      category: { _id: result.insertedId, ...doc }
    }, { status: 201 });
  } catch (error) {
    console.error("Error creating category:", error);
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}

// PUT - Update category
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, name, color, description, order } = body;

    if (!id) {
      return NextResponse.json({ error: "Category ID is required" }, { status: 400 });
    }

    const db = await getDb();

    const updateData: Record<string, unknown> = { updatedAt: new Date() };

    if (name) {
      updateData.name = name.trim();
      updateData.slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    if (color) updateData.color = color;
    if (description !== undefined) updateData.description = description;
    if (order !== undefined) updateData.order = order;

    await db.collection("categories").updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating category:", error);
    return NextResponse.json({ error: "Failed to update category" }, { status: 500 });
  }
}

// DELETE - Delete category
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Category ID is required" }, { status: 400 });
    }

    const db = await getDb();

    // Check if any blogs are using this category
    const category = await db.collection("categories").findOne({ _id: new ObjectId(id) });
    if (category) {
      const blogsUsingCategory = await db.collection("blogs").countDocuments({ category: category.name });
      if (blogsUsingCategory > 0) {
        return NextResponse.json({
          error: `Cannot delete: ${blogsUsingCategory} blog(s) are using this category`
        }, { status: 400 });
      }
    }

    await db.collection("categories").deleteOne({ _id: new ObjectId(id) });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting category:", error);
    return NextResponse.json({ error: "Failed to delete category" }, { status: 500 });
  }
}
