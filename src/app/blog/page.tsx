"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ConsultationModal from "@/components/sections/ConsultationModal";
import { Clock, ArrowRight, Search, BookOpen, ChevronRight, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// ─── Types ─────────────────────────────────────────────────────────────────────

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  author?: string;
  status: string;
}

interface Category {
  _id: string;
  name: string;
  color: string;
}

// ─── Category pill colors (fallback) ──────────────────────────────────────────

const defaultCatColors: Record<string, { bg: string; text: string; dot: string }> = {
  "GST & Indirect Tax":      { bg: "bg-sky-50",     text: "text-sky-600",      dot: "bg-sky-400" },
  "Income Tax":              { bg: "bg-blue-50",    text: "text-brand-blue",   dot: "bg-brand-blue" },
  "Business Registration":   { bg: "bg-indigo-50",  text: "text-brand-indigo", dot: "bg-brand-indigo" },
  "Virtual CFO":             { bg: "bg-emerald-50", text: "text-emerald-600",  dot: "bg-emerald-400" },
  "Compliance":              { bg: "bg-rose-50",    text: "text-rose-600",     dot: "bg-rose-400" },
  "Audit & Assurance":       { bg: "bg-purple-50",  text: "text-purple-600",   dot: "bg-purple-400" },
  "Payroll & HR":            { bg: "bg-amber-50",   text: "text-amber-600",    dot: "bg-amber-400" },
};

// Convert hex color to tailwind-style classes
function hexToColorClasses(hex: string): { bg: string; text: string; dot: string } {
  // Return inline styles wrapped in a consistent format
  return {
    bg: `bg-[${hex}]/10`,
    text: `text-[${hex}]`,
    dot: `bg-[${hex}]`,
  };
}

function getCat(category: string, categories: Category[]) {
  // First check if category has a color from API
  const apiCategory = categories.find(c => c.name === category);
  if (apiCategory?.color) {
    return hexToColorClasses(apiCategory.color);
  }
  // Fallback to default colors
  return defaultCatColors[category] ?? { bg: "bg-gray-100", text: "text-gray-500", dot: "bg-gray-400" };
}

function authorInitials(name: string) {
  if (!name) return "FP";
  return name.replace(/^(CA|CS|Mr|Ms|Dr)\.?\s*/i, "").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

const authorColors = [
  "bg-brand-blue", "bg-brand-indigo", "bg-emerald-500", "bg-sky-500", "bg-rose-500", "bg-amber-500"
];
function authorColor(name: string) {
  if (!name) return authorColors[0];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % authorColors.length;
  return authorColors[h];
}

// ─── FadeIn ───────────────────────────────────────────────────────────────────

function FadeIn({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay }} className={className}>
      {children}
    </motion.div>
  );
}

// ─── Featured Card ─────────────────────────────────────────────────────────────

function FeaturedCard({ post, categories }: { post: BlogPost; categories: Category[] }) {
  const cat = getCat(post.category, categories);
  const authorName = post.author || "Finpro Team";

  return (
    <FadeIn>
      <Link href={`/blog/${post.slug}`} className="group block">
        <div className="relative rounded-3xl overflow-hidden bg-brand-navy h-[420px] md:h-[460px] lg:h-[480px]">
          {/* Background image */}
          <Image
            src={post.image || "/placeholder-blog.jpg"}
            alt={post.title}
            fill
            sizes="100vw"
            className="object-cover opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
            priority
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/80 to-brand-navy/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent" />

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12 max-w-3xl">
            {/* Badges */}
            <div className="flex items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue text-white text-[11px] font-bold tracking-wide uppercase">
                ★ Featured
              </span>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/10 text-white/80 backdrop-blur-sm border border-white/10`}>
                <span className={`w-1.5 h-1.5 rounded-full ${cat.dot}`} />
                {post.category}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-2xl md:text-3xl lg:text-[2.1rem] font-bold text-white leading-tight mb-3 group-hover:text-brand-blue/90 transition-colors duration-300">
              {post.title}
            </h2>

            {/* Excerpt */}
            <p className="text-white/55 text-sm leading-relaxed mb-6 max-w-2xl line-clamp-2">
              {post.excerpt}
            </p>

            {/* Author + meta + CTA */}
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-full ${authorColor(authorName)} flex items-center justify-center text-white text-[11px] font-bold shrink-0`}>
                  {authorInitials(authorName)}
                </div>
                <div>
                  <p className="text-white text-xs font-semibold leading-tight">{authorName}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-white/40 text-[11px]">{post.date}</span>
                    <span className="text-white/20 text-[11px]">·</span>
                    <span className="text-white/40 text-[11px] flex items-center gap-1">
                      <Clock className="w-3 h-3" />{post.readTime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="ml-auto flex items-center gap-2 bg-white/10 hover:bg-brand-blue border border-white/15 hover:border-brand-blue text-white rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300">
                Read Article
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </FadeIn>
  );
}

// ─── Blog Card ────────────────────────────────────────────────────────────────

function BlogCard({ post, index, categories }: { post: BlogPost; index: number; categories: Category[] }) {
  const cat = getCat(post.category, categories);
  const authorName = post.author || "Finpro Team";

  return (
    <FadeIn delay={0.06 * index}>
      <Link href={`/blog/${post.slug}`} className="group block h-full">
        <div className="h-full bg-white rounded-2xl overflow-hidden flex flex-col hover:shadow-xl shadow-sm border border-gray-100/80 hover:border-brand-blue/10 transition-all duration-300 hover:-translate-y-1">

          {/* Image */}
          <div className="relative h-52 w-full shrink-0 overflow-hidden">
            <Image
              src={post.image || "/placeholder-blog.jpg"}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Dark gradient bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

            {/* Category bottom-left of image */}
            <div className="absolute bottom-3 left-3">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${cat.bg} ${cat.text} backdrop-blur-sm`}>
                <span className={`w-1.5 h-1.5 rounded-full ${cat.dot}`} />
                {post.category}
              </span>
            </div>

            {/* Read time top-right */}
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/40 text-white text-[11px] font-medium backdrop-blur-sm">
                <Clock className="w-3 h-3" />{post.readTime}
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="p-5 flex flex-col flex-1">
            <h3 className="text-[0.93rem] font-bold text-brand-navy leading-snug mb-2.5 group-hover:text-brand-blue transition-colors duration-200 line-clamp-2">
              {post.title}
            </h3>
            <p className="text-[0.82rem] text-gray-500 leading-relaxed line-clamp-2 flex-1 mb-4">
              {post.excerpt}
            </p>

            {/* Footer */}
            <div className="flex items-center gap-3 pt-3.5 border-t border-gray-100">
              <div className={`w-7 h-7 rounded-full ${authorColor(authorName)} flex items-center justify-center text-white text-[10px] font-bold shrink-0`}>
                {authorInitials(authorName)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-semibold text-brand-navy leading-tight truncate">{authorName}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{post.date}</p>
              </div>
              <div className="w-7 h-7 rounded-full bg-brand-blue/8 flex items-center justify-center group-hover:bg-brand-blue transition-colors duration-300 shrink-0">
                <ArrowRight className="w-3.5 h-3.5 text-brand-blue group-hover:text-white transition-colors duration-300" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </FadeIn>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BlogPage() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  // Fetch blogs and categories from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogsRes, categoriesRes] = await Promise.all([
          fetch("/api/blogs"),
          fetch("/api/categories")
        ]);

        if (!blogsRes.ok) throw new Error("Failed to fetch blogs");
        if (!categoriesRes.ok) throw new Error("Failed to fetch categories");

        const blogsData = await blogsRes.json();
        const categoriesData = await categoriesRes.json();

        // Filter only published blogs
        const publishedBlogs = blogsData.filter((blog: BlogPost) => blog.status === "published");
        setBlogPosts(publishedBlogs);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filtered = blogPosts
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .filter((p) =>
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase())
    );

  const featured = blogPosts[0];
  const gridPosts = filtered.filter((p) => p.slug !== featured?.slug || activeCategory !== "All" || search.trim());

  return (
    <>
      <Navbar />
      <main className="bg-[#F8FAFC] min-h-screen">

        {/* ── Page Header ────────────────────────────────────────────────── */}
        <section className="bg-white border-b border-gray-100 pt-28 md:pt-32 pb-8 md:pb-10">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">

              {/* Left: title */}
              <FadeIn>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-brand-blue/10 flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-brand-blue" />
                  </div>
                  <span className="text-xs font-semibold text-brand-blue uppercase tracking-widest">Insights</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-brand-navy leading-tight">
                  Finpro Insights
                </h1>
                <p className="text-gray-500 text-sm mt-2 max-w-lg">
                  Expert articles on GST, Income Tax, compliance, and financial planning — keeping you ahead of every deadline.
                </p>
              </FadeIn>

              {/* Right: search */}
              <FadeIn delay={0.1} className="w-full md:w-72 shrink-0">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search articles…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 h-11 rounded-xl border border-gray-200 bg-gray-50 text-sm text-brand-navy placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue/40 transition-all"
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── Loading State ─────────────────────────────────────────────── */}
        {loading && (
          <section className="py-20">
            <div className="flex flex-col items-center justify-center gap-4">
              <Loader2 className="w-8 h-8 text-brand-blue animate-spin" />
              <p className="text-gray-500 text-sm">Loading articles...</p>
            </div>
          </section>
        )}

        {/* ── Featured Post ─────────────────────────────────────────────── */}
        {!loading && featured && activeCategory === "All" && !search.trim() && (
          <section className="bg-white pb-10 md:pb-12">
            <div className="container-max px-4 sm:px-6 lg:px-8">
              <FeaturedCard post={featured} categories={categories} />
            </div>
          </section>
        )}

        {/* ── All Articles ──────────────────────────────────────────────── */}
        {!loading && (
          <section className="py-10 md:py-14">
            <div className="container-max px-4 sm:px-6 lg:px-8">

              {/* Category filter + count */}
              <FadeIn className="flex flex-wrap items-center gap-2 mb-8">
                {["All", ...categories.map(c => c.name)].map((catName) => {
                  const count = catName === "All" ? blogPosts.length : blogPosts.filter((p) => p.category === catName).length;
                  const isActive = activeCategory === catName;
                  return (
                    <button
                      key={catName}
                      onClick={() => { setActiveCategory(catName); setSearch(""); }}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                        isActive
                          ? "bg-brand-navy text-white border-brand-navy shadow"
                          : "bg-white text-gray-600 border-gray-200 hover:border-brand-blue/30 hover:text-brand-blue hover:bg-white"
                      }`}
                    >
                      {catName}
                      <span className={`text-[11px] font-bold ${isActive ? "text-white/60" : "text-gray-400"}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}

                {/* Result count */}
                {(search.trim() || activeCategory !== "All") && (
                  <span className="ml-auto text-xs text-gray-400 font-medium">
                    {filtered.length} article{filtered.length !== 1 ? "s" : ""} found
                  </span>
                )}
              </FadeIn>

              {/* Empty State */}
              {blogPosts.length === 0 && (
                <div className="text-center py-20">
                  <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">No articles yet</h3>
                  <p className="text-gray-400 text-sm">Check back soon for expert insights on tax and compliance.</p>
                </div>
              )}

              {/* Grid */}
              {blogPosts.length > 0 && gridPosts.length === 0 && !search.trim() ? (
                <div className="text-center py-20 text-gray-400 text-sm">No articles in this category yet.</div>
              ) : blogPosts.length > 0 && filtered.length === 0 && search.trim() ? (
                <div className="text-center py-20">
                  <Search className="w-8 h-8 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-400 text-sm">No articles found for &quot;{search}&quot;</p>
                  <button onClick={() => setSearch("")} className="mt-3 text-brand-blue text-sm font-semibold hover:underline">
                    Clear search
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(search.trim() || activeCategory !== "All" ? filtered : gridPosts).map((post, i) => (
                    <BlogCard key={post.slug} post={post} index={i} categories={categories} />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ── CTA Banner ───────────────────────────────────────────────── */}
        <section className="py-14 md:py-20 bg-white border-t border-gray-100">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="bg-gradient-to-br from-brand-navy to-brand-indigo rounded-3xl p-8 md:p-14 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.04]" style={{
                  backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }} />
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl" />
                <div className="relative z-10 max-w-xl mx-auto">
                  <p className="text-brand-blue/80 text-xs font-bold uppercase tracking-widest mb-3">Free Consultation</p>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    Have a Compliance Question?
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-7">
                    Our experts are available for a free consultation — no obligation, just clear answers to your tax and compliance questions.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={() => window.dispatchEvent(new Event("open-consultation"))}
                      className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full px-8 h-12 text-sm font-semibold shadow-lg shadow-brand-blue/30 transition-all hover:-translate-y-0.5 group"
                    >
                      Book Free Consultation
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                    <Link href="/contact"
                      className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/15 text-white rounded-full px-7 h-12 text-sm font-semibold transition-all"
                    >
                      Contact Us <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

      </main>
      <Footer />
      <ConsultationModal />
    </>
  );
}
