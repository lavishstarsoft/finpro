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
  Building2,
  ChevronDown,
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
  address: { line1: "Finpro Consulting Services", line2: "Hyderabad, Telangana, India" },
  phones: ["+91 98765 43210", "+91 90000 12345"],
  emails: ["info@finproconsulting.in"],
  workingHours: { weekdays: "Mon – Sat: 10:00 AM – 7:00 PM", weekend: "Sunday: Closed" },
  mapUrl: "https://maps.google.com",
};

const services = [
  "Tax & Compliance",
  "Business Registration",
  "Virtual CFO",
  "Bookkeeping & Accounting",
  "Project Finance Report",
  "Other",
];

const whyContact = [
  "Free initial consultation — no obligation, no commitment",
  "Response within 4 business hours, guaranteed",
  "Dedicated expert assigned to your specific query",
  "Transparent pricing — no hidden charges, ever",
  "Serving businesses across Hyderabad and pan-India",
];

const processSteps = [
  {
    step: "1",
    title: "Submit Form",
    desc: "Takes less than 2 minutes.",
  },
  {
    step: "2",
    title: "Expert Review",
    desc: "We review your query and assign the right specialist.",
  },
  {
    step: "3",
    title: "We Call You",
    desc: "Within 4 business hours on the number provided.",
  },
  {
    step: "4",
    title: "Free Consultation",
    desc: "A no-pressure 30-minute call to understand your needs.",
  },
];

function phoneHref(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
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
            <option value="">Select a service</option>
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
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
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

  const contactInfo = contactData;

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
                ✅ We respond within 4 business hours
              </span>
            </div>
            <h1 className="animate-fade-in-up-d1 text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-brand-navy leading-[1.08] tracking-tight mb-5">
              Get a Free Consultation — <br />
              <span className="gradient-text">No Obligation, No Jargon.</span>
            </h1>
            <p className="animate-fade-in-up-d2 text-base md:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed text-justify md:text-center">
              Tell us about your business and we&apos;ll connect you with the right
              expert within 4 business hours. Whether you have a compliance question,
              need a quote, or just want to explore your options — we&apos;re here to help.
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
                    Reach us through any channel below — or fill the form and we&apos;ll get back to you.
                  </p>
                </FadeIn>

                {/* Info cards */}
                <div className="space-y-3">
                  <FadeIn delay={0.07}>
                    <div className="flex items-start gap-4 p-5 rounded-2xl border border-gray-100 bg-white">
                      <div className="w-11 h-11 rounded-xl bg-brand-blue/10 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-brand-blue" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mb-1">📍 Office Address</p>
                        <p className="text-sm font-semibold text-brand-navy">{contactInfo.address.line1}</p>
                        <p className="text-sm font-semibold text-brand-navy">{contactInfo.address.line2}</p>
                      </div>
                    </div>
                  </FadeIn>

                  <FadeIn delay={0.14}>
                    <div className="flex items-start gap-4 p-5 rounded-2xl border border-gray-100 bg-white">
                      <div className="w-11 h-11 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mb-1">📞 Phone / WhatsApp</p>
                        <div className="space-y-1">
                          {contactInfo.phones.map((phone) => (
                            <a
                              key={phone}
                              href={phoneHref(phone)}
                              className="block text-sm font-semibold text-brand-navy hover:text-brand-blue transition-colors"
                            >
                              {phone}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </FadeIn>

                  <FadeIn delay={0.21}>
                    <a
                      href={`mailto:${contactInfo.emails[0]}`}
                      className="group flex items-start gap-4 p-5 rounded-2xl border border-gray-100 hover:border-brand-blue/20 hover:shadow-md bg-white transition-all duration-300 block"
                    >
                      <div className="w-11 h-11 rounded-xl bg-brand-indigo/10 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-brand-indigo" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mb-1">✉️ Email</p>
                        {contactInfo.emails.map((email) => (
                          <p key={email} className="text-sm font-semibold text-brand-navy group-hover:text-brand-blue transition-colors">
                            {email}
                          </p>
                        ))}
                      </div>
                    </a>
                  </FadeIn>

                  <FadeIn delay={0.28}>
                    <div className="flex items-start gap-4 p-5 rounded-2xl border border-gray-100 bg-white">
                      <div className="w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mb-1">🕐 Working Hours</p>
                        <p className="text-sm font-semibold text-brand-navy">{contactInfo.workingHours.weekdays}</p>
                        <p className="text-sm font-semibold text-brand-navy">{contactInfo.workingHours.weekend}</p>
                      </div>
                    </div>
                  </FadeIn>
                </div>

                {/* Why contact us */}
                <FadeIn delay={0.3}>
                  <div className="bg-[#F8FAFC] rounded-2xl border border-gray-100 p-5">
                    <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-4">Why Contact Us?</p>
                    <div className="space-y-3">
                      {whyContact.map((text) => (
                        <div key={text} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-600">{text}</span>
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

        {/* ── What Happens Next ─────────────────────────────────────────── */}
        <section className="py-16 md:py-20 bg-[#F8FAFC] border-y border-gray-100">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-2">
                What Happens After You Submit?
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 max-w-5xl mx-auto relative">
              <div className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-px bg-gradient-to-r from-brand-blue/20 via-brand-blue/40 to-brand-blue/20" />

              {processSteps.map((item, i) => (
                <FadeIn key={item.title} delay={0.08 * i}>
                  <div className="relative bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 h-full text-center">
                    <div className="w-10 h-10 rounded-full bg-brand-blue text-white text-sm font-bold flex items-center justify-center mx-auto mb-4 relative z-10">
                      {item.step}
                    </div>
                    <h3 className="text-sm font-bold text-brand-navy mb-2">{item.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Map / Office Banner ──────────────────────────────────────── */}
        <section className="bg-white py-16 md:py-20">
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
                      Get Directions
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>

                {/* Info strip */}
                <div className="bg-white grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
                  {[
                    { label: "🕐 Working Hours", value: contactData.workingHours.weekdays },
                    {
                      label: "📞 Call Us",
                      value: contactData.phones[0] || "",
                      href: contactData.phones[0] ? phoneHref(contactData.phones[0]) : undefined,
                    },
                    {
                      label: "✉️ Email Us",
                      value: contactData.emails[0] || "",
                      href: contactData.emails[0] ? `mailto:${contactData.emails[0]}` : undefined,
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-4 px-6 py-5">
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} className="text-sm font-semibold text-brand-navy hover:text-brand-blue transition-colors">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-semibold text-brand-navy">{item.value}</p>
                        )}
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
