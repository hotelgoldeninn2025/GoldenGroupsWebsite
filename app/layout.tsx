import type { Metadata, Viewport } from "next";
import { serif, sans } from "./fonts";
import { brand } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: {
    default: `${brand.name} | ${brand.descriptor}`,
    template: `%s | ${brand.name}`,
  },
  description: brand.description,
  openGraph: {
    title: `${brand.name} | ${brand.descriptor}`,
    description: brand.description,
    siteName: brand.name,
    type: "website",
    locale: "en_IN",
  },
  icons: {
  icon: "/images/logo.png",
  apple: "/images/logo.png",
},
};

export const viewport: Viewport = {
  themeColor: "#14110d",
  width: "device-width",
  initialScale: 1,
};

// Runs before the page paints: marks JS as available and skips the intro on repeat visits
const bootScript = `(function(){try{var d=document.documentElement;d.classList.add('js');if(sessionStorage.getItem('gi-intro'))d.classList.add('seen');}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
