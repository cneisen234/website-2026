import type { Metadata, Viewport } from "next";
import { Fraunces, Inter_Tight } from "next/font/google";
import { connection } from "next/server";
import { LenaForCustomers } from "@/lib/pilot-light";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { siteUrl } from "@/lib/site";

// Warm, characterful serif for headlines — friendly where Instrument Serif was formal
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"], // finer letterforms at headline size
  variable: "--font-heading",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Kindling Digital",
  appleWebApp: { title: "Kindling Digital" },
  openGraph: { siteName: "Kindling Digital" },
  title: "Kindling Digital — Custom digital solutions for your business",
  description:
    "Custom websites, software and tech support built around how your business runs. Based in Fairview, Michigan.",
  // Stop phones from auto-linking example emails/phone numbers into tappable links
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

// Business details for Google (not shown on the page). The home base is Fairview, Michigan;
// areaServed says we work with businesses anywhere in the US, so we aren't read as local-only.
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Kindling Digital",
  url: "https://www.kindlingdigital.org",
  logo: "https://www.kindlingdigital.org/kindling-flame.webp",
  email: "chris@kindlingdigital.org",
  telephone: "+1-701-429-4837",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Fairview",
    addressRegion: "MI",
    postalCode: "48621",
    addressCountry: "US",
  },
  areaServed: { "@type": "Country", name: "United States" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F1EB",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Every page renders on request (docs/site-conventions.md §6, in Pilot Light), so Lena's chat follows
  // her add-on being on or off at once, not at the next deploy.
  await connection();
  return (
    <html lang="en">
      <body className={`${interTight.variable} ${fraunces.variable} flex flex-col min-h-screen`}>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        <Navigation />
        {children}
        <Footer />
        <LenaForCustomers />
      </body>
    </html>
  );
}
