"use client";

import dynamic from "next/dynamic";

// Lazy load the heavy client component (animated counters) with SSR disabled
const Statistics = dynamic(
  () => import("@/components/sections/Statistics"),
  { ssr: false }
);

export default function StatisticsWrapper() {
  return <Statistics />;
}