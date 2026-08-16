import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { brand, hero } from "@/content/site-data";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const siteUrl = `https://${brand.domain}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${brand.name} — ${hero.headline}`,
  description: brand.valueProp,
  keywords: [
    "Google Ads agency Malaysia",
    "Google Ads Kuala Lumpur",
    "WordPress web development Malaysia",
    "digital marketing agency KL",
    "SME digital marketing Malaysia",
  ],
  openGraph: {
    title: `${brand.name} — ${hero.headline}`,
    description: brand.valueProp,
    url: siteUrl,
    siteName: brand.name,
    locale: "en_MY",
    type: "website",
    images: [{ url: "/og-image.svg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${hero.headline}`,
    description: brand.valueProp,
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const isPlaceholder = (v?: string) => !v || v.startsWith("REPLACE_ME");

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: brand.name,
  url: siteUrl,
  email: brand.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kuala Lumpur",
    addressCountry: "MY",
  },
  areaServed: "Malaysia",
  description: brand.valueProp,
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Google Ads Management" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "WordPress Website Development" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO" } },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-bg-deep text-foreground antialiased">
        {children}
        {!isPlaceholder(GA_ID) && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
