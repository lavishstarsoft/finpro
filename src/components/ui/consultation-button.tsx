"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function ConsultationButton({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Button
      onClick={() => window.dispatchEvent(new Event("open-consultation"))}
      size="lg"
      className={className}
    >
      {children ?? (
        <span className="inline-flex items-center gap-2">
          Book Free Consultation
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </span>
      )}
    </Button>
  );
}
