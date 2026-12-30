import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnalyticsTracker from "@/components/analytics/AnalyticsTracker";
import { safeJsonLd } from "@/lib/seo";
import { siteUrl } from "@/sanity/env";
import '@ant-design/v5-patch-for-react-19';

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Manas Kumar | Full Stack Developer | Next.js & Node.js Developer",
  description: "Manas Kumar is a Full Stack Developer with 4+ years of experience building web applications and APIs with React.js, Next.js, Node.js, Express.js, MongoDB, Redis, Docker, and AWS.",
  keywords: [
    "Manas Kumar",
    "Manas Kumar Full Stack Developer",
    "Manas Kumar Node.js Developer",
    "Manas Kumar Next.js Developer",
    "Manas Kumar Portfolio",
    "Manas Kumar Noida",
    "Full Stack Developer India",
    "MERN Stack Developer"
  ],
  authors: [{ name: "Manas Kumar", url: siteUrl }],
  creator: "Manas Kumar",
  publisher: "Manas Kumar",
  alternates: {
    types: {
      "application/rss+xml": `${siteUrl}/feed.xml`,
    },
  },
  openGraph: {
    title: "Manas Kumar | Full Stack Developer",
    description: "Full Stack Developer with 4+ years building web applications using React, Next.js, Node.js, MongoDB, Redis, Docker, and AWS.",
    url: siteUrl,
    siteName: "Manas Kumar Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Manas Kumar — Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manas Kumar | Full Stack Developer",
    description: "Full Stack Developer building web applications with React, Next.js, Node.js, and MongoDB.",
    creator: "@kumarmanas2001",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Manas Kumar — Full Stack Developer Portfolio",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Manas Kumar",
      jobTitle: "Full Stack Developer",
      url: siteUrl,
      email: "mailto:manas@techsunset.com",
      image: `${siteUrl}/images/photo.webp`,
      worksFor: {
        "@type": "Organization",
        name: "Techsunset",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Quantum University",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Noida",
        addressCountry: "IN",
      },
      sameAs: [
        "https://github.com/manaskumar9926",
        "https://www.linkedin.com/in/manas-kumar-6a831b1a0/",
        "https://x.com/kumarmanas2001",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Manas Kumar Portfolio",
      url: siteUrl,
      inLanguage: "en-US",
      author: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${plusJakarta.variable} ${geistMono.variable} antialiased bg-[#06060a] text-slate-50 overflow-x-clip selection:bg-indigo-500 selection:text-white`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(structuredData),
          }}
        />
        <Navbar />
        <main className="relative min-h-screen overflow-x-clip">
          {children}
        </main>
        <WhatsAppButton />
        <AnalyticsTracker />
      </body>
    </html>
  );
}
