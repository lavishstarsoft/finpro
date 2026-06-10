// Run: node scripts/update-faqs.mjs
// Replaces all FAQ categories in the database from seed data

import { MongoClient } from "mongodb";
import * as dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import { categories } from "./seed-faqs.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, "../.env.local") });

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI not set");
  process.exit(1);
}

async function replaceCategory(db, label, faqs, startOrder) {
  await db.collection("faqs").deleteMany({ category: label });

  const docs = faqs.map((faq, i) => ({
    category: label,
    question: faq.q,
    answer: faq.a,
    order: startOrder + i,
    createdAt: new Date(),
  }));

  if (docs.length > 0) {
    await db.collection("faqs").insertMany(docs);
  }

  console.log(`✅ ${label}: ${docs.length} FAQs updated`);
  return startOrder + docs.length;
}

async function run() {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db();

  let order = 0;
  for (const cat of categories) {
    order = await replaceCategory(db, cat.label, cat.faqs, order);
  }

  console.log(`\n✅ Total: ${order} FAQs across ${categories.length} categories`);
  await client.close();
}

run().catch(console.error);
