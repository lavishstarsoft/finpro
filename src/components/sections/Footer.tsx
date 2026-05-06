import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import {
  FileText,
  Building2,
  TrendingUp,
  BookOpen,
  Landmark,
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Twitter,
  Instagram,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "/about" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Contact", href: "#cta" },
];

const serviceLinks = [
  { label: "Tax & Compliance", icon: FileText },
  { label: "Business Registration", icon: Building2 },
  { label: "Virtual CFO", icon: TrendingUp },
  { label: "Bookkeeping", icon: BookOpen },
  { label: "Project Finance", icon: Landmark },
];

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-blue/50 to-transparent" />

      <div className="container-max px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Image
                src="/logo.png"
                alt="Finpro Consulting & Outsourcing"
                width={150}
                height={44}
                className="h-10 brightness-0 invert"
                style={{ width: "auto" }}
              />
            </div>
            <p className="text-sm text-white/40 leading-relaxed mb-6 text-justify">
              Your trusted partner for financial compliance, taxation, and
              business advisory services since 2016.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-blue/20 hover:border-brand-blue/30 transition-all duration-300"
                >
                  <s.icon className="w-4 h-4 text-white/50" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5 text-white/70">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 hover:text-brand-blue transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5 text-white/70">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href="#services"
                    className="flex items-center gap-2 text-sm text-white/40 hover:text-brand-blue transition-colors duration-200"
                  >
                    <s.icon className="w-3.5 h-3.5" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5 text-white/70">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/40">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/30" />
                Hyderabad, Telangana, India
              </li>
              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-sm text-white/40 hover:text-brand-blue transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0 text-white/30" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@finpro.in"
                  className="flex items-center gap-3 text-sm text-white/40 hover:text-brand-blue transition-colors"
                >
                  <Mail className="w-4 h-4 flex-shrink-0 text-white/30" />
                  info@finpro.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-white/10 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/30">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p>&copy; {new Date().getFullYear()} Finpro Consulting & Outsourcing. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white/50 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white/50 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span>Designed and Developed by</span>
            <a
              href="https://www.lavishstar.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-blue hover:underline transition-all font-medium"
            >
              Lavishstar Technologies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
