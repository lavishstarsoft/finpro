"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Building,
  Users,
  TrendingUp,
  BarChart3,
} from "lucide-react";

function AnimatedCounter({
  value,
  suffix,
  inView,
  delay = 0,
}: {
  value: number;
  suffix: string;
  inView: boolean;
  delay?: number;
}) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef<number>(0);

  const animateValue = useCallback(() => {
    const duration = 1800;
    const delayMs = delay * 1000;
    const startTime = performance.now() + delayMs;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed < 0) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [value, delay]);

  useEffect(() => {
    if (!inView) return;
    animateValue();
    return () => cancelAnimationFrame(rafRef.current);
  }, [inView, animateValue]);

  return (
    <span>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

const topStats = [
  {
    value: 500,
    suffix: "+",
    label: "Registrations",
    description: "Business registrations completed across Pvt Ltd, LLP, OPC, and more.",
  },
  {
    value: 300,
    suffix: "+",
    label: "GST Clients",
    description: "Monthly GST filing and compliance managed without a single miss.",
  },
  {
    value: 2000,
    suffix: "+",
    label: "ITRs Filed",
    description: "Individual and business income tax returns filed accurately on time.",
  },
  {
    value: 200,
    suffix: "+",
    label: "Bookkeeping",
    description: "Ongoing monthly bookkeeping clients with full ledger management.",
  },
];

const bottomStats = [
  { value: 98, suffix: "%", label: "On-Time Filing", icon: TrendingUp },
  { value: 50, suffix: "+", label: "Services Offered", icon: BarChart3 },
  { value: 8, suffix: "+", label: "Years Experience", icon: Building },
  { value: 15, suffix: "+", label: "Industries Served", icon: Users },
];

export default function Statistics() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const blobTopY = useTransform(scrollYProgress, [0, 1], ["-50px", "80px"]);
  const blobBotY = useTransform(scrollYProgress, [0, 1], ["50px", "-80px"]);

  return (
    <section className="relative py-12 sm:py-16 md:py-20 lg:py-28">
      {/* Dark gradient background — overflow-hidden only on this layer */}
      <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        {/* Subtle light blobs — parallax */}
        <motion.div style={{ y: blobTopY }} className="absolute top-0 left-1/3 w-[600px] h-[400px] bg-white/[0.03] rounded-full blur-[120px]" />
        <motion.div style={{ y: blobBotY }} className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-white/[0.02] rounded-full blur-[100px]" />
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* ── Top Card ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-xl mb-5"
        >
          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="text-2xl md:text-3xl lg:text-[34px] font-bold text-brand-navy leading-tight"
              >
                We only deliver results.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.55, delay: 0.25 }}
                className="text-sm text-gray-400 mt-1.5 text-justify"
              >
                Real numbers from real partnerships. No fluff, just outcomes.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="flex items-center gap-2 shrink-0"
            >
              <Button
                variant="outline"
                className="rounded-full px-5 h-9 text-xs font-medium border-gray-200 text-gray-500"
              >
                Learn More
              </Button>
              <Button
                asChild
                className="bg-brand-navy hover:bg-brand-navy/90 text-white rounded-full px-5 h-9 text-xs font-medium"
              >
                <a href="#cta" className="inline-flex items-center gap-1.5">
                  Get Started
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {topStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className={`${
                  i < topStats.length - 1
                    ? "lg:border-r lg:border-gray-100 lg:pr-8"
                    : ""
                }`}
              >
                <div className="text-3xl md:text-4xl lg:text-[44px] font-extrabold text-brand-navy leading-none mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    inView={inView}
                    delay={0.2 + i * 0.1}
                  />
                </div>
                <p className="text-sm font-semibold text-brand-navy mb-1">
                  {stat.label}
                </p>
                <p className="text-xs text-gray-400 leading-relaxed text-justify">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Bottom Card ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left — CTA text */}
            <div>
              <motion.h3
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                transition={{ duration: 0.55, delay: 0.3 }}
                className="text-2xl md:text-3xl font-bold text-brand-navy leading-tight mb-3"
              >
                Let&apos;s build something great.
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.55, delay: 0.4 }}
                className="text-sm text-gray-400 leading-relaxed text-justify"
              >
                From startup registrations to enterprise-level compliance, we
                bring the expertise and precision your business deserves. Partner
                with Finpro and experience stress-free financial management.
              </motion.p>
            </div>

            {/* Right — 2x2 stat grid */}
            <div className="grid grid-cols-2 gap-5">
              {bottomStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={
                    inView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 24 }
                  }
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="bg-[#F8FAFC] rounded-xl p-4 md:p-5"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <stat.icon className="w-4 h-4 text-gray-400" />
                    <span className="text-xs text-gray-400 font-medium">
                      {stat.label}
                    </span>
                  </div>
                  <div className="text-2xl md:text-3xl font-extrabold text-brand-navy leading-none">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      inView={inView}
                      delay={0.5 + i * 0.1}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
