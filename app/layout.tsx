import type { Metadata } from "next";
import { Archivo, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  SITE_LOGO,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/lib/seo";
import { SITE_ICONS } from "@/lib/site-icons";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-sans",
  display: "swap",
});

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  variable: "--font-urdu",
  display: "swap",
  preload: false,
});

const DEFAULT_TITLE =
  "Professional IT & AI Courses in Pakistan | Pakish Institute";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Pakish Institute",
    "professional IT courses Pakistan",
    "AI courses Pakistan",
    "online IT training Pakistan",
    "web development courses Pakistan",
    "freelancing courses Pakistan",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "education",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: SITE_ICONS,
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    siteName: SITE_NAME,
    images: [
      {
        url: absoluteUrl(DEFAULT_OG_IMAGE),
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Professional IT & AI Training`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [absoluteUrl(DEFAULT_OG_IMAGE)],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-sans antialiased", archivo.variable, nastaliq.variable)}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "EducationalOrganization",
                  "@id": `${SITE_URL}/#organization`,
                  name: "Pakish Institute",
                  alternateName: SITE_NAME,
                  url: SITE_URL,
                  description: DEFAULT_DESCRIPTION,
                  logo: absoluteUrl(SITE_LOGO),
                  parentOrganization: {
                    "@type": "Organization",
                    name: "Pakish Group",
                    foundingDate: "1999",
                  },
                  slogan: "Hum parhatay nahi, sikhatay hain (We don't just teach. We build skills.)",
                  knowsAbout: [
                    "Generative AI",
                    "AI productivity and automation",
                    "Full stack web development",
                    "WordPress and WooCommerce",
                    "Cloud and DevOps",
                    "Freelancing",
                    "Business English",
                  ],
                  areaServed: {
                    "@type": "Country",
                    name: "Pakistan",
                  },
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+92-300-8222456",
                    contactType: "admissions",
                    email: "admin@pakish.org",
                    availableLanguage: ["English", "Urdu"],
                    areaServed: "PK",
                  },
                  sameAs: ["https://www.facebook.com/pakishinstitute/"],
                  location: {
                    "@type": "Place",
                    name: "Pakish.ORG Gulshan-e-Iqbal Campus",
                    address: {
                      "@type": "PostalAddress",
                      streetAddress: "Main University Road, Gulshan-e-Iqbal",
                      addressLocality: "Karachi",
                      addressRegion: "Sindh",
                      addressCountry: "PK",
                    },
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  url: SITE_URL,
                  name: SITE_NAME,
                  description: DEFAULT_DESCRIPTION,
                  publisher: { "@id": `${SITE_URL}/#organization` },
                  inLanguage: "en-PK",
                },
              ],
            }),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />

          <main className="flex-1 w-full">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
