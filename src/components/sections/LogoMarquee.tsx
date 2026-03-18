"use client";

import { useState, useEffect } from "react";

type LogoType = {
  name: string;
  text: string;
  style: string;
  imageUrl?: string;
};

function LogoItem({ text, style, imageUrl, name }: { text: string; style: string; imageUrl?: string; name: string }) {
  return (
    <div className="flex items-center justify-center px-8 md:px-12 shrink-0 select-none">
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={`${name} Logo`}
          className="h-8 md:h-12 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
        />
      ) : (
        <span
          className={`text-gray-300 hover:text-brand-navy transition-colors duration-500 cursor-default whitespace-nowrap ${style}`}
        >
          {text}
        </span>
      )}
    </div>
  );
}

export default function LogoMarquee() {
  const [logos, setLogos] = useState<LogoType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/trusted-logos")
      .then((r) => r.json())
      .then((data) => {
        setLogos(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading || logos.length === 0) {
    return (
      <section className="relative bg-white py-10 md:py-12 overflow-hidden border-b border-gray-100/80">
        <p className="text-center text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-8 md:mb-10">
          Trusted by businesses across India
        </p>
        <div className="h-10"></div>
      </section>
    );
  }

  return (
    <section className="relative bg-white py-10 md:py-12 overflow-hidden border-b border-gray-100/80">
      {/* Label */}
      <p className="text-center text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-8 md:mb-10">
        Trusted by businesses across India
      </p>

      {/* Marquee container with edge fades */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />

        {/* Scrolling track */}
        <div className="flex items-center logo-marquee">
          {/* First set */}
          <div className="flex items-center shrink-0 logo-marquee-track">
            {logos.map((logo, i) => (
              <LogoItem key={`${logo.name}-${i}`} text={logo.text} style={logo.style} imageUrl={logo.imageUrl} name={logo.name} />
            ))}
          </div>
          {/* Duplicate for seamless loop */}
          <div className="flex items-center shrink-0 logo-marquee-track" aria-hidden="true">
            {logos.map((logo, i) => (
              <LogoItem key={`dup-${logo.name}-${i}`} text={logo.text} style={logo.style} imageUrl={logo.imageUrl} name={logo.name} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
