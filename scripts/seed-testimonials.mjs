// Run: node scripts/seed-testimonials.mjs
// Seeds the testimonials collection with default data from the components

import { MongoClient } from "mongodb";
import * as dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, "../.env.local") });

const uri = process.env.MONGODB_URI;
if (!uri) { console.error("MONGODB_URI not set"); process.exit(1); }

const testimonials = [
  {
    name: "Rajesh Kumar",
    initials: "RK",
    color: "bg-brand-blue",
    rating: 5,
    review: "Finpro has been a game-changer for our startup. They handled our Pvt Ltd registration, GST filing, and monthly bookkeeping seamlessly. Highly recommended for any growing business!",
    date: "12 January 2026",
  },
  {
    name: "Priya Sharma",
    initials: "PS",
    color: "bg-amber-500",
    rating: 5,
    review: "Their Virtual CFO service gave us clarity on cash flow and financial strategy that we never had before. The MIS reporting alone is worth every rupee we invest with Finpro.",
    date: "28 December 2025",
  },
  {
    name: "Anil Reddy",
    initials: "AR",
    color: "bg-emerald-500",
    rating: 5,
    review: "We switched to Finpro for our tax compliance and ROC filings. On-time every time, and they explain everything in plain language. No jargon, just clear and actionable results.",
    date: "15 November 2025",
  },
  {
    name: "Sneha Patel",
    initials: "SP",
    color: "bg-brand-indigo",
    rating: 4,
    review: "Finpro helped us with our bank loan project report and CMA data. The process was smooth, professional, and we got our loan approved on the very first attempt. Truly excellent!",
    date: "03 October 2025",
  },
];

async function seed() {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db();

  const existing = await db.collection("testimonials").countDocuments();
  if (existing > 0) {
    console.log(`⚠️  Testimonials collection already has ${existing} items. Skipping seed.`);
    await client.close();
    return;
  }

  const docs = testimonials.map((t, idx) => ({ ...t, order: idx, createdAt: new Date() }));
  const result = await db.collection("testimonials").insertMany(docs);
  console.log(`✅ Seeded ${result.insertedCount} Testimonials.`);
  await client.close();
}

seed().catch(console.error);
