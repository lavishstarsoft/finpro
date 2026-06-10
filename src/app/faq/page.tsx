"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ConsultationModal from "@/components/sections/ConsultationModal";
import ConsultationButton from "@/components/ui/consultation-button";
import {
  FileText,
  Building2,
  TrendingUp,
  BookOpen,
  Landmark,
  HelpCircle,
  ChevronDown,
  Search,
  ArrowRight,
  MessageSquare,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type FaqItem = {
  _id: string;
  category: string;
  question: string;
  answer: string;
};

type CategoryConfig = {
  id: string;
  label: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  activeBg: string;
};

type ApiCategory = {
  name: string;
  icon: string;
  color: string;
};

// ─── Icon + Color mapping ─────────────────────────────────────────────────────

const ICON_MAP: Record<string, React.ElementType> = {
  HelpCircle, FileText, Building2, TrendingUp, BookOpen, Landmark,
};

const COLOR_MAP: Record<string, { color: string; bg: string; activeBg: string }> = {
  blue:    { color: "text-blue-600",    bg: "bg-blue-500/10",    activeBg: "bg-blue-600" },
  sky:     { color: "text-sky-600",     bg: "bg-sky-500/10",     activeBg: "bg-sky-600" },
  indigo:  { color: "text-indigo-600",  bg: "bg-indigo-500/10",  activeBg: "bg-indigo-600" },
  emerald: { color: "text-emerald-600", bg: "bg-emerald-500/10", activeBg: "bg-emerald-600" },
  amber:   { color: "text-amber-600",   bg: "bg-amber-500/10",   activeBg: "bg-amber-600" },
  rose:    { color: "text-rose-600",    bg: "bg-rose-500/10",    activeBg: "bg-rose-600" },
  purple:  { color: "text-purple-600",  bg: "bg-purple-500/10",  activeBg: "bg-purple-600" },
  teal:    { color: "text-teal-600",    bg: "bg-teal-500/10",    activeBg: "bg-teal-600" },
  orange:  { color: "text-orange-600",  bg: "bg-orange-500/10",  activeBg: "bg-orange-600" },
  gray:    { color: "text-gray-600",    bg: "bg-gray-100",       activeBg: "bg-gray-600" },
};

function apiCatToStyle(cat: ApiCategory): CategoryConfig {
  const colors = COLOR_MAP[cat.color] || COLOR_MAP.gray;
  return {
    id: cat.name.toLowerCase().replace(/\s+/g, "-"),
    label: cat.name,
    icon: ICON_MAP[cat.icon] || HelpCircle,
    ...colors,
  };
}

function getStyleFallback(catName: string): CategoryConfig {
  return {
    id: catName.toLowerCase().replace(/\s+/g, "-"),
    label: catName,
    icon: HelpCircle,
    ...COLOR_MAP.gray,
  };
}

// ─── FadeIn ───────────────────────────────────────────────────────────────────

function FadeIn({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }} className={className}>
      {children}
    </motion.div>
  );
}

// ─── FAQ Accordion Item ───────────────────────────────────────────────────────

function FaqAccordion({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.04 * index }}
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
        open ? "border-brand-blue/30 shadow-md shadow-brand-blue/5" : "border-gray-100 hover:border-gray-200"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 px-6 py-5 text-left bg-white hover:bg-gray-50/50 transition-colors"
      >
        <span className={`text-sm font-semibold leading-snug transition-colors ${open ? "text-brand-blue" : "text-brand-navy"}`}>
          {q}
        </span>
        <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 mt-0.5 ${
          open ? "bg-brand-blue text-white rotate-180" : "bg-gray-100 text-gray-400"
        }`}>
          <ChevronDown className="w-4 h-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div className="px-6 pb-5 pt-1 bg-white">
              <div className="h-px bg-gray-100 mb-4" />
              <p className="text-sm text-gray-500 leading-relaxed text-justify">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── FAQ JSON-LD ────────────────────────────────────────────────────────────

function FaqJsonLd({ faqs }: { faqs: FaqItem[] }) {
  if (faqs.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [allFaqs, setAllFaqs] = useState<FaqItem[]>([]);
  const [apiCategories, setApiCategories] = useState<ApiCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/faqs").then((r) => r.json()),
      fetch("/api/faq-categories").then((r) => r.json()),
    ])
      .then(([faqData, catData]) => {
        const items: FaqItem[] = Array.isArray(faqData) ? faqData : [];
        const cats: ApiCategory[] = Array.isArray(catData) ? catData : [];
        setAllFaqs(items);
        setApiCategories(cats);
        if (items.length > 0) {
          const catNames = Array.from(new Set(items.map((f: FaqItem) => f.category)));
          setActiveCategory(catNames[0] || "");
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Build categories from FAQ data + API category styles
  const categoryNames = Array.from(new Set(allFaqs.map((f) => f.category)));
  const categories = categoryNames.map((name) => {
    const apiCat = apiCategories.find((c) => c.name === name);
    const style = apiCat ? apiCatToStyle(apiCat) : getStyleFallback(name);
    return { ...style, faqs: allFaqs.filter((f) => f.category === name) };
  });

  const current = categories.find((c) => c.label === activeCategory) || categories[0];

  const filteredFaqs = searchQuery.trim()
    ? allFaqs
        .filter(
          (f: FaqItem) =>
            f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            f.answer.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .map((f: FaqItem) => ({ q: f.question, a: f.answer, category: f.category }))
    : current
    ? current.faqs.map((f: FaqItem) => ({ q: f.question, a: f.answer, category: current.label }))
    : [];

  return (
    <>
      <FaqJsonLd faqs={allFaqs} />
      <Navbar />
      <main>

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="relative bg-[#FDF8F3] pt-28 md:pt-36 pb-0 overflow-hidden">
          <div className="absolute inset-0" style={{
            backgroundImage: "linear-gradient(rgba(33,150,211,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(33,150,211,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }} />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,_transparent_30%,_#FDF8F3_80%)]" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-brand-blue/[0.03] rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-indigo/[0.04] rounded-full blur-3xl" />

          <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-2xl mx-auto text-center">
              <div className="mb-5 animate-fade-in-up">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-brand-navy shadow-sm">
                  32+ Questions Answered
                </span>
              </div>
              <h1 className="animate-fade-in-up-d1 text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-brand-navy leading-[1.08] tracking-tight mb-5">
                Frequently Asked <br />
                <span className="gradient-text">Questions</span>
              </h1>
              <p className="animate-fade-in-up-d2 text-base md:text-lg text-gray-500 max-w-xl mx-auto mb-8 leading-relaxed text-justify md:text-center">
                Quick answers to the most common questions about GST, income tax,
                business registration, and financial compliance in India.
              </p>

              {/* Search bar */}
              <div className="animate-fade-in-up-d3 relative max-w-lg mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-5 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm text-brand-navy placeholder:text-gray-400 shadow-sm focus:outline-none focus:border-brand-blue/50 focus:ring-2 focus:ring-brand-blue/10 transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-brand-navy"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="h-16 md:h-20 bg-gradient-to-b from-[#FDF8F3] to-white mt-12" />
        </section>

        {/* ── FAQ Body ──────────────────────────────────────────────────── */}
        <section className="py-12 md:py-20 bg-white">
          <div className="container-max px-4 sm:px-6 lg:px-8">

            {loading ? (
              <div className="flex items-center justify-center h-40">
                <div className="w-7 h-7 border-4 border-brand-blue border-t-transparent rounded-full animate-spin" />
              </div>
            ) : searchQuery.trim() ? (
              /* ── Search Results ──────────────────────────────────────── */
              <FadeIn>
                <p className="text-sm text-gray-400 mb-6">
                  {filteredFaqs.length} result{filteredFaqs.length !== 1 ? "s" : ""} for{" "}
                  <span className="font-semibold text-brand-navy">"{searchQuery}"</span>
                </p>
                {filteredFaqs.length === 0 ? (
                  <div className="text-center py-20">
                    <HelpCircle className="w-10 h-10 text-gray-200 mx-auto mb-4" />
                    <p className="text-gray-400 text-sm">No questions found. Try different keywords.</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-w-3xl mx-auto">
                    {filteredFaqs.map((f, i) => (
                      <div key={i}>
                        <p className="text-[10px] font-bold text-brand-blue tracking-widest uppercase mb-1.5 px-1">
                          {f.category}
                        </p>
                        <FaqAccordion q={f.q} a={f.a} index={i} />
                      </div>
                    ))}
                  </div>
                )}
              </FadeIn>
            ) : (
              /* ── Categorised FAQs ────────────────────────────────────── */
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

                {/* Category sidebar */}
                <FadeIn className="lg:w-56 shrink-0">
                  <p className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mb-3 px-1">
                    Categories
                  </p>
                  <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
                    {categories.map((cat) => {
                      const isActive = activeCategory === cat.label;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => setActiveCategory(cat.label)}
                          className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap w-full text-left ${
                            isActive
                              ? `${cat.activeBg} text-white shadow-md`
                              : "text-brand-navy hover:bg-gray-50 border border-gray-100"
                          }`}
                        >
                          <cat.icon className="w-4 h-4 shrink-0" />
                          {cat.label}
                          <span className={`ml-auto text-[11px] font-bold px-1.5 py-0.5 rounded-full ${
                            isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-400"
                          }`}>
                            {cat.faqs.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </FadeIn>

                {/* FAQ list */}
                <div className="flex-1 min-w-0">
                  {current && (
                    <FadeIn key={activeCategory}>
                      {/* Category header */}
                      <div className="flex items-center gap-3 mb-6">
                        <div className={`w-10 h-10 rounded-xl ${current.bg} flex items-center justify-center`}>
                          <current.icon className={`w-5 h-5 ${current.color}`} />
                        </div>
                        <div>
                          <h2 className="text-lg font-bold text-brand-navy">{current.label}</h2>
                          <p className="text-xs text-gray-400">{current.faqs.length} questions</p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {current.faqs.map((faq, i) => (
                          <FaqAccordion key={faq._id} q={faq.question} a={faq.answer} index={i} />
                        ))}
                      </div>
                    </FadeIn>
                  )}
                </div>

              </div>
            )}
          </div>
        </section>

        {/* ── Still Have Questions ──────────────────────────────────────── */}
        <section className="py-16 md:py-20 bg-[#F8FAFC]">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="relative bg-brand-navy rounded-3xl overflow-hidden px-8 md:px-14 py-14 md:py-16">
                <div className="absolute inset-0 opacity-[0.05]" style={{
                  backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }} />
                <div className="absolute top-0 right-0 w-72 h-72 bg-brand-blue/15 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-indigo/20 rounded-full blur-3xl" />

                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mx-auto md:mx-0 mb-4">
                      <MessageSquare className="w-7 h-7 text-brand-blue" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      Still Have Questions?
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed max-w-sm text-justify md:text-left mx-auto md:mx-0">
                      Can&apos;t find what you&apos;re looking for? Talk to our experts — we&apos;re
                      happy to help with any compliance, tax, or registration query.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                    <ConsultationButton className="bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full px-7 h-11 text-sm font-semibold shadow-lg shadow-brand-blue/30 transition-all hover:-translate-y-0.5 group">
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        Book Free Consultation
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </ConsultationButton>
                    <a
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white rounded-full px-7 h-11 text-sm font-semibold transition-all whitespace-nowrap"
                    >
                      Contact Us
                    </a>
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
