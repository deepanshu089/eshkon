import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { COMPANY_INFO } from "@/data/eshkon";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://eshkon.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Eshkon | Engineering Teams and Technology Delivery Partner",
    template: "%s | Eshkon",
  },
  description:
    "Build and scale technology capability with Eshkon through IT staff augmentation, dedicated teams, delivery pods, product engineering, web applications, and applied AI.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Eshkon",
    title: "Eshkon | Engineering Teams and Technology Delivery Partner",
    description:
      "Build. Scale. Deliver. Outcome-led engineering teams, delivery pods, and AI enablement built around your business context.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eshkon | Engineering Teams and Technology Delivery Partner",
    description:
      "Build and scale engineering teams, strengthen product delivery, and apply AI with confidence.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY_INFO.name,
    url: SITE_URL,
    email: COMPANY_INFO.emails.sales,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_INFO.headquarters.street,
      addressLocality: COMPANY_INFO.headquarters.city,
      addressRegion: COMPANY_INFO.headquarters.region,
      postalCode: COMPANY_INFO.headquarters.postalCode,
      addressCountry: "IN",
    },
    areaServed: COMPANY_INFO.regionsServed,
    knowsAbout: [
      "IT staff augmentation",
      "Dedicated development teams",
      "Delivery pods",
      "Product engineering",
      "Web and application development",
      "AI and technology enablement",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}

