"use client";

import { useState, useEffect } from "react";
import { Star, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Testimonial = {
  _id: string;
  name: string;
  initials: string;
  color: string;
  rating: number;
  review: string;
  date: string;
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i < rating
              ? "text-amber-400 fill-amber-400"
              : "text-gray-200 fill-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/testimonials")
      .then((r) => r.json())
      .then((data) => {
        setTestimonials(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section className="py-20 md:py-28 bg-[#FDF8F3]">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="inline-block text-brand-blue text-sm font-semibold tracking-wider uppercase mb-3">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-brand-navy mb-4 leading-tight">
            Celebrating Our Clients&apos; Success
          </h2>
          <p className="text-gray-500 leading-relaxed">
            We love hearing from our clients about their experience working with
            us. Here&apos;s what some of them have to say.
          </p>
        </div>

        {/* Testimonial Cards */}
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <Loader2 className="w-8 h-8 text-brand-blue animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5 lg:gap-6 max-w-5xl mx-auto">
            {testimonials.map((t, i) => {
              const isBig = i === 1 || i === 2;
              return (
                <div
                  key={t._id}
                  className={`group bg-white rounded-2xl border border-gray-100 hover:border-gray-200 p-6 ${isBig ? "lg:p-8" : ""} shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex flex-col ${
                    isBig ? "md:col-span-3" : "md:col-span-2"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`${isBig ? "w-14 h-14" : "w-12 h-12"} rounded-full ${t.color} flex items-center justify-center shrink-0`}
                    >
                      <span className={`text-white font-bold ${isBig ? "text-base" : "text-sm"}`}>
                        {t.initials}
                      </span>
                    </div>
                    <div>
                      <h4 className={`font-bold text-brand-navy mb-0.5 ${isBig ? "text-base" : "text-sm"}`}>
                        {t.name}
                      </h4>
                      <StarRating rating={t.rating} />
                    </div>
                  </div>

                  <p className={`text-gray-500 leading-relaxed flex-1 text-justify ${isBig ? "text-base" : "text-sm"}`}>
                    &ldquo;{t.review}&rdquo;
                  </p>

                  <p className="text-xs text-gray-400 mt-4">
                    &mdash; {t.name}
                  </p>

                  <p className="text-sm font-semibold text-brand-navy mt-3 pt-3 border-t border-gray-100">
                    {t.date}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        <div className="text-center mt-10">
          <Button
            variant="outline"
            className="rounded-full px-8 h-10 text-sm font-medium border-gray-200 text-gray-500 hover:text-brand-navy hover:border-gray-300"
          >
            Load More Reviews
          </Button>
        </div>
      </div>
    </section>
  );
}
