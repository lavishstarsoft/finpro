"use client";

import { useRef, useEffect, useState, use } from "react";
import { notFound } from "next/navigation";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ConsultationModal from "@/components/sections/ConsultationModal";
import { Clock, ArrowLeft, ArrowRight, User, Calendar, ChevronRight, Loader2 } from "lucide-react";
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
  authorRole?: string;
  content: { html: string } | string;
  status: string;
  relatedPosts?: BlogPost[];
  popularPosts?: BlogPost[];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const catDot: Record<string, string> = {
  "GST & Indirect Tax":    "bg-sky-400",
  "Income Tax":            "bg-brand-blue",
  "Business Registration": "bg-brand-indigo",
  "Virtual CFO":           "bg-emerald-400",
  "Compliance":            "bg-rose-400",
  "Audit & Assurance":     "bg-purple-400",
  "Payroll & HR":          "bg-amber-400",
};

const catPill: Record<string, string> = {
  "GST & Indirect Tax":    "bg-sky-50 text-sky-600",
  "Income Tax":            "bg-blue-50 text-brand-blue",
  "Business Registration": "bg-indigo-50 text-brand-indigo",
  "Virtual CFO":           "bg-emerald-50 text-emerald-600",
  "Compliance":            "bg-rose-50 text-rose-600",
  "Audit & Assurance":     "bg-purple-50 text-purple-600",
  "Payroll & HR":          "bg-amber-50 text-amber-600",
};

const catGradient: Record<string, string> = {
  "GST & Indirect Tax":    "from-sky-500 to-cyan-400",
  "Income Tax":            "from-brand-blue to-cyan-500",
  "Business Registration": "from-brand-indigo to-purple-500",
  "Virtual CFO":           "from-emerald-500 to-teal-400",
  "Compliance":            "from-rose-500 to-pink-400",
  "Audit & Assurance":     "from-purple-500 to-violet-400",
  "Payroll & HR":          "from-amber-500 to-orange-400",
};

const authorColors = ["bg-brand-blue", "bg-brand-indigo", "bg-emerald-500", "bg-sky-500", "bg-rose-500", "bg-amber-500"];
function authorColor(name: string) {
  if (!name) return authorColors[0];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % authorColors.length;
  return authorColors[h];
}
function authorInitials(name: string) {
  if (!name) return "FP";
  return name.replace(/^(CA|CS|Mr|Ms|Dr)\.?\s*/i, "").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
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

// ─── Reading Progress Bar ─────────────────────────────────────────────────────

function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent">
      <motion.div
        className="h-full bg-gradient-to-r from-brand-blue to-brand-indigo"
        style={{ width: `${progress}%` }}
        transition={{ duration: 0.05 }}
      />
    </div>
  );
}

// ─── Sidebar Popular Posts ─────────────────────────────────────────────────────

function PopularPosts({ posts }: { posts: BlogPost[] }) {
  if (!posts || posts.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
        <div className="w-1 h-4 rounded-full bg-brand-blue" />
        <h3 className="text-sm font-bold text-brand-navy">Popular Articles</h3>
      </div>
      <div className="divide-y divide-gray-50">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex gap-3 p-4 hover:bg-gray-50/60 transition-colors">
            <div className="relative w-16 h-14 rounded-xl overflow-hidden shrink-0">
              <Image src={p.image || "/placeholder-blog.jpg"} alt={p.title} fill sizes="64px" className="object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex-1 min-w-0">
              <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full mb-1.5 ${catPill[p.category] ?? "bg-gray-100 text-gray-500"}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${catDot[p.category] ?? "bg-gray-400"}`} />
                {p.category}
              </span>
              <p className="text-[12px] font-semibold text-brand-navy leading-snug group-hover:text-brand-blue transition-colors line-clamp-2">
                {p.title}
              </p>
              <p className="text-[11px] text-gray-400 mt-1 flex items-center gap-1">
                <Clock className="w-3 h-3" />{p.readTime}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ─── Related Card ─────────────────────────────────────────────────────────────

function RelatedCard({ post, index }: { post: BlogPost; index: number }) {
  const authorName = post.author || "Finpro Team";

  return (
    <FadeIn delay={0.07 * index}>
      <Link href={`/blog/${post.slug}`} className="group block h-full">
        <div className="h-full bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:border-brand-blue/10 hover:-translate-y-1 transition-all duration-300 flex flex-col">
          {/* Image */}
          <div className="relative h-44 shrink-0 overflow-hidden">
            <Image src={post.image || "/placeholder-blog.jpg"} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <div className="absolute bottom-3 left-3">
              <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${catPill[post.category] ?? "bg-gray-100 text-gray-500"} backdrop-blur-sm`}>
                <span className={`w-1.5 h-1.5 rounded-full ${catDot[post.category] ?? "bg-gray-400"}`} />
                {post.category}
              </span>
            </div>
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white text-[11px] font-medium">
                <Clock className="w-3 h-3" />{post.readTime}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5 flex flex-col flex-1">
            <h3 className="text-sm font-bold text-brand-navy leading-snug mb-2 group-hover:text-brand-blue transition-colors line-clamp-2 flex-1">
              {post.title}
            </h3>
            <p className="text-[12px] text-gray-400 leading-relaxed line-clamp-2 mb-4">
              {post.excerpt}
            </p>
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full ${authorColor(authorName)} flex items-center justify-center text-white text-[9px] font-bold`}>
                  {authorInitials(authorName)}
                </div>
                <span className="text-[11px] text-gray-400">{authorName}</span>
              </div>
              <span className="text-[11px] font-semibold text-brand-blue group-hover:underline flex items-center gap-0.5">
                Read More <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </FadeIn>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFoundState, setNotFoundState] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`/api/blogs/slug/${slug}`);
        if (!response.ok) {
          if (response.status === 404) {
            setNotFoundState(true);
            return;
          }
          throw new Error("Failed to fetch");
        }
        const data = await response.json();
        setPost(data);
      } catch (error) {
        console.error("Error fetching blog:", error);
        setNotFoundState(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  if (notFoundState) {
    notFound();
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="bg-[#F8FAFC] min-h-screen pt-32">
          <div className="flex flex-col items-center justify-center gap-4 py-20">
            <Loader2 className="w-8 h-8 text-brand-blue animate-spin" />
            <p className="text-gray-500 text-sm">Loading article...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!post) return null;

  const authorName = post.author || "Finpro Team";
  const authorRoleText = post.authorRole || "Tax Expert";
  const gradient = catGradient[post.category] ?? "from-brand-blue to-brand-indigo";
  const contentHtml = typeof post.content === "string" ? post.content : post.content?.html || "";

  return (
    <>
      <ReadingProgress />
      <Navbar />
      <main className="bg-[#F8FAFC]">

        {/* ── Hero Image with Title Overlay ─────────────────────────────── */}
        <section className="relative w-full h-[360px] md:h-[500px] lg:h-[560px] overflow-hidden mt-16 md:mt-[68px]">
          {/* Background image */}
          <Image
            src={post.image || "/placeholder-blog.jpg"}
            alt={post.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />

          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/50 to-brand-navy/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/40 to-transparent" />

          {/* Content overlay */}
          <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-10 lg:p-14">
            {/* Top: back link */}
            <div className="mt-4 md:mt-6">
              <Link href="/blog" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors group bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/15">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                Back to Blog
              </Link>
            </div>

            {/* Bottom: title + meta */}
            <div className="max-w-3xl">
              {/* Badges */}
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${catPill[post.category] ?? "bg-gray-100 text-gray-600"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${catDot[post.category] ?? "bg-gray-400"}`} />
                  {post.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-bold text-white leading-tight tracking-tight mb-4 drop-shadow-sm">
                {post.title}
              </h1>

              {/* Author + meta row */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className={`w-9 h-9 rounded-full ${authorColor(authorName)} flex items-center justify-center text-white text-[12px] font-bold shrink-0 border-2 border-white/20`}>
                  {authorInitials(authorName)}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold leading-tight">{authorName}</p>
                  <p className="text-white/50 text-xs">{authorRoleText}</p>
                </div>
                <div className="flex items-center gap-3 ml-2 md:ml-4 flex-wrap">
                  <span className="flex items-center gap-1.5 text-white/50 text-xs">
                    <Calendar className="w-3.5 h-3.5" />{post.date}
                  </span>
                  <span className="flex items-center gap-1.5 text-white/50 text-xs">
                    <Clock className="w-3.5 h-3.5" />{post.readTime}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Article Body + Sidebar ────────────────────────────────────── */}
        <section className="py-12 md:py-16">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-10 xl:gap-14">

              {/* ── Main Content ─────────────────────────────────────── */}
              <div className="flex-1 min-w-0">

                {/* Intro highlight */}
                <FadeIn>
                  <div className="border-l-4 border-brand-blue bg-white rounded-r-2xl px-6 py-5 mb-8 shadow-sm">
                    <p className="text-base text-brand-navy/80 leading-relaxed font-medium">
                      {post.excerpt}
                    </p>
                  </div>
                </FadeIn>

                {/* Content - Rendered HTML */}
                <FadeIn>
                  <div
                    className="prose prose-lg max-w-none prose-headings:text-brand-navy prose-headings:font-bold prose-p:text-gray-600 prose-p:leading-relaxed prose-a:text-brand-blue prose-strong:text-brand-navy prose-img:rounded-xl prose-blockquote:border-l-brand-blue prose-blockquote:bg-gray-50 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r-xl"
                    dangerouslySetInnerHTML={{ __html: contentHtml }}
                  />
                </FadeIn>

                {/* Divider */}
                <div className="my-10 flex items-center gap-4">
                  <div className="flex-1 h-px bg-gray-200" />
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 shadow`}>
                    <span className="text-white text-sm font-bold">F</span>
                  </div>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>

                {/* Author card */}
                <FadeIn>
                  <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-start gap-5 shadow-sm">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 shadow`}>
                      <span className="text-white text-xl font-bold">{authorInitials(authorName)}</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">Written by</p>
                      <p className="text-base font-bold text-brand-navy mb-0.5">{authorName}</p>
                      <p className="text-sm text-gray-400 mb-3">{authorRoleText} · Finpro Consulting & Outsourcing</p>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        Our experts at Finpro bring years of hands-on experience in Indian taxation, GST, and compliance advisory — helping 500+ businesses navigate complex regulations every day.
                      </p>
                    </div>
                  </div>
                </FadeIn>

                {/* Inline CTA */}
                <FadeIn delay={0.1} className="mt-8">
                  <div className="bg-gradient-to-br from-brand-navy to-brand-indigo rounded-2xl p-8 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.05]" style={{
                      backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }} />
                    <div className="absolute top-0 right-0 w-40 h-40 bg-brand-blue/20 rounded-full blur-3xl" />
                    <div className="relative z-10">
                      <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-2">Need Expert Advice?</p>
                      <h3 className="text-xl font-bold text-white mb-4">
                        Talk to Our Experts — Free Consultation
                      </h3>
                      <button
                        onClick={() => window.dispatchEvent(new Event("open-consultation"))}
                        className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full px-7 h-11 text-sm font-semibold shadow-lg shadow-brand-blue/30 transition-all hover:-translate-y-0.5 group"
                      >
                        Book Free Consultation
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </FadeIn>
              </div>

              {/* ── Sidebar ──────────────────────────────────────────── */}
              <aside className="w-full lg:w-[300px] xl:w-[320px] shrink-0 space-y-6">

                {/* Popular Posts */}
                <FadeIn>
                  <PopularPosts posts={post.popularPosts || []} />
                </FadeIn>

                {/* Categories card */}
                <FadeIn delay={0.1}>
                  <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                    <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
                      <div className="w-1 h-4 rounded-full bg-brand-indigo" />
                      <h3 className="text-sm font-bold text-brand-navy">Browse Topics</h3>
                    </div>
                    <div className="p-4 flex flex-wrap gap-2">
                      {["GST & Indirect Tax", "Income Tax", "Business Registration", "Virtual CFO", "Compliance"].map((cat) => (
                        <Link
                          key={cat}
                          href={`/blog?category=${encodeURIComponent(cat)}`}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold border transition-all hover:scale-[1.02] ${catPill[cat] ?? "bg-gray-100 text-gray-500"} border-transparent hover:shadow-sm`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${catDot[cat] ?? "bg-gray-400"}`} />
                          {cat}
                        </Link>
                      ))}
                    </div>
                  </div>
                </FadeIn>

                {/* Sticky sidebar CTA */}
                <FadeIn delay={0.15}>
                  <div className="bg-gradient-to-br from-brand-blue to-brand-indigo rounded-2xl p-6 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.07]" style={{
                      backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                    }} />
                    <div className="relative z-10">
                      <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center mx-auto mb-3">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-base font-bold text-white mb-2">Free Tax Consultation</h4>
                      <p className="text-white/60 text-xs leading-relaxed mb-4">
                        Get personalized advice from our CA experts. No obligation.
                      </p>
                      <button
                        onClick={() => window.dispatchEvent(new Event("open-consultation"))}
                        className="w-full bg-white text-brand-blue hover:bg-white/90 rounded-xl px-4 h-10 text-sm font-bold transition-all hover:-translate-y-0.5 shadow"
                      >
                        Book Free Session
                      </button>
                    </div>
                  </div>
                </FadeIn>
              </aside>
            </div>
          </div>
        </section>

        {/* ── Similar Articles ──────────────────────────────────────────── */}
        {post.relatedPosts && post.relatedPosts.length > 0 && (
          <section className="py-14 md:py-20 bg-white border-t border-gray-100">
            <div className="container-max px-4 sm:px-6 lg:px-8">
              <FadeIn className="flex items-end justify-between mb-8 flex-wrap gap-4">
                <div>
                  <p className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-1">Keep Reading</p>
                  <h2 className="text-2xl md:text-3xl font-bold text-brand-navy">Similar Articles for You</h2>
                </div>
                <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-blue transition-colors group">
                  View All Articles
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </FadeIn>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {post.relatedPosts.map((rp, i) => (
                  <RelatedCard key={rp.slug} post={rp} index={i} />
                ))}
              </div>
            </div>
          </section>
        )}

      </main>
      <Footer />
      <ConsultationModal />
    </>
  );
}
