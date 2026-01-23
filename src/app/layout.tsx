import type { Metadata } from "next";
import { Geist, Geist_Mono, Arima, Rochester } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./_components/Theme-Provider";
import { DockDemo } from "./_components/Dock";
import { StructuredData } from "./seo/structured-data";

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const arima = Arima({
  variable: "--font-arima-sans",
  subsets: ["latin"],
});
const rochester = Rochester({
  variable: "--font-rochester",
  subsets: ["latin"],
  weight: "400",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Satnam | Full-Stack Developer",
  description:
    "Hi, I'm Satnam — a passionate Full Stack Developer specializing in Next.js and the MERN stack. I build modern, responsive web applications and enjoy turning ideas into real-world projects.",
  keywords: [
    "Satnam",
    "Full Stack Developer",
    "Next.js Developer",
    "MERN Stack",
    "Web Developer",
    "Portfolio",
    "React Developer",
  ],
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL,
  },
  authors: [{ name: "Satnam" }],
  openGraph: {
    title: "Satnam | Full-Stack Developer",
    description:
      "Full-stack developer passionate about creating beautiful, functional web experiences.",
    url: process.env.NEXT_PUBLIC_SITE_URL, // change this to your real domain
    siteName: "Satnam Portfolio",
    images: [
      {
        url: process.env.NEXT_PUBLIC_SITE_URL + "/stnam1.jpg", // optional preview image
        width: 1200,
        height: 630,
        alt: "Satnam - Full Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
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
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${rochester.variable} min-h-screen relative `}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <StructuredData />
          <DockDemo />
        </ThemeProvider>
      </body>
    </html>
  );
}
