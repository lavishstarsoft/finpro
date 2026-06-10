"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone, Mail, Sparkles, CheckCircle2 } from "lucide-react";
import ConsultationButton from "@/components/ui/consultation-button";

const benefits = [
  "Free 30-minute expert consultation",
  "No obligation — zero hidden charges",
  "Schedule a compliance roadmap call",
];

export default function CTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const orbTopY    = useTransform(scrollYProgress, [0, 1], ["-40px", "80px"]);
  const orbBotY    = useTransform(scrollYProgress, [0, 1], ["40px", "-80px"]);
  const orbCenterY = useTransform(scrollYProgress, [0, 1], ["-20px", "20px"]);

  return (
    <section ref={ref} id="cta" className="relative py-24 md:py-32 overflow-hidden">
      {/* Rich layered background */}
      <div className="absolute inset-0 bg-brand-navy" />

      {/* Gradient mesh overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_80%,_#2196D3_0%,_transparent_50%)] opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_20%,_#343D75_0%,_transparent_50%)] opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#2196D3_0%,_transparent_40%)] opacity-[0.07]" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Floating orbs — parallax */}
      <motion.div style={{ y: orbTopY }} className="absolute top-10 left-[15%] w-72 h-72 bg-brand-blue/10 rounded-full blur-[100px]" />
      <motion.div style={{ y: orbBotY }} className="absolute bottom-10 right-[10%] w-96 h-96 bg-brand-indigo/10 rounded-full blur-[120px]" />
      <motion.div style={{ y: orbCenterY }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/[0.03] rounded-full blur-[80px]" />

      {/* Decorative dotted arcs */}
      <svg className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.06]" preserveAspectRatio="none">
        <circle cx="15%" cy="30%" r="200" fill="none" stroke="white" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="85%" cy="70%" r="160" fill="none" stroke="white" strokeWidth="1" strokeDasharray="3 6" />
        <circle cx="50%" cy="50%" r="300" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="2 10" />
      </svg>

      {/* Accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-blue/40 to-transparent" />

      <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Top badge */}
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.07] border border-white/[0.1] text-sky-300 text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Get Started Today
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-center font-bold text-white mb-6 leading-[1.1] tracking-tight whitespace-nowrap text-[clamp(0.75rem,3.3vw,4.5rem)] px-4">
            Ready to Simplify Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-300 to-indigo-300">
              Financial Compliance
            </span>
            ?
          </h2>

          {/* Subtext */}
          <p className="text-justify md:text-center text-base md:text-lg text-white/50 mb-10 max-w-2xl mx-auto leading-relaxed">
            Schedule a free consultation with our experts and discover how we
            can streamline your financial operations from day one.
          </p>

          {/* Benefits row */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-10">
            {benefits.map((b) => (
              <div key={b} className="flex items-center gap-2 text-sm text-white/60">
                <CheckCircle2 className="w-4 h-4 text-emerald-400/70 shrink-0" />
                {b}
              </div>
            ))}
          </div>

          {/* CTA Button — centered, prominent */}
          <div className="flex justify-center mb-14">
            <ConsultationButton
              className="bg-gradient-to-r from-brand-blue to-blue-400 hover:from-brand-blue/90 hover:to-blue-400/90 text-white rounded-full px-10 h-14 text-base font-semibold shadow-2xl shadow-brand-blue/30 transition-all hover:-translate-y-1 hover:shadow-brand-blue/40 group"
            >
              <span className="inline-flex items-center gap-2">
                Book Free Consultation
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
            </ConsultationButton>
          </div>

          {/* Contact cards */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.15] transition-all group"
            >
              <div className="w-9 h-9 rounded-lg bg-brand-blue/20 flex items-center justify-center group-hover:bg-brand-blue/30 transition-colors">
                <Phone className="w-4 h-4 text-sky-300" />
              </div>
              <div>
                <div className="text-[10px] text-white/30 uppercase tracking-wider font-medium">Call us</div>
                <div className="text-sm text-white/70 font-medium">+91 98765 43210</div>
              </div>
            </a>

            <a
              href="mailto:info@finpro.in"
              className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.15] transition-all group"
            >
              <div className="w-9 h-9 rounded-lg bg-brand-indigo/30 flex items-center justify-center group-hover:bg-brand-indigo/40 transition-colors">
                <Mail className="w-4 h-4 text-indigo-300" />
              </div>
              <div>
                <div className="text-[10px] text-white/30 uppercase tracking-wider font-medium">Email us</div>
                <div className="text-sm text-white/70 font-medium">info@finpro.in</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-indigo/30 to-transparent" />
    </section>
  );
}
