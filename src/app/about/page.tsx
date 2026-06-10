"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ConsultationModal from "@/components/sections/ConsultationModal";
import ConsultationButton from "@/components/ui/consultation-button";
import Image from "next/image";
import {
  ArrowRight,
  Target,
  Eye,
  Heart,
  ShieldCheck,
  Clock,
  Users,
  Lightbulb,
  TrendingUp,
  CheckCircle2,
  Star,
  Building2,
  BadgeCheck,
} from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const stats = [
  { value: "500+", label: "Businesses Served" },
  { value: "8+", label: "Years of Expertise" },
  { value: "98%", label: "Client Retention" },
  { value: "100%", label: "Compliance Focus" },
];

const mvp = [
  {
    num: "01",
    icon: Target,
    title: "Our Mission",
    desc: "To eliminate the compliance burden from Indian businesses by delivering accurate, timely, and affordable financial services — empowering entrepreneurs to focus on what they do best.",
    accent: "from-brand-blue to-cyan-500",
  },
  {
    num: "02",
    icon: Eye,
    title: "Our Vision",
    desc: "To be India's most trusted financial compliance and advisory partner — known for integrity, expertise, and measurable impact on every business we serve, regardless of size or stage.",
    accent: "from-brand-indigo to-purple-500",
  },
  {
    num: "03",
    icon: Heart,
    title: "Our Promise",
    desc: "We treat every client's business as our own. From your first registration to ongoing compliance, we bring the same dedication, transparency, and responsiveness — every single time.",
    accent: "from-emerald-500 to-teal-500",
  },
];

const industries = [
  "Information Technology & SaaS",
  "Manufacturing & Trading",
  "Retail & E-commerce",
  "Real Estate & Construction",
  "Healthcare & Pharmaceuticals",
  "Startups & Early-Stage Ventures",
];

const approach = [
  {
    icon: Users,
    title: "Client First",
    desc: "we explain everything in plain language, not jargon",
    color: "text-brand-blue",
    bg: "bg-brand-blue",
  },
  {
    icon: Clock,
    title: "Proactive",
    desc: "we alert you to compliance deadlines before they become penalties",
    color: "text-amber-400",
    bg: "bg-amber-500",
  },
  {
    icon: ShieldCheck,
    title: "Transparent",
    desc: "fixed pricing with no surprise bills",
    color: "text-emerald-400",
    bg: "bg-emerald-500",
  },
  {
    icon: BadgeCheck,
    title: "Dedicated",
    desc: "a named relationship manager for every client",
    color: "text-violet-400",
    bg: "bg-violet-500",
  },
  {
    icon: Lightbulb,
    title: "Tech-Enabled",
    desc: "modern tools for faster turnaround and real-time visibility",
    color: "text-rose-400",
    bg: "bg-rose-500",
  },
];

const milestones = [
  {
    year: "2016",
    title: "Born in India's Reform Wave",
    desc: "Founded in Hyderabad during the IBC Enactment and Demonetization — when businesses needed compliance experts most. We stepped in with structured bookkeeping and registration support.",
    tag: "Foundation",
  },
  {
    year: "2017",
    title: "GST Launch — At the Forefront",
    desc: "Managed GSTIN registrations, GSTR filings, ITC reconciliations, and HSN/SAC classifications for 150+ businesses when India's landmark GST replaced 17 indirect taxes on July 1.",
    tag: "GST Rollout",
  },
  {
    year: "2019",
    title: "Corporate Tax Cut Advisory",
    desc: "Led restructuring assessments for 80+ companies when the government slashed corporate tax to 22% — helping clients save significantly while staying fully compliant.",
    tag: "Tax Reform",
  },
  {
    year: "2020",
    title: "Digital-First Pivot During COVID",
    desc: "Navigated MCA's Fresh Start Scheme, extended GST deadlines, and Vivad Se Vishwas settlement for dozens of clients — all remotely, proving our cloud-first model at scale.",
    tag: "Digital Pivot",
  },
  {
    year: "2021",
    title: "Virtual CFO Services Launched",
    desc: "Launched dedicated Virtual CFO and MIS Reporting services for growth-stage startups. Simultaneously built documentation-heavy Faceless Assessment representation workflows.",
    tag: "New Service",
  },
  {
    year: "2023",
    title: "New Tax Regime Advisory Boom",
    desc: "Ran regime-comparison analyses for 300+ salaried professionals after Budget 2023 made the New Income Tax Regime the default. Crossed 400+ active clients across IT, manufacturing & healthcare.",
    tag: "400+ Clients",
  },
  {
    year: "2024",
    title: "Income Tax Migration Services",
    desc: "Pioneered seamless data migration for clients moving from legacy bookkeeping to advanced cloud-taxation frameworks, ensuring zero compliance gaps during the transition.",
    tag: "Tech-Adoption",
  },
  {
    year: "2024",
    title: "500+ Clients & Full-Suite Services",
    desc: "Crossed 500+ businesses served. Now a single destination for GST, Income Tax, MCA compliance, Virtual CFO, project finance, and investor-ready financials — all under one roof.",
    tag: "Milestone",
  },
];

const expertise = [
  "Income Tax & GST Filing",
  "ROC & MCA Compliance",
  "Business Registration (Pvt Ltd, LLP, OPC)",
  "TDS & Payroll Processing",
  "Virtual CFO & MIS Reporting",
  "Bookkeeping & Financial Statements",
  "Bank Loan Project Reports",
  "CMA Data & Subsidy Applications",
  "Tax Planning & Advisory",
  "Investor Readiness Support",
];

// ─── FadeIn ───────────────────────────────────────────────────────────────────

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="relative bg-[#FDF8F3] pt-28 md:pt-36 pb-0 overflow-hidden">
          {/* Grid pattern — same as homepage */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(33,150,211,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(33,150,211,0.06) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          {/* Radial fade — same as homepage */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,_transparent_30%,_#FDF8F3_80%)]" />

          {/* Soft blobs — same as homepage */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-brand-blue/[0.03] rounded-full blur-3xl" />
          <div className="absolute bottom-40 right-10 w-96 h-96 bg-brand-indigo/[0.04] rounded-full blur-3xl" />

          <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Announcement bar */}
            <div className="flex justify-center mb-6 animate-fade-in-up">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-brand-navy shadow-sm">
                📍 Hyderabad, India · Est. 2016
              </span>
            </div>

            <div className="max-w-4xl mx-auto text-center">
              <h1 className="animate-fade-in-up-d1 text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold text-brand-navy leading-[1.05] tracking-tight mb-6">
                Your Trusted <br />
                <span className="gradient-text">Financial Partner</span>
              </h1>
              <p className="animate-fade-in-up-d2 text-base md:text-lg text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed text-justify md:text-center">
                Since 2016, Finpro Consulting Services has simplified Compliance,
                Taxation, and Financial Advisory for 500+ businesses across India.
              </p>
            </div>

            {/* Stats bar */}
            <div className="animate-fade-in-up-d3 grid grid-cols-2 md:grid-cols-4 border border-gray-100 rounded-2xl overflow-hidden max-w-3xl mx-auto bg-white shadow-sm">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`px-6 py-7 text-center ${
                    i < stats.length - 1 ? "border-r border-gray-100" : ""
                  }`}
                >
                  <div className="text-3xl md:text-4xl font-bold text-brand-navy mb-1">
                    {s.value}
                  </div>
                  <div className="text-xs text-gray-400 font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom fade — same as homepage */}
          <div className="h-16 md:h-20 bg-gradient-to-b from-[#FDF8F3] to-white mt-16" />
        </section>

        {/* ── Our Story ─────────────────────────────────────────────────── */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

              {/* Left visual card */}
              <FadeIn className="relative">
                <div className="relative bg-gradient-to-br from-[#F0F7FF] to-white rounded-3xl border border-brand-blue/10 p-10 min-h-[400px] flex flex-col justify-between overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-brand-blue/[0.06] rounded-full blur-2xl" />

                  <div className="flex items-center justify-between mb-8">
                    <Image
                      src="/logo.png"
                      alt="Finpro"
                      width={140}
                      height={40}
                      className="h-10"
                      style={{ width: "auto" }}
                    />
                    <span className="text-[11px] font-bold text-brand-blue border border-brand-blue/20 bg-brand-blue/5 px-3 py-1.5 rounded-full">
                      Since 2016
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: Building2, val: "500+", label: "Businesses" },
                      { icon: Star, val: "98%", label: "Retention" },
                      { icon: BadgeCheck, val: "100%", label: "Compliance" },
                      { icon: TrendingUp, val: "8+ Yrs", label: "Experience" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm"
                      >
                        <item.icon className="w-5 h-5 text-brand-blue mb-2" />
                        <div className="text-xl font-bold text-brand-navy">
                          {item.val}
                        </div>
                        <div className="text-xs text-gray-400">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* left accent bar */}
                <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-1.5 h-24 bg-gradient-to-b from-brand-blue to-brand-indigo rounded-full" />
              </FadeIn>

              {/* Right text */}
              <div>
                <FadeIn>
                  <span className="inline-block text-brand-blue text-sm font-semibold tracking-widest uppercase mb-4">
                    Our Story
                  </span>
                  <h2 className="text-3xl md:text-4xl lg:text-[44px] font-bold text-brand-navy leading-[1.1] mb-6">
                    Built to Simplify{" "}
                    <span className="gradient-text">Indian Compliance</span>
                  </h2>
                </FadeIn>
                <FadeIn delay={0.1}>
                  <p className="text-gray-500 leading-relaxed mb-5 text-justify">
                    Finpro Consulting Services was founded in 2016 in Hyderabad
                    with a single, clear purpose: to make financial compliance
                    simple, accessible, and stress-free for Indian businesses of
                    all sizes.
                  </p>
                  <p className="text-gray-500 leading-relaxed mb-5 text-justify">
                    We saw too many businesses — especially startups and growing
                    SMEs — lose time, money, and peace of mind navigating complex
                    tax laws, GST obligations, and registration procedures. Finpro
                    was built to change that.
                  </p>
                  <p className="text-gray-500 leading-relaxed text-justify">
                    Today, we serve 500+ businesses across sectors — from
                    early-stage startups to mid-size enterprises — offering
                    end-to-end compliance, accounting, and financial advisory
                    services. Our team combines deep regulatory expertise with
                    a practical, client-first mindset.
                  </p>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* ── Mission Vision Promise ─────────────────────────────────────── */}
        <section className="py-20 md:py-28 bg-[#F8FAFC]">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-14">
              <span className="inline-block text-brand-blue text-sm font-semibold tracking-widest uppercase mb-3">
                What Drives Us
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy">
                Mission, Vision & Promise
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mvp.map((card, i) => (
                <FadeIn key={card.title} delay={0.1 * i}>
                  <div className="relative bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 h-full overflow-hidden group">
                    {/* large number bg */}
                    <span className="absolute -top-4 -right-2 text-[88px] font-black text-gray-50 select-none leading-none group-hover:text-gray-100 transition-colors duration-300">
                      {card.num}
                    </span>
                    {/* top gradient bar */}
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.accent} rounded-t-3xl`} />

                    <div className="relative z-10">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.accent} flex items-center justify-center mb-6 shadow-lg`}>
                        <card.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-brand-navy mb-3">
                        {card.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed text-justify">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Industries We Serve ───────────────────────────────────────── */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-14 max-w-2xl mx-auto">
              <span className="inline-block text-brand-blue text-sm font-semibold tracking-widest uppercase mb-3">
                Industries We Serve
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy mb-4">
                Built for Your Industry
              </h2>
              <p className="text-gray-500 leading-relaxed">
                We bring deep, sector-specific knowledge to every engagement:
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-4xl mx-auto">
                {industries.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.04 * i, duration: 0.4 }}
                    className="flex items-center gap-3 bg-[#F8FAFC] rounded-xl px-4 py-3.5 border border-gray-100 shadow-sm hover:shadow-md hover:border-brand-blue/20 transition-all duration-200 group"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                    <span className="text-sm text-brand-navy font-medium group-hover:text-brand-blue transition-colors">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── Our Approach ──────────────────────────────────────────────── */}
        <section className="py-20 md:py-28 bg-brand-navy relative overflow-hidden">
          {/* grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-indigo/20 rounded-full blur-3xl" />

          <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
            <FadeIn className="mb-14">
              <span className="inline-block text-brand-blue text-sm font-semibold tracking-widest uppercase mb-3">
                What Sets Us Apart
              </span>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
                  Our Approach
                </h2>
                <p className="text-white/40 text-sm max-w-xs md:text-right leading-relaxed">
                  Five principles that define how we work with every client.
                </p>
              </div>
            </FadeIn>

            <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
              {approach.map((v, i) => (
                <FadeIn
                  key={v.title}
                  delay={0.07 * i}
                  className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.67rem)]"
                >
                  <div className="group flex items-start gap-4 p-6 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-all duration-300 h-full">
                    <div
                      className={`w-10 h-10 rounded-xl ${v.bg}/20 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <v.icon className={`w-5 h-5 ${v.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-white/70 leading-relaxed">
                        <span className="font-bold text-white">{v.title}</span>
                        {" — "}
                        {v.desc}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Milestones ────────────────────────────────────────────────── */}
        <section className="py-20 md:py-28 bg-white overflow-hidden">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-16">
              <span className="inline-block text-brand-blue text-sm font-semibold tracking-widest uppercase mb-3">
                Our Journey
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy">
                Key Milestones
              </h2>
            </FadeIn>

            <div className="relative max-w-4xl mx-auto">
              {/* center spine desktop */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-blue/30 via-brand-indigo/20 to-transparent -translate-x-1/2" />

              {/* mobile left spine */}
              <div className="md:hidden absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-brand-blue/30 to-transparent" />

              <div className="space-y-10 md:space-y-0">
                {milestones.map((m, i) => {
                  const isLeft = i % 2 === 0;
                  return (
                    <FadeIn key={m.title} delay={0.08 * i}>
                      <div
                        className={`relative md:flex md:items-center md:mb-10 ${
                          isLeft ? "" : "md:flex-row-reverse"
                        }`}
                      >
                        {/* content card */}
                        <div
                          className={`md:w-[calc(50%-28px)] pl-12 md:pl-0 ${
                            isLeft ? "md:pr-8 md:text-right" : "md:pl-8"
                          }`}
                        >
                          <div
                            className={`inline-flex items-center gap-2 mb-3 ${
                              isLeft ? "md:flex-row-reverse" : ""
                            }`}
                          >
                            <span className="text-[11px] font-bold text-brand-blue bg-brand-blue/8 border border-brand-blue/15 px-2.5 py-1 rounded-full">
                              {m.tag}
                            </span>
                            <span className="text-xs text-gray-400 font-medium">
                              {m.year}
                            </span>
                          </div>
                          <div className="bg-[#F8FAFC] rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow duration-300">
                            <h3 className="text-base font-bold text-brand-navy mb-2">
                              {m.title}
                            </h3>
                            <p className="text-sm text-gray-500 leading-relaxed text-justify">
                              {m.desc}
                            </p>
                          </div>
                        </div>

                        {/* center dot — desktop */}
                        <div className="hidden md:flex md:w-14 md:shrink-0 md:justify-center">
                          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-brand-blue to-brand-indigo ring-4 ring-white shadow-lg shadow-brand-blue/20" />
                        </div>

                        {/* spacer */}
                        <div className="hidden md:block md:w-[calc(50%-28px)]" />

                        {/* dot — mobile */}
                        <div className="md:hidden absolute left-[11px] top-8 w-3 h-3 rounded-full bg-brand-blue ring-4 ring-white shadow" />
                      </div>
                    </FadeIn>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── Expertise ─────────────────────────────────────────────────── */}
        <section className="py-20 md:py-28 bg-[#F8FAFC]">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">

              {/* Sticky heading */}
              <div className="lg:col-span-2 lg:sticky lg:top-28">
                <FadeIn>
                  <span className="inline-block text-brand-blue text-sm font-semibold tracking-widest uppercase mb-4">
                    What We Do
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-5 leading-tight">
                    Complete Financial{" "}
                    <span className="gradient-text">Coverage</span>
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8">
                    From first registration to investor-ready financials — we
                    handle every aspect of your compliance under one roof.
                  </p>
                  <ConsultationButton className="bg-brand-navy hover:bg-brand-navy/90 text-white rounded-full px-6 h-11 text-sm font-semibold group">
                    <span className="inline-flex items-center gap-2 whitespace-nowrap">
                      Get Free Consultation
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </ConsultationButton>
                </FadeIn>
              </div>

              {/* Expertise grid */}
              <FadeIn delay={0.1} className="lg:col-span-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {expertise.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.04 * i, duration: 0.4 }}
                      className="flex items-center gap-3 bg-white rounded-xl px-4 py-3.5 border border-gray-100 shadow-sm hover:shadow-md hover:border-brand-blue/20 transition-all duration-200 group"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                      <span className="text-sm text-brand-navy font-medium group-hover:text-brand-blue transition-colors">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────────────────── */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="relative bg-brand-navy rounded-3xl overflow-hidden">
                {/* dot pattern */}
                <div
                  className="absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, #fff 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="absolute top-0 left-0 w-80 h-80 bg-brand-blue/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-indigo/30 rounded-full blur-3xl" />

                <div className="relative z-10 px-8 md:px-16 py-16 md:py-20">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div className="max-w-xl">
                      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                        Let&apos;s Build Your Compliance Foundation
                      </h2>
                      <p className="text-white/50 leading-relaxed">
                        Whether you&apos;re just starting out or looking to
                        optimise an established business, our team is ready to
                        help. Book a free 30-minute consultation — no
                        commitment required.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col gap-4 shrink-0">
                      <ConsultationButton className="bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full px-8 h-12 text-sm font-semibold shadow-lg shadow-brand-blue/30 transition-all hover:-translate-y-0.5 group whitespace-nowrap">
                        <span className="inline-flex items-center gap-2">
                          Book Free Consultation
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </ConsultationButton>
                      <div className="flex items-center gap-2">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                        ))}
                        <span className="text-white/40 text-xs">98% client satisfaction</span>
                      </div>
                    </div>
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
