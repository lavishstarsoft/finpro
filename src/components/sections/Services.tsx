import {
  FileText,
  Building2,
  TrendingUp,
  BookOpen,
  Landmark,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Income Tax & GST",
    description: "End-to-end direct & indirect tax compliance and filing.",
    items: [
      "Income Tax Returns",
      "GST Registration & Filing",
      "ROC Annual Compliance",
      "TDS Management",
      "Payroll Processing",
    ],
    iconBg: "bg-sky-50",
    iconColor: "text-brand-blue",
    topColor: "from-brand-blue to-cyan-500",
  },
  {
    icon: Building2,
    title: "Business Registration",
    description: "Register your business structure the right way — fast.",
    items: [
      "Pvt Ltd / LLP / OPC",
      "Partnership Firm",
      "MSME Registration",
      "Shops & Establishment",
      "Import Export Code",
    ],
    iconBg: "bg-indigo-50",
    iconColor: "text-brand-indigo",
    topColor: "from-brand-indigo to-purple-500",
  },
  {
    icon: TrendingUp,
    title: "Virtual CFO",
    description: "CFO-level financial intelligence without the full-time cost.",
    items: [
      "Cash Flow Management",
      "Budgeting & Forecasting",
      "MIS Reporting",
      "Financial Strategy",
      "Investor Readiness",
    ],
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    topColor: "from-emerald-500 to-teal-500",
  },
  {
    icon: BookOpen,
    title: "Accounting",
    description: "Accurate, timely books so you are always audit-ready.",
    items: [
      "Monthly Bookkeeping",
      "Bank Reconciliation",
      "Ledger Maintenance",
      "Financial Statements",
      "Accounts Payable",
    ],
    iconBg: "bg-indigo-50",
    iconColor: "text-brand-indigo",
    topColor: "from-brand-indigo to-purple-500",
  },
  {
    icon: Landmark,
    title: "Project Report",
    description: "Investor- and banker-ready reports for your growth.",
    items: [
      "Bank Loan Reports",
      "CMA Data Preparation",
      "Financial Projections",
      "Subsidy Applications",
      "Working Capital",
    ],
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
          <div className="w-16 h-1 bg-gradient-to-r from-brand-blue to-brand-indigo rounded-full mx-auto" />
        </div>

        <div className="flex flex-wrap justify-center items-start gap-6 lg:gap-8">
          {services.map((service) => (
            <a
              key={service.title}
              href="/services"
              className="w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-2rem)] group relative bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 overflow-hidden"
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
              
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                {service.description}
              </p>

              <div className="flex items-center gap-2 text-xs font-bold text-brand-blue/60 group-hover:text-brand-blue transition-colors">
                Explore Service
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>

              {/* Revealable content on hover */}
              <div className="max-h-0 opacity-0 overflow-hidden transition-all duration-500 group-hover:max-h-[300px] group-hover:opacity-100">
                <div className="h-px bg-gray-100 my-6" />
                <ul className="space-y-3">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-[13px] text-gray-600 font-medium"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 ${service.iconColor} opacity-40`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
