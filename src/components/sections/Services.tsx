import {
  FileText,
  Building2,
  TrendingUp,
  BookOpen,
  Landmark,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Income Tax & GST",
    description:
      "End-to-end Direct & Indirect Tax Compliance and Filing. From ITR Preparation to GST Returns, Audits, and Notices — we keep you on the right side of the law, every Quarter.",
    exploreLabel: "Explore Income Tax & GST",
    href: "/services#tax",
    iconBg: "bg-sky-50",
    iconColor: "text-brand-blue",
    topColor: "from-brand-blue to-cyan-500",
  },
  {
    icon: Building2,
    title: "Business Registration",
    description:
      "Register your Business the right way, the first time. Private Limited Companies, LLPs, Sole Proprietorships, Partnerships, and Import-Export Registrations — fast, Paperwork-free, and fully Compliant.",
    exploreLabel: "Explore Business Registration",
    href: "/services#registration",
    iconBg: "bg-indigo-50",
    iconColor: "text-brand-indigo",
    topColor: "from-brand-indigo to-purple-500",
  },
  {
    icon: TrendingUp,
    title: "Virtual CFO",
    description:
      "CFO-level Financial Intelligence Without the full-time cost. Cash Flow Management, Budgeting, MIS Reporting, Investor Relations, and Strategic Financial Planning — on Demand, as you scale.",
    exploreLabel: "Explore Virtual CFO",
    href: "/services#cfo",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    topColor: "from-emerald-500 to-teal-500",
  },
  {
    icon: BookOpen,
    title: "Accounting & Bookkeeping",
    description:
      "Accurate, timely books so you are always audit-ready. Monthly Reconciliation, Payroll processing, Accounts payable/receivable, and Financial statement preparation — handled end to end.",
    exploreLabel: "Explore Accounting",
    href: "/services#accounting",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    topColor: "from-amber-500 to-orange-500",
  },
  {
    icon: Landmark,
    title: "Project Finance & Report",
    description:
      "Investor-ready Financial Projections and Bankable project reports for funding, loans, and Business Planning. We help you present your numbers with clarity and confidence.",
    exploreLabel: "Explore Project Finance",
    href: "/services#finance",
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
    topColor: "from-rose-500 to-pink-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#F8FAFC] py-20 md:py-28 relative">
      {/* Dot pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#2196D3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-brand-blue text-sm font-semibold tracking-wider uppercase mb-3">
            Five Areas of Expertise
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy mb-4">
            Our Services
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto mb-6 leading-relaxed">
            End-to-end compliance and financial services — all under one roof
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-blue to-brand-indigo rounded-full mx-auto" />
        </div>

        <div className="flex flex-wrap justify-center items-start gap-6 lg:gap-8">
          {services.map((service) => (
            <a
              key={service.title}
              href={service.href}
              className="w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-2rem)] group relative bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 overflow-hidden flex flex-col"
            >
              {/* Decorative background accent */}
              <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 bg-gradient-to-br ${service.topColor}`} />
              
              {/* Top accent line */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.topColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div
                className={`w-14 h-14 rounded-2xl ${service.iconBg} flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-sm`}
              >
                <service.icon className={`w-7 h-7 ${service.iconColor}`} />
              </div>

              <h3 className="text-xl font-bold text-brand-navy mb-3 group-hover:text-brand-blue transition-colors">
                {service.title}
              </h3>
              
              <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-1">
                {service.description}
              </p>

              <div className="flex items-center gap-2 text-xs font-bold text-brand-blue/60 group-hover:text-brand-blue transition-colors mt-auto">
                {service.exploreLabel}
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
