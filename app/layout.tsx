import type { Metadata } from "next";
import "./globals.css";

/* ============================================================
   Root Layout — Server Component
   Provides HTML shell, metadata, and font loading.
   Fonts are loaded via CSS @import in globals.css (Inter).
   ============================================================ */

export const metadata: Metadata = {
  title: "Accredian Enterprise | Corporate Training & Upskilling Platform",
  description:
    "Cultivate high-performance teams with Accredian's enterprise training platform. Tailored solutions, industry-leading expertise, and measurable ROI for modern organizations.",
  keywords: [
    "corporate training",
    "enterprise upskilling",
    "AI training",
    "leadership development",
    "Accredian",
  ],
  openGraph: {
    title: "Accredian Enterprise | Next-Gen Expertise for Your Enterprise",
    description:
      "Strategic workforce transformation through tailored training programs in AI, Data Science, Product Management, and Leadership.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
