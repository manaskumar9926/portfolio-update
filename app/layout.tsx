import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CursorGlow from "@/components/CursorGlow";
import BackgroundElements from "@/components/BackgroundElements";
import WhatsAppButton from "@/components/WhatsAppButton";
import 'remixicon/fonts/remixicon.css'
import '@ant-design/v5-patch-for-react-19';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ermanas.in'),
  title: "Manas Kumar | Full Stack Developer | Next.js & Node.js Developer",
  description: "Manas Kumar is a Full Stack Developer specializing in Next.js, React.js, Node.js, MongoDB, AWS and modern web applications. Explore projects, experience and portfolio.",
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
  authors: [{ name: "Manas Kumar" }],
  creator: "Manas Kumar",
  publisher: "Manas Kumar",
  alternates: {
    canonical: "https://www.ermanas.in",
  },
  openGraph: {
    title: "Manas Kumar | Full Stack Developer",
    description: "Full Stack Developer specializing in Next.js, React.js, Node.js and AWS.",
    url: "https://www.ermanas.in",
    siteName: "Manas Kumar Portfolio",
    locale: "en_US",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manas Kumar | Full Stack Developer",
    description: "Portfolio of Manas Kumar, Full Stack Developer specializing in Next.js and Node.js.",
    images: ["/og-image.png"],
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Manas Kumar",
              "jobTitle": "Full Stack Developer",
              "url": "https://www.ermanas.in",
              "email": "manas@techsunset.com",
              "sameAs": [
                "https://github.com/manaskumar9926",
                "https://www.linkedin.com/in/manas-kumar-6a831b1a0/"
              ]
            })
          }}
        />
        <CursorGlow />
        <BackgroundElements />
        <Navbar />
        <WhatsAppButton />
        <main className="relative min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
