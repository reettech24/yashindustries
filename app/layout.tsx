import type { Metadata, Viewport } from "next";
import { Anton, Geist } from "next/font/google";
import InlineScript from "@/components/InlineScript";
import JsonLd from "@/components/JsonLd";
import SiteUI from "@/components/SiteUI";
import { organizationLd, siteUrl } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: site.name,
  // Phone numbers are already linked; stop iOS restyling other digits such as addresses
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${anton.variable} h-full antialiased`}
    >
      <head>
        {/* Apply the saved light/dark theme before first paint to avoid a flash. */}
        <InlineScript html={`try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`} />
      </head>
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        <JsonLd data={organizationLd} />
        <SiteUI>{children}</SiteUI>
      </body>
    </html>
  );
}
