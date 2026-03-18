"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ConsultationModal from "@/components/sections/ConsultationModal";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Building2,
  ChevronDown,
  Send,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ContactInfoData = {
  address: { line1: string; line2: string };
  phones: string[];
  emails: string[];
  workingHours: { weekdays: string; weekend: string };
  mapUrl: string;
};

// ─── Defaults (used while loading / fallback) ─────────────────────────────────

const DEFAULTS: ContactInfoData = {
  address: { line1: "Finpro Consulting & Outsourcing", line2: "Hyderabad, Telangana, India" },
  phones: ["+91 98765 43210", "+91 90000 12345"],
  emails: ["info@finproconsulting.in", "support@finproconsulting.in"],
  workingHours: { weekdays: "Mon – Sat: 9:00 AM – 7:00 PM", weekend: "Sunday: Closed" },
  mapUrl: "https://maps.google.com",
};

// ─── Static data ──────────────────────────────────────────────────────────────

const services = [
  "Income Tax & GST Filing",
  "Business Registration",
  "Virtual CFO Services",
  "Accounting & Bookkeeping",
  "Project Report & Finance",
  "ROC / MCA Compliance",
  "TDS & Payroll",
  "Other",
];

const whyContact = [
  { icon: CheckCircle2, text: "Free initial consultation — no obligation" },
  { icon: CheckCircle2, text: "Response within 4 business hours" },
  { icon: CheckCircle2, text: "Dedicated expert assigned to your query" },
  { icon: CheckCircle2, text: "Transparent pricing, no hidden charges" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function buildContactCards(data: ContactInfoData) {
  return [
    {
      icon: MapPin,
      label: "Office Address",
      lines: [data.address.line1, data.address.line2].filter(Boolean),
      color: "text-brand-blue",
      bg: "bg-brand-blue/10",
    },
    {
      icon: Phone,
      label: "Phone / WhatsApp",
      lines: data.phones,
      color: "text-emerald-600",
      bg: "bg-emerald-500/10",
      href: data.phones[0] ? `tel:${data.phones[0].replace(/\s/g, "")}` : undefined,
    },
    {
      icon: Mail,
      label: "Email Us",
      lines: data.emails,
      color: "text-brand-indigo",
      bg: "bg-brand-indigo/10",
      href: data.emails[0] ? `mailto:${data.emails[0]}` : undefined,
    },
    {
      icon: Clock,
      label: "Working Hours",
      lines: [data.workingHours.weekdays, data.workingHours.weekend].filter(Boolean),
      color: "text-amber-600",
      bg: "bg-amber-500/10",
    },
  ];
}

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

// ─── Contact Form ──────────────────────────────────────────────────────────────

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", service: "", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center h-full min-h-[420px] gap-5 py-10"
      >
        <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </div>
        <h3 className="text-2xl font-bold text-brand-navy">Message Received!</h3>
        <p className="text-gray-500 max-w-xs leading-relaxed">
          Thank you for reaching out. Our team will get back to you within 4 business hours.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", service: "", message: "" }); }}
          className="text-sm text-brand-blue font-semibold hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  const inputClass = "w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-3 text-sm text-brand-navy placeholder:text-gray-400 focus:outline-none focus:border-brand-blue/50 focus:ring-2 focus:ring-brand-blue/10 transition-all duration-200";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-navy mb-1.5">Full Name *</label>
          <input
            name="name" required value={form.name} onChange={handleChange}
            placeholder="Rahul Sharma"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-brand-navy mb-1.5">Phone Number *</label>
          <input
            name="phone" required value={form.phone} onChange={handleChange}
            placeholder="+91 98765 43210" type="tel"
            className={inputClass}
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-xs font-semibold text-brand-navy mb-1.5">Email Address *</label>
        <input
          name="email" required value={form.email} onChange={handleChange}
          placeholder="rahul@company.com" type="email"
          className={inputClass}
        />
      </div>

      {/* Service */}
      <div>
        <label className="block text-xs font-semibold text-brand-navy mb-1.5">Service You're Interested In</label>
        <div className="relative">
          <select
            name="service" value={form.service} onChange={handleChange}
            className={`${inputClass} appearance-none pr-10 cursor-pointer`}
          >
            <option value="">Select a service...</option>
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-semibold text-brand-navy mb-1.5">Your Message</label>
        <textarea
          name="message" value={form.message} onChange={handleChange}
          placeholder="Tell us briefly about your business and what you need help with..."
          rows={4}
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-brand-navy hover:bg-brand-navy/90 disabled:opacity-70 text-white rounded-xl h-12 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-navy/20 flex items-center justify-center gap-2 group"
      >
        {loading ? (
          <>
            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </>
        )}
      </button>

      <p className="text-center text-xs text-gray-400">
        We respond within 4 business hours · No spam, ever.
      </p>
    </form>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  const [contactData, setContactData] = useState<ContactInfoData>(DEFAULTS);

  useEffect(() => {
    fetch("/api/contact-info")
      .then((r) => r.json())
      .then((data) => {
        if (data && data.address) {
          setContactData({
            address: data.address || DEFAULTS.address,
            phones: data.phones?.length ? data.phones : DEFAULTS.phones,
            emails: data.emails?.length ? data.emails : DEFAULTS.emails,
            workingHours: data.workingHours || DEFAULTS.workingHours,
            mapUrl: data.mapUrl || DEFAULTS.mapUrl,
          });
        }
      })
      .catch(() => { /* keep defaults */ });
  }, []);

  const contactInfo = buildContactCards(contactData);

  return (
    <>
      <Navbar />
      <main>

        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section className="relative bg-[#FDF8F3] pt-28 md:pt-36 pb-0 overflow-hidden">
          <div className="absolute inset-0" style={{
            backgroundImage: "linear-gradient(rgba(33,150,211,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(33,150,211,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }} />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,_transparent_30%,_#FDF8F3_80%)]" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-brand-blue/[0.03] rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-indigo/[0.04] rounded-full blur-3xl" />

          <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="mb-5 animate-fade-in-up">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-brand-navy shadow-sm">
                <MessageSquare className="w-3.5 h-3.5 text-brand-blue" />
                We respond within 4 business hours
              </span>
            </div>
            <h1 className="animate-fade-in-up-d1 text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-brand-navy leading-[1.08] tracking-tight mb-5">
              Let's Talk About <br />
              <span className="gradient-text">Your Business</span>
            </h1>
            <p className="animate-fade-in-up-d2 text-base md:text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
              Have a compliance question or need a quote? Reach out — our experts
              are ready to help you simplify your financial journey.
            </p>
          </div>

          <div className="h-16 md:h-20 bg-gradient-to-b from-[#FDF8F3] to-white mt-12" />
        </section>

        {/* ── Main Contact Section ─────────────────────────────────────── */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">

              {/* ── Left: Info ────────────────────────────────────────── */}
              <div className="lg:col-span-2 space-y-6">
                <FadeIn>
                  <h2 className="text-2xl md:text-3xl font-bold text-brand-navy leading-tight mb-2">
                    Contact Information
                  </h2>
                  <p className="text-sm text-gray-500 leading-relaxed mb-6">
                    Reach us through any channel below — or fill the form and we'll get back to you.
                  </p>
                </FadeIn>

                {/* Info cards */}
                <div className="space-y-3">
                  {contactInfo.map((info, i) => (
                    <FadeIn key={info.label} delay={0.07 * i}>
                      {info.href ? (
                        <a href={info.href} className="group flex items-start gap-4 p-5 rounded-2xl border border-gray-100 hover:border-brand-blue/20 hover:shadow-md bg-white transition-all duration-300 block">
                          <div className={`w-11 h-11 rounded-xl ${info.bg} flex items-center justify-center shrink-0`}>
                            <info.icon className={`w-5 h-5 ${info.color}`} />
                          </div>
                          <div>
                            <p className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mb-1">{info.label}</p>
                            {info.lines.map((line) => (
                              <p key={line} className="text-sm font-semibold text-brand-navy group-hover:text-brand-blue transition-colors">{line}</p>
                            ))}
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-start gap-4 p-5 rounded-2xl border border-gray-100 bg-white">
                          <div className={`w-11 h-11 rounded-xl ${info.bg} flex items-center justify-center shrink-0`}>
                            <info.icon className={`w-5 h-5 ${info.color}`} />
                          </div>
                          <div>
                            <p className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mb-1">{info.label}</p>
                            {info.lines.map((line) => (
                              <p key={line} className="text-sm font-semibold text-brand-navy">{line}</p>
                            ))}
                          </div>
                        </div>
                      )}
                    </FadeIn>
                  ))}
                </div>

                {/* Why contact us */}
                <FadeIn delay={0.3}>
                  <div className="bg-[#F8FAFC] rounded-2xl border border-gray-100 p-5">
                    <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-4">Why Contact Us</p>
                    <div className="space-y-3">
                      {whyContact.map((w) => (
                        <div key={w.text} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-600">{w.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              </div>

              {/* ── Right: Form ───────────────────────────────────────── */}
              <FadeIn delay={0.1} className="lg:col-span-3">
                <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100 p-8 md:p-10">
                  <div className="mb-7">
                    <h2 className="text-xl font-bold text-brand-navy mb-1">Send Us a Message</h2>
                    <p className="text-sm text-gray-400">Fill in the form and we'll reach out shortly.</p>
                  </div>
                  <ContactForm />
                </div>
              </FadeIn>

            </div>
          </div>
        </section>

        {/* ── Map / Office Banner ──────────────────────────────────────── */}
        <section className="bg-[#F8FAFC] py-16 md:py-20">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm">
                {/* Map placeholder — styled card */}
                <div className="bg-gradient-to-br from-brand-navy to-brand-indigo relative overflow-hidden min-h-[300px] md:min-h-[380px] flex items-center justify-center">
                  {/* Grid texture */}
                  <div className="absolute inset-0 opacity-[0.05]"
                    style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
                  <div className="absolute top-0 left-0 w-72 h-72 bg-brand-blue/20 rounded-full blur-3xl" />
                  <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-indigo/30 rounded-full blur-3xl" />

                  <div className="relative z-10 text-center px-6">
                    <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-5">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Visit Our Office</h3>
                    <p className="text-white/50 text-sm mb-6 max-w-sm mx-auto">
                      {contactData.address.line1}<br />
                      {contactData.address.line2}
                    </p>
                    <a
                      href={contactData.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white text-brand-navy px-6 py-3 rounded-full text-sm font-semibold hover:bg-brand-blue hover:text-white transition-all duration-200 group"
                    >
                      <MapPin className="w-4 h-4" />
                      Get Directions
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>

                {/* Info strip */}
                <div className="bg-white grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
                  {[
                    { icon: Clock, label: "Working Hours", value: contactData.workingHours.weekdays },
                    { icon: Phone, label: "Call Us", value: contactData.phones[0] || "" },
                    { icon: Mail, label: "Email Us", value: contactData.emails[0] || "" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-4 px-6 py-5">
                      <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center shrink-0">
                        <item.icon className="w-4 h-4 text-brand-blue" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">{item.label}</p>
                        <p className="text-sm font-semibold text-brand-navy">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── Quick CTA ────────────────────────────────────────────────── */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="text-center">
                <p className="text-gray-400 text-sm mb-3">Prefer a call?</p>
                <h3 className="text-2xl md:text-3xl font-bold text-brand-navy mb-6">
                  Book a Free 30-Min Consultation
                </h3>
                <button
                  onClick={() => window.dispatchEvent(new Event("open-consultation"))}
                  className="inline-flex items-center gap-2 bg-brand-indigo hover:bg-brand-indigo/90 text-white rounded-full px-8 h-12 text-sm font-semibold shadow-lg shadow-brand-indigo/20 transition-all hover:-translate-y-0.5 group"
                >
                  Schedule Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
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
