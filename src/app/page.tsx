import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import LogoMarquee from "@/components/sections/LogoMarquee";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import StatisticsWrapper from "@/components/sections/StatisticsWrapper";
import Testimonials from "@/components/sections/Testimonials";
import Blog from "@/components/sections/Blog";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import ConsultationModal from "@/components/sections/ConsultationModal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Sections BEFORE Statistics — scroll over it */}
        <div className="relative z-10 bg-white">
          <Hero />
          <LogoMarquee />
          <About />
          <Services />
          <Process />
        </div>

        {/* Statistics */}
        <div className="relative z-[1]">
          <StatisticsWrapper />
        </div>

        {/* Sections AFTER Statistics — scroll over it */}
        <div className="relative z-10 bg-white">
          <WhyChooseUs />
          <Testimonials />
          <Blog />
          <CTA />
        </div>
      </main>

      {/* Footer — parallax reveal (Desktop only to prevent mobile cutoff) */}
      <div className="relative md:sticky bottom-0 z-0">
        <Footer />
      </div>
      <ConsultationModal />
    </>
  );
}
