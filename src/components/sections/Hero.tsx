"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import ConsultationButton from "@/components/ui/consultation-button";
import {
  ArrowRight,
  Star,
  FileText,
  ShieldCheck,
  BarChart3,
  Eye,
  Calculator,
  Building2,
  TrendingUp,
} from "lucide-react";

const floatingBadges = [
  {
    label: "Tax Filing",
    icon: FileText,
    position: "top-[22%] left-[3%] lg:left-[8%]",
    delayClass: "animate-fade-in-scale-d3",
  },
  {
    label: "Compliance",
    icon: ShieldCheck,
    position: "top-[16%] right-[3%] lg:right-[9%]",
    delayClass: "animate-fade-in-scale-d4",
  },
  {
    label: "GST",
    icon: Calculator,
    position: "top-[42%] left-[1%] lg:left-[5%]",
    delayClass: "animate-fade-in-scale-d5",
  },
  {
    label: "Audit",
    icon: Eye,
    position: "top-[28%] right-[1%] lg:right-[4%]",
    delayClass: "animate-fade-in-scale-d6",
  },
  {
    label: "Reports",
    icon: BarChart3,
    position: "top-[44%] right-[3%] lg:right-[7%]",
    delayClass: "animate-fade-in-scale-d7",
  },
];

const heroCards = [
  {
    icon: FileText,
    title: "Tax & Compliance",
    description:
      "Complete income tax, GST filing, ROC compliance, TDS management and payroll processing under one roof.",
    accent: "text-brand-blue",
    accentBg: "bg-brand-blue/10",
  },
  {
    icon: Building2,
    title: "Business Registration",
      description:
        "Pvt Ltd, LLP, OPC, partnership firms, GST, MSME, Shops & Establishment and Import Export Code registration.",
    accent: "text-brand-indigo",
    accentBg: "bg-brand-indigo/10",
  },
  {
    icon: TrendingUp,
    title: "Virtual CFO",
    description:
      "Cash flow management, budgeting, forecasting, MIS reporting, financial strategy and investor readiness.",
    accent: "text-emerald-600",
    accentBg: "bg-emerald-500/10",
  },
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const blobTopY = useTransform(scrollYProgress, [0, 1], ["0px", "250px"]);
  const blobBotY = useTransform(scrollYProgress, [0, 1], ["0px", "-250px"]);

  // Floating badges parallax layers
  const badgeY1 = useTransform(scrollYProgress, [0, 1], ["0px", "150px"]);
  const badgeY2 = useTransform(scrollYProgress, [0, 1], ["0px", "-120px"]);
  const badgeY3 = useTransform(scrollYProgress, [0, 1], ["0px", "80px"]);

  return (
    <section ref={ref} className="relative bg-[#FDF8F3] pb-0 overflow-hidden">
      {/* Grid background pattern — parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0"
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(33,150,211,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(33,150,211,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,_transparent_30%,_#FDF8F3_80%)]" />

      {/* Soft decorative blobs — parallax */}
      <motion.div style={{ y: blobTopY }} className="absolute top-20 left-10 w-72 h-72 bg-brand-blue/[0.03] rounded-full blur-3xl" />
      <motion.div style={{ y: blobBotY }} className="absolute bottom-40 right-10 w-96 h-96 bg-brand-indigo/[0.04] rounded-full blur-3xl" />

      {/* Floating Badges — md+ only, CSS animations + Parallax */}
      {floatingBadges.map((badge, index) => {
        // Assign different parallax speeds based on index
        let yStyle = badgeY1;
        if (index % 3 === 1) yStyle = badgeY2;
        if (index % 3 === 2) yStyle = badgeY3;

        return (
          <motion.div
            key={badge.label}
            style={{ y: yStyle }}
            className={`absolute ${badge.position} hidden md:flex items-center gap-2 px-3.5 py-2 bg-white rounded-full shadow-md border border-gray-100/80 z-10 ${badge.delayClass}`}
          >
            <div className="w-7 h-7 rounded-full bg-brand-blue/10 flex items-center justify-center">
              <badge.icon className="w-3.5 h-3.5 text-brand-blue" />
            </div>
            <span className="text-xs font-semibold text-brand-navy">
              {badge.label}
            </span>
          </motion.div>
        );
      })}

      {/* Hero content */}
      <div className="container-max px-4 sm:px-6 lg:px-8 pt-28 md:pt-32 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Top badge */}
          <div className="mb-6 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-brand-navy shadow-sm">
              <Star className="w-3.5 h-3.5 text-brand-indigo fill-brand-indigo" />
              Trusted by 500+ Businesses Since 2016 · Hyderabad, India
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up-d1 flex flex-col items-center text-[clamp(0.7rem,6.5vw,4rem)] font-bold text-brand-navy leading-[1.2] md:leading-[1.1] tracking-tight mb-5">
            <span className="whitespace-nowrap">Smart Financial <span className="text-brand-blue">Compliance</span></span>
            <span className="whitespace-nowrap text-brand-navy/80">for Growing Indian Businesses.</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-in-up-d2 text-base md:text-lg text-gray-500 max-w-xl mx-auto mb-8 leading-relaxed text-justify md:text-center">
          We handle your Tax Compliance and Financial Management - <br></br>so you can focus entirely
          on Building your Business.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-up-d3 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <ConsultationButton
              className="bg-brand-indigo hover:bg-brand-indigo/90 text-white rounded-[5px] px-7 h-12 text-sm font-semibold shadow-lg shadow-brand-indigo/20 transition-all hover:shadow-xl hover:shadow-brand-indigo/25 hover:-translate-y-0.5 group"
            >
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                Get Free Consultation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </ConsultationButton>
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-7 h-12 rounded-[5px] border border-gray-200 bg-white text-brand-navy text-sm font-semibold shadow-sm hover:border-brand-indigo/40 hover:text-brand-indigo transition-all hover:-translate-y-0.5 whitespace-nowrap"
            >
              Explore Our Services
            </Link>
          </div>
        </div>

        {/* 3 Cards */}
        <div className="mt-10 md:mt-14 relative z-20 animate-fade-in-up-d5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {heroCards.map((card) => (
              <div
                key={card.title}
                className="group bg-white rounded-2xl border border-gray-100 hover:border-gray-200 p-6 lg:p-7 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-11 h-11 rounded-xl ${card.accentBg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <card.icon className={`w-5 h-5 ${card.accent}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className={`text-base font-bold ${card.accent} mb-1.5`}>
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed text-justify">
                      {card.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="h-16 md:h-20 bg-gradient-to-b from-[#FDF8F3] to-white" />
    </section>
  );
}
