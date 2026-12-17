import type { Metadata, Viewport } from "next";
import { Bai_Jamjuree, Bakbak_One } from "next/font/google";

import { isIndexable, site } from "@/lib/site";
import "./globals.css";

const bakbaOne = Bakbak_One({
  variable: "--title-font",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const baiJamjuree = Bai_Jamjuree({
  variable: "--general-font",
  weight: ["700", "600", "500", "400"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  keywords: [...site.keywords],
  category: "Marketing político",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.shortDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.shortDescription,
  },
  robots: isIndexable
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : { index: false, follow: false },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  verification: {
    // Defina as variáveis no ambiente de produção após cadastrar o domínio
    // no Google Search Console / Bing Webmaster Tools.
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={site.language}
      className={`${bakbaOne.variable} ${baiJamjuree.variable} h-full antialiased`}
    >
      <head>
        {/* Sem JS o observer não roda: mostra o conteúdo sem animação */}
        <noscript>
          <style>{`[data-reveal],[data-reveal] > *{opacity:1!important;filter:none!important;transform:none!important;clip-path:none!important}[data-reveal] img{transform:none!important}.mark-draw{background-size:100% 100%!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
