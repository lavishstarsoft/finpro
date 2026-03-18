"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, FileText, MessageSquare, Phone, MapPin, HelpCircle,
  ChevronLeft, ChevronRight, Menu, ExternalLink, LogOut, User, Users, Tag, Star, Globe,
} from "lucide-react";
import Image from "next/image";

const navItems = [
  { label: "Dashboard",      href: "/dashboard",               icon: LayoutDashboard },
  { label: "Posts",         href: "/dashboard/blogs",         icon: FileText },
  { label: "Categories",    href: "/dashboard/categories",    icon: Tag },
  { label: "Consultations", href: "/dashboard/consultations", icon: MessageSquare },
  { label: "Enquiries",     href: "/dashboard/contacts",      icon: Phone },
  { label: "Contact Info",  href: "/dashboard/contact-info",  icon: MapPin },
  { label: "FAQs",          href: "/dashboard/faqs",          icon: HelpCircle },
  { label: "Testimonials",  href: "/dashboard/testimonials",  icon: Star },
  { label: "Trusted Logos", href: "/dashboard/trusted-logos", icon: Globe },
  { label: "Admin Users",   href: "/dashboard/admins",        icon: Users },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Login page — no sidebar
  if (pathname === "/dashboard/login") return <>{children}</>;

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/dashboard/login");
    router.refresh();
  };

  const Sidebar = ({ mobile = false }) => (
    <div className={`flex flex-col h-full bg-[#23282d] ${mobile ? "w-72" : collapsed ? "w-[60px]" : "w-60"} transition-all duration-200`}>

      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 h-16 border-b border-white/5 shrink-0 ${collapsed && !mobile ? "justify-center px-2" : ""}`}>
        {(!collapsed || mobile) && (
          <Image src="/logo.png" alt="Finpro" width={120} height={36}
            className="h-7 brightness-0 invert" style={{ width: "auto" }} />
        )}
        {collapsed && !mobile && (
          <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center">
            <span className="text-white font-bold text-sm">F</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-3 mx-2 text-sm font-normal transition-colors relative ${
                isActive
                  ? "text-[#00a0d2] bg-white/5 border-l-4 border-[#00a0d2]"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              } ${collapsed && !mobile ? "justify-center px-2 mx-1" : ""} rounded-none`}
              title={collapsed && !mobile ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {(!collapsed || mobile) && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className={`border-t border-white/5 p-3 space-y-1 ${collapsed && !mobile ? "" : ""}`}>
        <Link
          href="/"
          target="_blank"
          className={`flex items-center gap-2 px-3 py-2 text-xs text-gray-400 hover:text-gray-200 transition-colors ${collapsed && !mobile ? "justify-center" : ""}`}
        >
          <ExternalLink className="w-4 h-4 shrink-0" />
          {(!collapsed || mobile) && <span>View Site</span>}
        </Link>
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-400 hover:text-red-400 transition-colors ${collapsed && !mobile ? "justify-center" : ""}`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {(!collapsed || mobile) && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#f1f1f1] overflow-hidden">

      {/* Desktop Sidebar */}
      <div className="hidden md:flex relative">
        <Sidebar />
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors z-10"
        >
          {collapsed ? <ChevronRight className="w-3 h-3 text-gray-600" /> : <ChevronLeft className="w-3 h-3 text-gray-600" />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <Sidebar mobile />
          <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top WordPress-style admin bar */}
        <header className="bg-[#23282d] h-8 flex items-center px-4 shrink-0 border-b border-white/10">
          <div className="flex items-center gap-4 text-xs text-gray-300">
            {/* Empty left side */}
          </div>
          <div className="flex items-center gap-3 ml-auto text-xs">
            <Link href="/" target="_blank" className="text-gray-400 hover:text-white transition-colors flex items-center gap-1">
              <ExternalLink className="w-3 h-3" />
              <span className="hidden sm:inline">Visit Site</span>
            </Link>
            <div className="w-px h-3 bg-white/20" />
            <button onClick={handleLogout} className="text-gray-400 hover:text-red-400 transition-colors flex items-center gap-1">
              <LogOut className="w-3 h-3" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </header>

        {/* WordPress-style page header */}
        <div className="bg-white border-b border-gray-200 py-4 px-6 shrink-0">
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">
              <button
                className="md:hidden p-1.5 text-gray-600 hover:text-gray-900 transition-colors"
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-xl font-normal text-gray-900 leading-none">
                  {pathname === "/dashboard" && "Dashboard"}
                  {pathname.startsWith("/dashboard/blogs") && "Posts"}
                  {pathname.startsWith("/dashboard/categories") && "Categories"}
                  {pathname.startsWith("/dashboard/consultations") && "Consultations"}
                  {pathname.startsWith("/dashboard/contacts") && "Enquiries"}
                  {pathname.startsWith("/dashboard/contact-info") && "Contact Info"}
                  {pathname.startsWith("/dashboard/faqs") && "FAQs"}
                  {pathname.startsWith("/dashboard/testimonials") && "Testimonials"}
                  {pathname.startsWith("/dashboard/trusted-logos") && "Trusted Logos"}
                  {pathname.startsWith("/dashboard/admins") && "Admin Users"}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {pathname.startsWith("/dashboard/blogs") && !pathname.includes("/edit/") && !pathname.includes("/new") && (
                <Link
                  href="/dashboard/blogs/new"
                  className="inline-flex items-center px-4 py-2 bg-[#0073aa] hover:bg-[#005a87] text-white text-sm font-normal rounded-sm border-0 transition-colors cursor-pointer"
                >
                  Add New
                </Link>
              )}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#0073aa] flex items-center justify-center text-white">
                  <User className="w-4 h-4" />
                </div>
                <span className="text-sm text-gray-700 hidden sm:block font-normal">Admin</span>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}