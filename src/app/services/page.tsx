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
    ctaLabel: "Get a Quote for Tax Services",
    short:
      "End-to-end direct and indirect tax compliance and filing. We manage the full lifecycle — from registration to returns, audits, and penalty responses — so your business stays compliant all year round.",
    accent: "from-brand-blue to-cyan-400",
    iconBg: "bg-brand-blue/10",
    iconColor: "text-brand-blue",
    borderHover: "hover:border-brand-blue/30",
    items: [
      {
        name: "Income Tax Returns (ITR 1–6)",
        desc: "Preparation and filing of Income Tax Returns for Individuals, Firms, LLPs, and Companies. Includes computation, form selection, and submission with full compliance.",
      },
      {
        name: "GST Registration & Filing",
        desc: "New GST registration, GSTR-1, GSTR-3B, GSTR-9 & 9C Annual return, GST reconciliation, and GST audit. We also handle GST notices and disputes on your behalf.",
      },
      {
        name: "ROC Annual Compliance",
        desc: "Annual filings with the Registrar of Companies — AOC-4, MGT-7, ADT-1, and board resolution filings. Stay compliant with MCA requirements without the paperwork burden.",
      },
      {
        name: "TDS Management",
        desc: "TDS/TCS calculation, quarterly returns (24Q, 26Q, 27Q), Form 16/16A issuance, and TDS reconciliation. Avoid penalties with timely, accurate filings.",
      },
      {
        name: "Payroll Processing",
        desc: "Monthly payroll processing, PF/ESI compliance, professional tax, payslip generation, and year-end Form 16 preparation for your entire team.",
      },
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
    ctaLabel: "Register Your Business Today",
    short:
      "Register your business the right way, the first time. From selecting the ideal business structure to completing all regulatory filings, we make incorporation simple and fast.",
    accent: "from-brand-indigo to-purple-500",
    iconBg: "bg-brand-indigo/10",
    iconColor: "text-brand-indigo",
    borderHover: "hover:border-brand-indigo/30",
    items: [
      {
        name: "Private Limited Company & OPC",
        desc: "End-to-end Pvt Ltd incorporation including DSC, DIN, name reservation, MOA/AOA drafting, and Certificate of Incorporation. Typically completed in 7–10 working days.",
      },
      {
        name: "LLP Registration",
        desc: "Limited Liability Partnership formation with MCA filing, LLP agreement drafting, and partner onboarding. Ideal for professional services and consulting firms.",
      },
      {
        name: "Partnership & Sole Proprietorship",
        desc: "Simple, affordable registration for small businesses and sole traders. Includes partnership deed, MSME/Udyam registration, and basic GST setup.",
      },
      {
        name: "Trademark Registration",
        desc: "Protect your brand name and logo with trademark filing under the appropriate class. We conduct a prior-art search, prepare the application, and monitor status.",
      },
      {
        name: "Import-Export Code (IEC)",
        desc: "DGFT registration for businesses engaged in import or export of goods and services. Quick turnaround with full documentation support.",
      },
      {
        name: "FSSAI, UDYAM & Other Licences",
        desc: "Food licence (FSSAI), Shops & Establishments registration, professional tax registration, and other state-level licences as required by your industry.",
      },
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
    ctaLabel: "Explore Virtual CFO Plans",
    short:
      "CFO-level financial intelligence without the full-time cost. Finpro's Virtual CFO service gives growing businesses access to strategic financial leadership — on a flexible, cost-effective basis.",
    accent: "from-emerald-500 to-teal-400",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
    borderHover: "hover:border-emerald-500/30",
    items: [
      {
        name: "Cash Flow Management",
        desc: "Weekly and monthly cash flow planning, forecasting, and monitoring. We identify potential shortfalls before they become crises.",
      },
      {
        name: "MIS Reporting & Dashboards",
        desc: "Custom management information system (MIS) reports — P&L, balance sheet, budget vs actual, and KPI dashboards — delivered monthly or as needed.",
      },
      {
        name: "Budgeting & Financial Planning",
        desc: "Annual budget preparation, quarterly reviews, scenario modelling, and long-range financial forecasting to support your strategic decisions.",
      },
      {
        name: "Investor Relations & Fundraising Support",
        desc: "Financial model preparation, investor pitch deck support, due diligence coordination, and cap table management for startups seeking funding.",
      },
      {
        name: "Banking & Treasury",
        desc: "Banking relationship management, loan structuring, working capital optimisation, and treasury operations support.",
      },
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
    ctaLabel: "Get a Bookkeeping Quote",
    short:
      "Accurate, timely books — so you are always audit-ready and always in control of your finances. We manage your day-to-day accounting so you can focus on your business.",
    accent: "from-amber-500 to-orange-400",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600",
    borderHover: "hover:border-amber-500/30",
    items: [
      {
        name: "Monthly Bookkeeping",
        desc: "Complete recording of all financial transactions using Tally, QuickBooks, or Zoho Books. Includes bank reconciliation, ledger maintenance, and expense tracking.",
      },
      {
        name: "Accounts Payable & Receivable",
        desc: "Invoice processing, vendor payments, customer collections, and AR/AP ageing reports to keep your working capital healthy.",
      },
      {
        name: "Payroll Accounting",
        desc: "Payroll journal entries, PF/ESI posting, salary register preparation, and integration with your payroll processing system.",
      },
      {
        name: "Financial Statements",
        desc: "Monthly and quarterly profit & loss statements, balance sheets, and cash flow statements — prepared to accounting standards and ready for audit or board review.",
      },
    ],
    faqs: [
      { q: "Which accounting software do you work with?", a: "We work with Tally ERP, Tally Prime, Zoho Books, QuickBooks, and can adapt to your existing setup." },
      { q: "Is monthly bookkeeping mandatory for companies?", a: "Yes — Companies Act requires proper books of accounts to be maintained, and GST law requires monthly reconciliation." },
    ],
  },
  {
    id: "finance",
    icon: Landmark,
    title: "Project Finance & Report",
    ctaLabel: "Start Your Project Report",
    short:
      "Investor-ready financial projections and bankable project reports for businesses seeking loans, grants, or equity funding. We help you present your numbers with clarity and confidence.",
    accent: "from-rose-500 to-pink-400",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-600",
    borderHover: "hover:border-rose-500/30",
    items: [
      {
        name: "Project Report Preparation",
        desc: "Detailed project reports for bank loans and government schemes — including technical write-up, market analysis, financial projections, and viability assessment.",
      },
      {
        name: "CMA Data",
        desc: "Credit Monitoring Arrangement (CMA) data preparation for working capital and term loan applications with banks and NBFCs.",
      },
      {
        name: "Financial Projections & Modelling",
        desc: "5-year revenue and expense projections, break-even analysis, ROI calculations, and sensitivity analysis tailored to your industry and business model.",
      },
      {
        name: "MSME & Government Scheme Applications",
        desc: "Assistance with MSME loan schemes, CGTMSE, Mudra loans, Startup India applications, and other government funding programmes.",
      },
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
  const inView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }} className={className}>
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
                  📍 Five Areas of Expertise · Hyderabad, India
                </span>
              </div>
              <h1 className="animate-fade-in-up-d1 text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-brand-navy leading-[1.08] tracking-tight mb-5">
                All Your Compliance <br />
                <span className="gradient-text">Under One Roof</span>
              </h1>
              <p className="animate-fade-in-up-d2 text-base md:text-lg text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed">
                From Business registrations and tax filing to Virtual CFO and
                project finance — Finpro handles it all, so you can focus on
                building your business.
              </p>

              {/* Quick nav pills */}
              <div className="animate-fade-in-up-d3 flex flex-wrap justify-center gap-2 mb-2 max-w-4xl mx-auto">
                {services.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-brand-navy hover:border-brand-blue/40 hover:text-brand-blue shadow-sm transition-all duration-200 leading-snug text-center"
                  >
                    <s.icon className="w-3.5 h-3.5 shrink-0" />
                    {s.title}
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
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-navy mb-4 leading-tight">
                      {service.title}
                    </h2>
                    <p className="text-gray-500 leading-relaxed mb-8 text-justify">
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
                    <ConsultationButton className={`mt-8 bg-gradient-to-r ${service.accent} text-white rounded-full px-7 h-12 text-sm font-bold shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl group`}>
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        {service.ctaLabel ?? `Enquire About ${service.title}`}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </ConsultationButton>
                  </FadeIn>
                </div>

                {/* Right — items grid */}
                <FadeIn delay={0.1}>
                  <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-4">
                    What&apos;s Included
                  </p>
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
                        <p className="text-xs text-gray-400 leading-relaxed text-justify">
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
                    <p className="text-gray-500 leading-relaxed text-justify">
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
