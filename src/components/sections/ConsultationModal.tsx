"use client";

import { useEffect, useState, useRef } from "react";
import { X, User, Mail, Phone, Briefcase, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  "Tax & Compliance",
  "Business Registration",
  "Virtual CFO",
  "Bookkeeping & Accounting",
  "Project Finance",
  "GST Filing",
  "Other",
];

export default function ConsultationModal() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  // Listen for custom event from any button
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-consultation", handler);
    return () => window.removeEventListener("open-consultation", handler);
  }, []);

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      // Focus first input after animation
      setTimeout(() => firstInputRef.current?.focus(), 150);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function handleClose() {
    setOpen(false);
    // Reset after close animation
    setTimeout(() => setSubmitted(false), 300);
  }

  function handleBackdropClick(e: React.MouseEvent) {
    if (e.target === backdropRef.current) handleClose();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    const fd = new FormData(e.currentTarget);
    await fetch("/api/consultations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: fd.get("name"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        service: fd.get("service"),
        message: fd.get("message"),
      }),
    });
    setSending(false);
    setSubmitted(true);
  }

  if (!open) return null;

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label="Book a free consultation"
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm"
      style={{
        animation: "backdropFadeIn 0.2s ease-out both",
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
        paddingLeft: "env(safe-area-inset-left)",
        paddingRight: "env(safe-area-inset-right)",
      }}
    >
      <div
        className={`
          relative w-full sm:max-w-lg bg-white
          rounded-t-2xl sm:rounded-2xl
          shadow-2xl shadow-black/20
          max-h-[90vh] sm:max-h-[85vh]
          overflow-hidden
          flex flex-col
          animate-slide-up
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="text-lg font-bold text-brand-navy">Book Free Consultation</h2>
            <p className="text-xs text-gray-400 mt-0.5">We&apos;ll get back to you within 24 hours</p>
          </div>
          <button
            onClick={handleClose}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Body — scrollable */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5 thin-scrollbar">
          {submitted ? (
            /* Success state */
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-5">
                <CheckCircle2 className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-2">Thank You!</h3>
              <p className="text-sm text-gray-500 max-w-xs leading-relaxed mb-8">
                Your consultation request has been submitted. Our team will contact you within 24 hours.
              </p>
              <Button
                onClick={handleClose}
                className="bg-brand-navy hover:bg-brand-navy/90 text-white rounded-full px-8 h-10 text-sm font-medium"
              >
                Done
              </Button>
            </div>
          ) : (
            /* Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label htmlFor="cf-name" className="block text-xs font-semibold text-brand-navy mb-1.5">
                  Full Name <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                  <input
                    ref={firstInputRef}
                    id="cf-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 bg-gray-50/50 text-sm text-brand-navy placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="cf-email" className="block text-xs font-semibold text-brand-navy mb-1.5">
                  Email Address <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 bg-gray-50/50 text-sm text-brand-navy placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="cf-phone" className="block text-xs font-semibold text-brand-navy mb-1.5">
                  Phone Number <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                  <input
                    id="cf-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    pattern="[+]?[0-9\s\-]{10,15}"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 bg-gray-50/50 text-sm text-brand-navy placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label htmlFor="cf-service" className="block text-xs font-semibold text-brand-navy mb-1.5">
                  Service Required <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                  <select
                    id="cf-service"
                    name="service"
                    required
                    defaultValue=""
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 bg-gray-50/50 text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all appearance-none"
                  >
                    <option value="" disabled>Select a service</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {/* Dropdown arrow */}
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="cf-message" className="block text-xs font-semibold text-brand-navy mb-1.5">
                  Message <span className="text-gray-300">(Optional)</span>
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-gray-300 pointer-events-none" />
                  <textarea
                    id="cf-message"
                    name="message"
                    rows={3}
                    placeholder="Tell us about your requirements..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 text-sm text-brand-navy placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all resize-none"
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-gradient-to-r from-brand-blue to-brand-indigo hover:from-brand-blue/90 hover:to-brand-indigo/90 text-white rounded-xl h-12 text-sm font-semibold shadow-lg shadow-brand-blue/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {sending ? (
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                        <path d="M12 2a10 10 0 019.95 9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      Submit Consultation Request
                    </span>
                  )}
                </Button>
              </div>

              <p className="text-[10px] text-gray-400 text-center pt-1">
                By submitting, you agree to our privacy policy. We never share your data.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
