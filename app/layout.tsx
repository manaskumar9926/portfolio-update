import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// import MainLayout from "@/components/main-layout"; // Removing MainLayout usage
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
  metadataBase: new URL('https://ermanas.in'),
  title: "Manas Kumar – Senior Full Stack Developer | Next.js, Node.js, AWS",
  description: "Senior Full Stack Developer specializing in scalable web applications using Next.js, Node.js, NestJS, and AWS. Explore projects, experience, and case studies.",
  keywords: ["Full Stack Developer", "Next.js Developer", "Node.js Developer", "Backend Engineer", "NestJS", "AWS", "MERN Stack"],
  authors: [{ name: "Manas Kumar" }],
  creator: "Manas Kumar",
  publisher: "Manas Kumar",
  alternates: {
    canonical: "https://ermanas.in",
  },
  openGraph: {
    title: "Manas Kumar – Senior Full Stack Developer | Next.js, Node.js, AWS",
    description: "Senior Full Stack Developer specializing in scalable web applications using Next.js, Node.js, NestJS, and AWS.",
    url: "https://ermanas.in",
    siteName: "Manas Kumar Portfolio",
    locale: "en_US",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manas Kumar – Senior Full Stack Developer | Next.js, Node.js, AWS",
    description: "Senior Full Stack Developer specializing in scalable web applications using Next.js, Node.js, NestJS, and AWS.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground`}
      >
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
