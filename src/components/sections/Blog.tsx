"use client";

import { useEffect, useState } from "react";
import { Calendar, ArrowRight, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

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

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        const published = (Array.isArray(data) ? data : []).filter(
          (p: BlogPost) => p.status === "published"
        );
        // Take latest 5
        setPosts(published.slice(0, 5));
      })
      .catch((err) => console.error("Failed to load blogs for homepage", err))
      .finally(() => setLoading(false));
  }, []);

  const topPosts = posts.slice(0, 3);
  const bottomLeft = posts[3];
  const bottomRight = posts[4];

  return (
    <section className="py-20 md:py-28 bg-[#F8FAFC]">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-brand-blue text-sm font-semibold tracking-wider uppercase mb-2 block">
              Our Blog
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-brand-navy leading-tight">
              Latest Insights & Updates
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-brand-indigo hover:text-brand-blue transition-colors shrink-0"
          >
            View all
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-8 h-8 text-brand-blue animate-spin" />
            <p className="text-sm text-gray-500">Loading latest insights...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500">No blog posts available yet.</p>
          </div>
        ) : (
          <>
            {/* Top row */}
            {topPosts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {topPosts.map((post, i) => (
                  <motion.div
                    key={post._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link href={`/blog/${post.slug}`} className="group block h-full">
                      <article className="h-full flex flex-col">
                        <div className="relative h-48 md:h-52 rounded-2xl overflow-hidden mb-4 shrink-0">
                          <Image
                            src={post.image || "/placeholder-blog.jpg"}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2.5">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </div>
                        <h3 className="text-base font-bold text-brand-navy leading-snug mb-2 group-hover:text-brand-blue transition-colors duration-300 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mt-auto">
                          {post.excerpt}
                        </p>
                      </article>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Bottom row */}
            {(bottomLeft || bottomRight) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bottomLeft && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <Link href={`/blog/${bottomLeft.slug}`} className="group block h-full">
                      <article className="h-full flex flex-col">
                        <div className="relative h-56 md:h-64 rounded-2xl overflow-hidden mb-4 shrink-0">
                          <Image
                            src={bottomLeft.image || "/placeholder-blog.jpg"}
                            alt={bottomLeft.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2.5">
                          <Calendar className="w-3 h-3" />
                          {bottomLeft.date}
                        </div>
                        <h3 className="text-lg font-bold text-brand-navy leading-snug mb-2 group-hover:text-brand-blue transition-colors duration-300">
                          {bottomLeft.title}
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mt-auto">
                          {bottomLeft.excerpt}
                        </p>
                      </article>
                    </Link>
                  </motion.div>
                )}

                {bottomRight && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                  >
                    <Link href={`/blog/${bottomRight.slug}`} className="group block h-full">
                      <article className="h-full flex flex-col md:flex-row gap-5 items-start">
                        <div className="relative w-full md:w-1/2 h-56 md:h-full min-h-[200px] rounded-2xl overflow-hidden shrink-0">
                          <Image
                            src={bottomRight.image || "/placeholder-blog.jpg"}
                            alt={bottomRight.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 25vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex flex-col justify-center py-2 h-full">
                          <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2.5">
                            <Calendar className="w-3 h-3" />
                            {bottomRight.date}
                          </div>
                          <h3 className="text-lg font-bold text-brand-navy leading-snug mb-2 group-hover:text-brand-blue transition-colors duration-300">
                            {bottomRight.title}
                          </h3>
                          <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
                            {bottomRight.excerpt}
                          </p>
                        </div>
                      </article>
                    </Link>
                  </motion.div>
                )}
              </div>
            )}
          </>
        )}

        {/* Mobile "View all" */}
        <div className="md:hidden text-center mt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-indigo"
          >
            View all
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
