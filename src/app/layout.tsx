import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Harshini Kulandaisamy Ramesh | Cloud Engineer (AWS)",
    template: "%s | HKR Portfolio",
  },
  description:
    "Cloud Engineer (AWS) with a software engineering background — serverless architectures, CI/CD, and infrastructure as code.",
  keywords: [
    "Cloud Engineer",
    "AWS",
    "Serverless",
    "DevOps",
    "Terraform",
    "Portfolio",
  ],
  authors: [{ name: "Harshini Kulandaisamy Ramesh" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "HKR Portfolio",
    title: "Harshini Kulandaisamy Ramesh | Cloud Engineer (AWS)",
    description:
      "Building scalable, cloud-native applications and automated systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshini Kulandaisamy Ramesh | Cloud Engineer (AWS)",
    description:
      "Building scalable, cloud-native applications and automated systems.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans antialiased bg-slate-950 text-slate-50">
        {children}
      </body>
    </html>
  );
}
