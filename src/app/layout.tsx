import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const siteUrl = "https://perpendicular.studio";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Perpendicular — Creative Tech Lab",
    template: "%s · Perpendicular",
  },
  description:
    "Perpendicular is a creative technology lab solving business problems through software, automation, and product design. Business consulting, web and mobile apps, AI integrations, and product innovation.",
  keywords: [
    "Perpendicular",
    "creative tech lab",
    "software development agency",
    "business consulting",
    "digital transformation",
    "SaaS development",
    "AI integration",
    "product design studio",
    "automation systems",
  ],
  authors: [{ name: "Perpendicular" }],
  creator: "Perpendicular",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Perpendicular — Creative Tech Lab",
    description:
      "We solve business problems through technology. Strategy, software, and automation for startups, growing businesses, and enterprises.",
    siteName: "Perpendicular",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Perpendicular — Creative Tech Lab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perpendicular — Creative Tech Lab",
    description: "We solve business problems through technology.",
    images: ["/images/og-cover.jpg"],
  },
  icons: {
    icon: "/images/mark.svg",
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
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased bg-base text-ink`}
      >
        <ScrollProgressBar />
        {children}
      </body>
    </html>
  );
}
