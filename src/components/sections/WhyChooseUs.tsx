"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ShieldCheck,
  Clock,
  Users,
  HeadphonesIcon,
  Lock,
  ThumbsUp,
} from "lucide-react";

// LEFT side features (icon on right, text right-aligned → faces center)
const leftFeatures = [
  {
    icon: Clock,
    title: "On-Time Every Time",
    description: "Every deadline tracked and met with absolute precision.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Round-the-clock assistance for all your financial queries.",
  },
  {
    icon: ThumbsUp,
    title: "Client Satisfaction",
    description: "98% client retention rate with 500+ happy businesses.",
  },
];

// RIGHT side features (icon on left, text left-aligned → faces center)
const rightFeatures = [
  {
    icon: ShieldCheck,
    title: "End-to-End Compliance",
    description: "Complete tax, GST & ROC compliance handled under one roof.",
  },
  {
    icon: Users,
    title: "Expert Professionals",
    description: "Experienced CAs, CSs and financial advisors at your service.",
  },
  {
    icon: Lock,
    title: "Data Security",
    description: "Bank-grade encryption and strict data privacy protocols.",
  },
];

const allFeatures = [...leftFeatures, ...rightFeatures];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why-us" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="container-max px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="inline-block text-brand-blue text-sm font-semibold tracking-wider uppercase mb-3"
          >
            Why Businesses Trust Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy"
          >
            Why Choose Finpro
          </motion.h2>
        </div>

        {/* Mobile layout — stacked grid */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Center icon on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="sm:col-span-2 flex justify-center mb-4"
          >
            <div className="relative">
              <div className="absolute -inset-3 rounded-full border-[2px] border-dotted border-brand-blue/25" />
              <div className="absolute -inset-7 rounded-full border-[1.5px] border-dotted border-brand-indigo/15" />
              <div className="w-56 h-56 rounded-full bg-gradient-to-br from-brand-blue/10 to-brand-indigo/10 flex items-center justify-center p-8">
                <Image
                  src="/logo.png"
                  alt="Finpro"
                  width={180}
                  height={180}
                  className="h-auto max-w-[140px] object-contain" style={{ width: "auto" }}
                />
              </div>
            </div>
          </motion.div>
          {allFeatures.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              className="flex items-start gap-4 p-4"
            >
              <div className="w-12 h-12 rounded-full bg-brand-indigo flex items-center justify-center shrink-0">
                <f.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-brand-navy mb-1">
                  {f.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed text-justify">
                  {f.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop layout — left | center logo | right */}
        <div className="hidden lg:block">
          <div className="relative max-w-6xl mx-auto">
            <div className="grid grid-cols-[1fr_auto_1fr] gap-8 xl:gap-12 items-center">

              {/* LEFT column — slide in from left */}
              <div className="flex flex-col gap-10">
                {leftFeatures.map((f, i) => (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, x: -50 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                    transition={{ duration: 0.55, delay: 0.2 + i * 0.12 }}
                    className="flex items-start gap-4 justify-end text-right"
                  >
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-brand-navy mb-1">
                        {f.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed text-justify">
                        {f.description}
                      </p>
                    </div>
                    <div className="w-14 h-14 rounded-full bg-brand-indigo flex items-center justify-center shrink-0 shadow-lg shadow-brand-indigo/20">
                      <f.icon className="w-6 h-6 text-white" />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CENTER — scale + fade */}
              <motion.div
                initial={{ opacity: 0, scale: 0.82 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.82 }}
                transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" }}
                className="relative flex items-center justify-center"
              >
                {/* Dotted ring decorations */}
                <svg
                  className="absolute w-[340px] h-[340px] pointer-events-none"
                  viewBox="0 0 340 340"
                  fill="none"
                >
                  <circle cx="170" cy="170" r="168" stroke="#2196D3" strokeWidth="1.5" strokeDasharray="4 8" opacity="0.2" />
                  <circle cx="170" cy="170" r="148" stroke="#343D75" strokeWidth="1" strokeDasharray="3 6" opacity="0.12" />
                  <circle cx="8" cy="100" r="3.5" fill="#2196D3" opacity="0.3" />
                  <circle cx="2" cy="170" r="3.5" fill="#343D75" opacity="0.25" />
                  <circle cx="8" cy="240" r="3.5" fill="#2196D3" opacity="0.3" />
                  <circle cx="332" cy="100" r="3.5" fill="#2196D3" opacity="0.3" />
                  <circle cx="338" cy="170" r="3.5" fill="#343D75" opacity="0.25" />
                  <circle cx="332" cy="240" r="3.5" fill="#2196D3" opacity="0.3" />
                </svg>

                <div className="relative">
                  <div className="absolute -inset-4 rounded-full border-[2.5px] border-dotted border-brand-blue/30" />
                  <div className="absolute -inset-8 rounded-full border-[2px] border-dotted border-brand-indigo/15" />
                  <div className="w-56 h-56 rounded-full bg-gradient-to-br from-brand-blue/10 to-brand-indigo/10 flex items-center justify-center shadow-xl shadow-brand-blue/5 p-9">
                    <Image
                      src="/logo.png"
                      alt="Finpro"
                      width={200}
                      height={200}
                      className="h-auto max-w-[150px] object-contain" style={{ width: "auto" }}
                    />
                  </div>
                </div>
              </motion.div>

              {/* RIGHT column — slide in from right */}
              <div className="flex flex-col gap-10">
                {rightFeatures.map((f, i) => (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, x: 50 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                    transition={{ duration: 0.55, delay: 0.2 + i * 0.12 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-brand-indigo flex items-center justify-center shrink-0 shadow-lg shadow-brand-indigo/20">
                      <f.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-brand-navy mb-1">
                        {f.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed text-justify">
                        {f.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
