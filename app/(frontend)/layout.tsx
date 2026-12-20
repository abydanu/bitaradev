import type { Metadata } from "next";
import "./globals.css";
import RootShell from "@/app/components/layout/RootShell";
import { dictionaries } from "@/app/i18n/dictionaries";
import { baseOpenGraph } from "@/app/lib/seo";

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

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
  return <RootShell>{children}</RootShell>;
}