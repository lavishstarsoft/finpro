import { ClipboardCheck, Settings, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "REVIEW",
    subtitle: "We Assess Your Needs",
    description:
      "We begin with a thorough review of your current financial standing, compliance status, and business requirements to identify gaps and opportunities.",
    color: "text-brand-blue",
    bg: "bg-brand-blue",
    bgLight: "bg-brand-blue/10",
    gradient: "from-brand-blue/20 to-brand-blue/5",
  },
  {
    number: "02",
    icon: Settings,
    title: "RESOLVE",
    subtitle: "We Handle The Work",
    description:
      "Our team of experts takes over — filing returns, managing registrations, preparing reports, and ensuring every deadline is met with precision.",
    color: "text-brand-indigo",
    bg: "bg-brand-indigo",
    bgLight: "bg-brand-indigo/10",
    gradient: "from-brand-indigo/20 to-brand-indigo/5",
  },
  {
    number: "03",
    icon: Rocket,
    title: "GROW",
    subtitle: "You Focus On Growth",
    description:
      "With compliance handled and finances streamlined, you can focus entirely on scaling your business with confidence and peace of mind.",
    color: "text-emerald-600",
    bg: "bg-emerald-500",
    bgLight: "bg-emerald-500/10",
    gradient: "from-emerald-500/20 to-emerald-500/5",
  },
];

export default function Process() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="inline-block text-brand-blue text-sm font-semibold tracking-wider uppercase mb-3">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy mb-4">
            Our Simple 3-Step Process
          </h2>
          <p className="text-gray-500 leading-relaxed">
            From assessment to execution, we make financial compliance effortless
            so you never miss a deadline again.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, i) => (
            <div key={step.title} className="group relative">
              <div className="relative overflow-hidden rounded-2xl border border-gray-100 hover:border-gray-200 bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                <div
                  className={`relative h-48 md:h-56 bg-gradient-to-b ${step.gradient} flex items-center justify-center overflow-hidden`}
                >
                  <div
                    className={`absolute -top-6 -right-6 w-32 h-32 ${step.bgLight} rounded-full blur-2xl`}
                  />
                  <div
                    className={`absolute -bottom-4 -left-4 w-24 h-24 ${step.bgLight} rounded-full blur-xl`}
                  />
                  <span className="absolute top-5 left-5 text-6xl md:text-7xl font-black text-black/[0.04] select-none">
                    {step.number}
                  </span>
                  <div
                    className={`relative w-20 h-20 ${step.bg} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}
                  >
                    <step.icon className="w-9 h-9 text-white" />
                  </div>
                  <span
                    className={`absolute bottom-4 left-5 text-sm font-bold tracking-widest ${step.color}`}
                  >
                    {step.title}
                  </span>
                </div>

                <div className="p-6 md:p-7">
                  <h3 className="text-lg font-bold text-brand-navy mb-2">
                    {step.subtitle}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 text-gray-300 -translate-y-1/2 z-10">
                  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-gray-300">
                    <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
