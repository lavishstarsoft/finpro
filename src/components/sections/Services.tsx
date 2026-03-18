import {
  FileText,
  Building2,
  TrendingUp,
  BookOpen,
  Landmark,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Income Tax, GST, ROC & Payroll Services",
    items: [
      "Income Tax Returns",
      "GST Registration & Filing",
      "ROC Annual Compliance",
      "TDS Management",
      "Payroll Processing",
      "Tax Planning",
    ],
    iconBg: "bg-sky-50",
    iconColor: "text-brand-blue",
    topColor: "from-brand-blue to-cyan-500",
  },
  {
    icon: Building2,
    title: "Business Registration Services",
    items: [
      "Pvt Ltd / LLP / OPC",
      "Partnership Firm",
      "GST Registration",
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
    title: "Virtual CFO Services",
    items: [
      "Cash Flow Management",
      "Budgeting & Forecasting",
      "MIS Reporting",
      "Financial Strategy",
      "Investor Readiness",
      "Cost Optimisation",
    ],
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    topColor: "from-emerald-500 to-teal-500",
  },
  {
    icon: BookOpen,
    title: "Accounting & Bookkeeping Services",
    items: [
      "Monthly Bookkeeping",
      "Bank Reconciliation",
      "Ledger Maintenance",
      "Financial Statements",
      "Accounts Payable & Receivable",
      "Audit Preparation",
    ],
    iconBg: "bg-indigo-50",
    iconColor: "text-brand-indigo",
    topColor: "from-brand-indigo to-purple-500",
  },
  {
    icon: Landmark,
    title: "Project Report & Finance",
    items: [
      "Bank Loan Project Reports",
      "CMA Data Preparation",
      "Financial Projections",
      "Subsidy Applications",
      "MUDRA / Startup India",
      "Working Capital Assessment",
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

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
            >
              {/* Top accent line */}
              <div
                className={`absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r ${service.topColor} rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div
                className={`w-12 h-12 rounded-xl ${service.iconBg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
              >
                <service.icon className={`w-6 h-6 ${service.iconColor}`} />
              </div>

              <h3 className="text-lg font-semibold text-brand-navy mb-4 leading-snug">
                {service.title}
              </h3>

              <ul className="space-y-2.5">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-gray-600"
                  >
                    <ChevronRight
                      className={`w-3.5 h-3.5 ${service.iconColor} opacity-50 group-hover:opacity-100 transition-opacity`}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
