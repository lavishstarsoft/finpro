import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/ui/whatsapp-button";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Finpro Consulting & Outsourcing | Smart Financial Compliance",
  description:
    "Finpro simplifies tax, compliance, and financial management for growing businesses. Expert services in GST, Income Tax, Business Registration, Virtual CFO, Bookkeeping, and Project Finance.",
  keywords: [
    "financial compliance",
    "GST filing",
    "income tax returns",
    "business registration",
    "virtual CFO",
    "bookkeeping",
    "tax planning",
    "India",
    "Hyderabad",
    "Finpro",
  ],
  authors: [{ name: "Finpro Consulting & Outsourcing" }],
  openGraph: {
    title: "Finpro Consulting & Outsourcing | Smart Financial Compliance",
    description:
      "We simplify tax, compliance, and financial management so you can focus on building your business.",
    type: "website",
    locale: "en_IN",
    siteName: "Finpro Consulting & Outsourcing",
  },
  twitter: {
    card: "summary_large_image",
    title: "Finpro Consulting & Outsourcing",
    description:
      "Smart Financial Compliance for Growing Businesses",
  },
  icons: {
    icon: [
      { url: "/finpro.png", type: "image/png", sizes: "any" },
    ],
    apple: [
      { url: "/finpro.png", type: "image/png" },
    ],
    shortcut: "/finpro.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body className="relative font-sans antialiased" suppressHydrationWarning>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
