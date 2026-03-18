"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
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
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Clock,
  Users,
  Star,
  Phone,
} from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const services = [
  {
    id: "tax",
    icon: FileText,
    title: "Income Tax, GST, ROC & Payroll",
    short: "End-to-end direct & indirect tax compliance and filing.",
    accent: "from-brand-blue to-cyan-400",
    iconBg: "bg-brand-blue/10",
    iconColor: "text-brand-blue",
    borderHover: "hover:border-brand-blue/30",
    items: [
      { name: "Income Tax Returns (ITR 1 – 6)", desc: "Filing for individuals, firms, LLPs, and companies with full review." },
      { name: "GST Registration & Filing", desc: "New GST registration, GSTR-1, GSTR-3B, GSTR-9 annual returns." },
      { name: "ROC Annual Compliance", desc: "Annual filings, DIR-3 KYC, AOC-4, MGT-7 and event-based filings." },
      { name: "TDS Management", desc: "Quarterly TDS returns, Form 16/16A, TDS payments and corrections." },
      { name: "Payroll Processing", desc: "Monthly payroll, salary slips, PF/ESI compliance and Form 24Q." },
      { name: "Tax Planning & Advisory", desc: "Proactive tax structuring to legally minimise your tax liability." },
    ],
    faqs: [
      { q: "What is the last date for filing ITR?", a: "For individuals, the standard due date is July 31 of the assessment year. For audit cases, it is October 31." },
      { q: "What documents are needed for GST registration?", a: "PAN, Aadhaar, business address proof, bank statement, and a passport-size photo of the proprietor/directors." },
    ],
  },
  {
    id: "registration",
    icon: Building2,
    title: "Business Registration Services",
    short: "Register your business structure the right way — fast.",
    accent: "from-brand-indigo to-purple-500",
    iconBg: "bg-brand-indigo/10",
    iconColor: "text-brand-indigo",
    borderHover: "hover:border-brand-indigo/30",
    items: [
      { name: "Private Limited Company", desc: "Complete incorporation under Companies Act: SPICe+ form, DSC, DIN." },
      { name: "LLP Registration", desc: "Limited Liability Partnership registration with MCA and LLP agreement drafting." },
      { name: "One Person Company (OPC)", desc: "Perfect for solo founders — single-member company with limited liability." },
      { name: "Partnership Firm", desc: "Partnership deed drafting and firm registration with the Registrar." },
      { name: "MSME / Udyam Registration", desc: "Udyam portal registration for government scheme eligibility and benefits." },
      { name: "Import Export Code (IEC)", desc: "DGFT IEC registration for businesses dealing in international trade." },
    ],
    faqs: [
      { q: "How long does Pvt Ltd incorporation take?", a: "Typically 7–10 working days after all documents are submitted, subject to MCA processing time." },
      { q: "What is the minimum capital for a Private Limited Company?", a: "There is no minimum paid-up capital requirement under the Companies Act, 2013." },
    ],
  },
  {
    id: "cfo",
    icon: TrendingUp,
    title: "Virtual CFO Services",
    short: "CFO-level financial intelligence — without the full-time cost.",
    accent: "from-emerald-500 to-teal-400",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
    borderHover: "hover:border-emerald-500/30",
    items: [
      { name: "MIS Reporting", desc: "Monthly management reports: P&L, balance sheet, cash flow, KPIs." },
      { name: "Budgeting & Forecasting", desc: "Annual budgets, rolling forecasts, and variance analysis." },
      { name: "Cash Flow Management", desc: "Cash flow projections, working capital monitoring and alerts." },
      { name: "Financial Strategy", desc: "Strategic advice on pricing, cost optimisation, and profitability levers." },
      { name: "Investor Readiness", desc: "Pitch deck financials, data room setup, and due diligence support." },
      { name: "Cost Optimisation", desc: "Identifying cost reduction opportunities across your P&L." },
    ],
    faqs: [
      { q: "Who needs a Virtual CFO?", a: "Startups, SMEs, and businesses scaling beyond ₹1 Cr turnover who need financial clarity without hiring a full-time CFO." },
      { q: "What is included in MIS reporting?", a: "Monthly P&L, cash flow statement, balance sheet, budget vs actual, and key business metrics tailored to your industry." },
    ],
  },
  {
    id: "accounting",
    icon: BookOpen,
    title: "Accounting & Bookkeeping",
    short: "Accurate, timely books — so your financials are always audit-ready.",
    accent: "from-amber-500 to-orange-400",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600",
    borderHover: "hover:border-amber-500/30",
    items: [
      { name: "Monthly Bookkeeping", desc: "Day-to-day transaction recording in Tally, Zoho Books, or QuickBooks." },
      { name: "Bank Reconciliation", desc: "Monthly BRS to ensure books match bank statements — zero discrepancies." },
      { name: "Ledger Maintenance", desc: "Proper chart of accounts, ledger grouping, and year-end balancing." },
      { name: "Financial Statements", desc: "Profit & Loss, Balance Sheet, and Cash Flow Statements as per Schedule III." },
      { name: "Accounts Payable & Receivable", desc: "Vendor payments tracking, debtor follow-up, and ageing analysis." },
      { name: "Audit Preparation", desc: "Pre-audit file preparation, workpapers, and audit support services." },
    ],
    faqs: [
      { q: "Which accounting software do you work with?", a: "We work with Tally ERP, Tally Prime, Zoho Books, QuickBooks, and can adapt to your existing setup." },
      { q: "Is monthly bookkeeping mandatory for companies?", a: "Yes — Companies Act requires proper books of accounts to be maintained, and GST law requires monthly reconciliation." },
    ],
  },
  {
    id: "finance",
    icon: Landmark,
    title: "Project Report & Finance",
    short: "Investor- and banker-ready reports to fund your next growth phase.",
    accent: "from-rose-500 to-pink-400",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-600",
    borderHover: "hover:border-rose-500/30",
    items: [
      { name: "Bank Loan Project Reports", desc: "Detailed project reports for MSME, term loans, and CC/OD limits." },
      { name: "CMA Data Preparation", desc: "Credit Monitoring Arrangement data as required by banks for working capital." },
      { name: "Financial Projections", desc: "5-year P&L, balance sheet, cash flow projections with assumptions." },
      { name: "Subsidy Applications", desc: "State and central subsidy scheme applications with supporting financials." },
      { name: "MUDRA / Startup India", desc: "Applications under MUDRA, Startup India, and MSME loan guarantee schemes." },
      { name: "Working Capital Assessment", desc: "Analysis and documentation of working capital requirements for banks." },
    ],
    faqs: [
      { q: "What is CMA data?", a: "Credit Monitoring Arrangement data is a financial report required by banks to assess working capital and term loan eligibility." },
      { q: "Can you help with government subsidy applications?", a: "Yes — we prepare and file applications for AP/Telangana state subsidies, PLI schemes, MSME schemes, and central government programs." },
    ],
  },
];

const whyUs = [
  { icon: ShieldCheck, title: "100% Compliance Rate", desc: "Zero missed deadlines across 500+ clients — our track record speaks for itself." },
  { icon: Clock, title: "Deadline-First Approach", desc: "We proactively track your compliance calendar so nothing slips through the cracks." },
  { icon: Users, title: "Dedicated Expert Team", desc: "Every client gets a dedicated CA/CS team — not a rotating helpdesk." },
  { icon: Star, title: "8+ Years of Expertise", desc: "Deep domain knowledge across GST, Income Tax, MCA, and Project Finance since 2016." },
];

// ─── FadeIn ───────────────────────────────────────────────────────────────────

function FadeIn({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }} className={className}>
      {children}
    </motion.div>
  );
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-semibold text-brand-navy hover:bg-gray-50 transition-colors"
      >
        {q}
        <ChevronDown className={`w-4 h-4 text-gray-400 shrink-0 ml-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-3 bg-gray-50/50">
          {a}
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  return (
    <>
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
          <div className="absolute bottom-40 right-10 w-96 h-96 bg-brand-indigo/[0.04] rounded-full blur-3xl" />

          <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="mb-5 animate-fade-in-up">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-brand-navy shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-blue" />
                  Five Areas of Expertise · Hyderabad, India
                </span>
              </div>
              <h1 className="animate-fade-in-up-d1 text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-brand-navy leading-[1.08] tracking-tight mb-5">
                All Your Compliance <br />
                <span className="gradient-text">Under One Roof</span>
              </h1>
              <p className="animate-fade-in-up-d2 text-base md:text-lg text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed">
                From business registration and tax filing to Virtual CFO and
                project finance — Finpro handles it all so you can focus on
                building your business.
              </p>

              {/* Quick nav pills */}
              <div className="animate-fade-in-up-d3 flex flex-wrap justify-center gap-2 mb-2">
                {services.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-semibold text-brand-navy hover:border-brand-blue/40 hover:text-brand-blue shadow-sm transition-all duration-200"
                  >
                    <s.icon className="w-3.5 h-3.5" />
                    {s.title.split(" ")[0]}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="h-16 md:h-20 bg-gradient-to-b from-[#FDF8F3] to-white mt-12" />
        </section>

        {/* ── Services Detail Sections ──────────────────────────────────── */}
        {services.map((service, idx) => (
          <section
            key={service.id}
            id={service.id}
            className={`py-20 md:py-28 ${idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}`}
          >
            <div className="container-max px-4 sm:px-6 lg:px-8">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start ${idx % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""}`}>

                {/* Left — info */}
                <div>
                  <FadeIn>
                    <div className={`w-14 h-14 rounded-2xl ${service.iconBg} flex items-center justify-center mb-5`}>
                      <service.icon className={`w-7 h-7 ${service.iconColor}`} />
                    </div>
                    <div className={`inline-block text-[11px] font-bold tracking-wider uppercase mb-3 px-3 py-1 rounded-full bg-gradient-to-r ${service.accent} text-white`}>
                      Service {String(idx + 1).padStart(2, "0")}
                    </div>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-navy mb-4 leading-tight">
                      {service.title}
                    </h2>
                    <p className="text-gray-500 leading-relaxed mb-8">
                      {service.short}
                    </p>
                  </FadeIn>

                  {/* FAQs */}
                  {service.faqs.length > 0 && (
                    <FadeIn delay={0.1}>
                      <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-3">
                        Common Questions
                      </p>
                      <div className="space-y-2">
                        {service.faqs.map((f) => (
                          <FaqItem key={f.q} q={f.q} a={f.a} />
                        ))}
                      </div>
                    </FadeIn>
                  )}

                  <FadeIn delay={0.15}>
                    <ConsultationButton className="mt-8 bg-brand-navy hover:bg-brand-navy/90 text-white rounded-full px-6 h-11 text-sm font-semibold group">
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        Enquire About This Service
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </ConsultationButton>
                  </FadeIn>
                </div>

                {/* Right — items grid */}
                <FadeIn delay={0.1}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.items.map((item, i) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.06 * i, duration: 0.4 }}
                        className={`group bg-white rounded-2xl border border-gray-100 ${service.borderHover} p-5 shadow-sm hover:shadow-md transition-all duration-300`}
                      >
                        <CheckCircle2 className={`w-4 h-4 ${service.iconColor} mb-3`} />
                        <h4 className="text-sm font-bold text-brand-navy mb-1 leading-snug">
                          {item.name}
                        </h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </FadeIn>

              </div>
            </div>
          </section>
        ))}

        {/* ── Why Choose Finpro ─────────────────────────────────────────── */}
        <section className="py-20 md:py-28 bg-brand-navy relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }} />
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl" />

          <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
            <FadeIn className="text-center mb-14">
              <span className="inline-block text-brand-blue text-sm font-semibold tracking-widest uppercase mb-3">
                Why Finpro
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
                Compliance You Can Trust
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {whyUs.map((w, i) => (
                <FadeIn key={w.title} delay={0.08 * i}>
                  <div className="group bg-white/[0.05] border border-white/10 hover:bg-white/[0.09] hover:border-brand-blue/30 rounded-2xl p-6 transition-all duration-300 h-full text-center">
                    <div className="w-12 h-12 rounded-2xl bg-brand-blue/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <w.icon className="w-5 h-5 text-brand-blue" />
                    </div>
                    <h3 className="text-sm font-bold text-white mb-2">{w.title}</h3>
                    <p className="text-xs text-white/40 leading-relaxed">{w.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────────────────── */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="relative bg-gradient-to-br from-[#F0F7FF] to-white rounded-3xl border border-brand-blue/10 p-10 md:p-16 overflow-hidden">
                <div className="absolute -top-16 -right-16 w-64 h-64 bg-brand-blue/[0.05] rounded-full blur-3xl" />
                <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-brand-indigo/[0.05] rounded-full blur-3xl" />

                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
                  <div className="max-w-xl text-center lg:text-left">
                    <span className="inline-block text-brand-blue text-sm font-semibold tracking-widest uppercase mb-4">
                      Get Started Today
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-3 leading-tight">
                      Not Sure Which Service <br className="hidden md:block" />
                      <span className="gradient-text">You Need?</span>
                    </h2>
                    <p className="text-gray-500 leading-relaxed">
                      Talk to our experts — we'll assess your requirements and recommend exactly what your business needs.
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-4 shrink-0">
                    <ConsultationButton className="bg-brand-indigo hover:bg-brand-indigo/90 text-white rounded-full px-8 h-12 text-sm font-semibold shadow-lg shadow-brand-indigo/20 transition-all hover:-translate-y-0.5 group">
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        Book Free Consultation
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </ConsultationButton>
                    <a href="tel:+919999999999" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-brand-blue transition-colors">
                      <Phone className="w-4 h-4" />
                      Or call us directly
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
