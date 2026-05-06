import {
  ClipboardCheck,
  Settings,
  Rocket,
  Users,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

export default function About() {
  return (
    <section id="about" className="pb-20 md:pb-28 pt-10 md:pt-16 bg-white relative">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Text content */}
          <div>
            <span className="text-brand-blue text-sm font-semibold tracking-wider uppercase mb-3 block">
              About Finpro
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-brand-navy mb-6 leading-tight">
              Your Trusted Partner in{" "}
              <span className="gradient-text">Financial Compliance</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-5 text-justify">
              Finpro Consulting & Outsourcing has been helping businesses since
              2016 with comprehensive financial compliance, registrations,
              taxation, and advisory services. We combine deep domain expertise
              with a client-first approach to deliver results that matter.
            </p>
            <p className="text-gray-500 leading-relaxed text-justify">
              Whether you&apos;re a startup navigating your first compliance
              requirements or an established enterprise optimising your financial
              operations, our team of experienced professionals ensures you stay
              compliant, efficient, and growth-ready.
            </p>
          </div>

          {/* Right — Card grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Top-left — tall card */}
              <div className="row-span-2 rounded-2xl overflow-hidden relative group">
                <div className="h-full min-h-[320px] bg-gradient-to-br from-brand-blue to-brand-indigo p-6 flex flex-col justify-between">
                  <div className="absolute inset-0 opacity-10">
                    <div
                      style={{
                        backgroundImage:
                          "radial-gradient(circle, white 1px, transparent 1px)",
                        backgroundSize: "16px 16px",
                      }}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-4xl font-bold text-white mb-1">500+</div>
                    <div className="text-sm text-white/60">Businesses Served</div>
                  </div>
                  <div className="relative z-10">
                    <div className="text-xs font-bold tracking-widest text-white/40 uppercase">
                      Since 2016
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden group">
                <div className="h-full min-h-[152px] bg-gradient-to-br from-amber-400 to-amber-500 p-5 flex flex-col justify-between relative">
                  <div className="absolute top-3 right-3 w-16 h-16 bg-white/10 rounded-full blur-xl" />
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                      <ClipboardCheck className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-sm font-bold text-white uppercase tracking-wider">Review</div>
                    <div className="text-xs text-white/70 mt-1">We assess your needs</div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden group">
                <div className="h-full min-h-[152px] bg-gradient-to-br from-emerald-400 to-emerald-600 p-5 flex flex-col justify-between relative">
                  <div className="absolute bottom-3 left-3 w-16 h-16 bg-white/10 rounded-full blur-xl" />
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                      <Settings className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-sm font-bold text-white uppercase tracking-wider">Resolve</div>
                    <div className="text-xs text-white/70 mt-1">We handle the work</div>
                  </div>
                </div>
              </div>

              <div className="col-span-2 rounded-2xl overflow-hidden group">
                <div className="bg-white border border-gray-100 p-5 md:p-6 flex items-center gap-5">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-brand-navy flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <Rocket className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-lg font-extrabold text-brand-blue uppercase tracking-wider mb-1">Grow</div>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      With compliance handled, you focus entirely on scaling your business with confidence.
                    </p>
                  </div>
                  <div className="hidden md:flex items-center gap-4 shrink-0">
                    <div className="text-center">
                      <div className="flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4 text-brand-blue" />
                        <span className="text-sm font-bold text-brand-navy">100%</span>
                      </div>
                      <span className="text-[10px] text-gray-400">Compliant</span>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center gap-1">
                        <BarChart3 className="w-4 h-4 text-emerald-500" />
                        <span className="text-sm font-bold text-brand-navy">8+ Yrs</span>
                      </div>
                      <span className="text-[10px] text-gray-400">Experience</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-blue/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-brand-indigo/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
