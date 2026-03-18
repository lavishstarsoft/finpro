"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { label: "Home",        href: "/",         matchPath: "/" },
  { label: "About Us",    href: "/about",     matchPath: "/about" },
  { label: "Our Services",href: "/services",  matchPath: "/services" },
  { label: "Blog",        href: "/blog",      matchPath: "/blog" },
  { label: "FAQ",         href: "/faq",       matchPath: "/faq" },
  { label: "Contact Us",  href: "/contact",   matchPath: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  return (
    <>
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm animate-slide-down">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[68px]">

          {/* Logo */}
          <a href="/" className="shrink-0">
            <Image
              src="/logo.png"
              alt="Finpro Consulting & Outsourcing"
              width={160}
              height={46}
              className="h-9 md:h-10"
              style={{ width: "auto" }}
              priority
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-0.5 mx-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.matchPath;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative px-3 py-2 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? "text-brand-blue"
                      : "text-brand-indigo hover:text-brand-blue"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-brand-blue rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <Button
              onClick={() => window.dispatchEvent(new Event("open-consultation"))}
              className="bg-brand-navy hover:bg-brand-navy/90 text-white rounded-full px-5 h-9 text-[13px] font-medium"
            >
              Get Free Consultation
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="xl:hidden p-2 text-brand-navy"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
    </header>

    {/* Mobile Menu Backdrop */}
    <AnimatePresence>
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm xl:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </AnimatePresence>

    {/* Mobile Drawer (Right Side) */}
    <AnimatePresence>
      {mobileOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
          className="fixed top-0 right-0 z-[110] h-full w-[85%] max-w-sm bg-white shadow-2xl xl:hidden flex flex-col"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between h-16 md:h-[68px] px-6 border-b border-gray-100 bg-gray-50/50 shrink-0">
            <span className="text-xs font-bold tracking-widest text-gray-500 uppercase">
              Main Menu
            </span>
            <button
              className="p-2 -mr-2 text-gray-400 hover:text-brand-navy hover:bg-gray-200 rounded-full transition-colors"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} strokeWidth={2.5} />
            </button>
          </div>

          {/* Nav Links */}
          <div className="flex-1 overflow-y-auto py-5 px-4 scrollbar-hide">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.matchPath;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-3.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-brand-blue/5 text-brand-blue"
                        : "text-gray-700 hover:bg-gray-50 hover:text-brand-navy"
                    }`}
                  >
                    {link.label}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${isActive ? "text-brand-blue" : "text-gray-300 opacity-50"}`}>
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Bottom CTA */}
          <div className="p-6 border-t border-gray-100 shrink-0 bg-gray-50/30">
            <Button
              onClick={() => {
                setMobileOpen(false);
                window.dispatchEvent(new Event("open-consultation"));
              }}
              className="bg-brand-blue hover:bg-[#005a87] text-white rounded-xl w-full h-12 text-[15px] font-semibold tracking-wide shadow-md shadow-brand-blue/20"
            >
              Get Free Consultation
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
