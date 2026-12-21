import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-provider";
import { LanguageProvider } from "@/lib/language-provider";
import MotionProvider from "@/components/MotionProvider";
import { SITE_URL } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#04040A" },
    { media: "(prefers-color-scheme: light)", color: "#F5F5FA" },
  ],
};

const homeTitle = "Eligent AI | Web & App Development, Marketing and AI Agents";
const homeDescription = "We build websites, mobile apps and digital marketing campaigns in Lucknow and custom AI agents across India. Preview our WhatsApp AI Receptionist for clinics.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: homeTitle,
    template: "%s | Eligent AI",
  },
  description: homeDescription,
  keywords: [
    // Brand (spaced + one-word for discovery)
    "Eligent AI",
    "EligentAI",
    "eligentai",
    "eligentai.com",
    "Eligent",
    "web development", "mobile app development", "digital marketing",
    // Core service intents
    "AI services",
    "AI service company",
    "AI agency",
    "AI automation",
    "business automation AI",
    "AI process automation",
    "workflow automation AI",
    // Agents & chat
    "AI agent",
    "AI agents",
    "custom AI agents",
    "AI chatbot for business",
    "conversational AI",
    // Receptionist / booking
    "AI receptionist",
    "WhatsApp AI receptionist",
    "AI receptionist for clinics",
    "AI appointment booking",
    "virtual AI receptionist",
    "AI front desk",
    // Support & knowledge
    "AI customer support",
    "AI customer support automation",
    "AI support agent",
    "RAG systems",
    "AI knowledge assistant",
    // Analytics & stack
    "AI analytics dashboard",
    "natural language SQL",
    "LangChain",
    "LangGraph",
    "OpenAI agents",
    // Geo / buyer modifiers
    "AI development company India",
    "hire AI engineer",
    "AI automation agency",
  ],
  authors: [{ name: "Shadab Khan", url: "https://www.linkedin.com/in/shadabkhanai" }],
  creator: "Eligent AI",
  publisher: "Eligent AI",
  category: "technology",
  applicationName: "Eligent AI",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: homeTitle,
    description: homeDescription,
    siteName: "Eligent AI",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Eligent AI | Custom development, AI automation and digital marketing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/opengraph-image"],
    creator: "@shadabbuilds",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Eligent AI",
      legalName: "Eligent AI",
      alternateName: ["EligentAI", "eligentai", "Eligent", "Eligent AI Studio"],
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo2.png`,
      },
      image: `${SITE_URL}/logo2.png`,
      email: "contact@eligentai.com",
      description: homeDescription,
      knowsAbout: [
        "Website development",
        "Mobile app development",
        "Digital marketing",
        "AI services",
        "AI agents",
        "AI automation",
        "AI receptionist",
        "WhatsApp AI",
        "Business process automation",
        "Customer support AI",
        "RAG",
        "LangChain",
        "LangGraph",
      ],
      founder: { "@id": `${SITE_URL}/#founder` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lucknow",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "contact@eligentai.com",
          availableLanguage: ["English", "Hindi", "Spanish", "French"],
          url: SITE_URL,
        },
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "contact@eligentai.com",
          availableLanguage: ["English", "Hindi"],
        },
      ],
      sameAs: [
        "https://www.linkedin.com/in/shadabkhanai",
        "https://x.com/shadabbuilds",
        "https://youtube.com/@eligentai",
        "https://github.com/EligentAI",
        SITE_URL,
      ],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: "Shadab Khan",
      alternateName: ["shadabbuilds", "Shadab Khan AI"],
      jobTitle: "Founder & AI Engineer",
      url: SITE_URL,
      worksFor: { "@id": `${SITE_URL}/#organization` },
      description:
        "Shadab Khan (shadabbuilds) is the founder of Eligent AI. He builds AI services, AI agents, AI front desk systems, and automation for businesses worldwide from Lucknow, India.",
      knowsAbout: [
        "AI services",
        "AI agents",
        "AI automation",
        "AI receptionist",
        "WhatsApp AI receptionists",
        "AI customer support automation",
        "RAG systems",
        "LangChain",
        "LangGraph",
        "Business process automation",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lucknow",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.linkedin.com/in/shadabkhanai",
        "https://x.com/shadabbuilds",
        "https://youtube.com/@eligentai",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Eligent AI",
      alternateName: ["EligentAI", "eligentai", "eligentai.com", "Eligent AI"],
      description: homeDescription,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: ["en", "es", "fr"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="font-dm antialiased" style={{ backgroundColor: "var(--color-bg)", color: "var(--color-text-primary)" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider>
          <LanguageProvider>
            <MotionProvider>
            <div className="noise-overlay" aria-hidden="true" />
            {children}
          </MotionProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
