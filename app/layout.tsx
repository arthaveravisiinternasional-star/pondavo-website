import type { Metadata, Viewport } from "next";
import { Google_Sans } from "next/font/google";
import { AosInit } from "@/components/providers";
import { site } from "@/lib/site";
import "./globals.css";

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  display: "swap",
  // Next has no metric overrides for Google Sans, so it cannot build an adjusted
  // fallback; disable the attempt and fall back to the system UI font instead.
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});

// Icons, apple-icon, opengraph-image and manifest come from file conventions in app/.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  appleWebApp: { title: site.name },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${googleSans.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        {children}
        <AosInit />
      </body>
    </html>
  );
}
