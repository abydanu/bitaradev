import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./components/providers/Providers";
import { dictionaries } from "./i18n/dictionaries";
import { bootScript } from "./i18n/boot-script";
import JsonLd from "./components/seo/JsonLd";
import { baseOpenGraph, siteGraph } from "./lib/seo";

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://bitaradev.web.id"),

  title: {
    default: dictionaries.id.meta.title,
    template: "%s | Bitara Dev",
  },

  description: dictionaries.id.meta.description,

  applicationName: "Bitara Dev",
  authors: [{ name: "Bitara Dev" }],
  creator: "Bitara Dev",
  publisher: "Bitara Dev",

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

  openGraph: baseOpenGraph,

  twitter: {
    card: "summary_large_image",
    title: "Bitara Dev - Jasa Pembuatan Website",
    description:
      "Website development dan software solutions untuk bisnis di seluruh Indonesia.",
    images: ["/og-image.png"],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="light" suppressHydrationWarning>
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-P7HRW75X"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <meta name="google-site-verification" content="ymvREDUPX7ttvHXb48m2IH8jdVYhoQ5Rq01xdyV9hEQ" />
        <JsonLd data={siteGraph()} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}