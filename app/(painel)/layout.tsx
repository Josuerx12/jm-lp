import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";

import { fontVariables } from "@/lib/fonts";
import { site } from "@/lib/site";
import "./painel.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Painel", template: `%s | Painel ${site.name}` },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: "dark",
};

export default function PainelRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={site.language}
      className={`${fontVariables} dark h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
        <Toaster theme="dark" position="top-center" richColors />
      </body>
    </html>
  );
}
