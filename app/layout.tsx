import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./components/providers/Providers";
import { bootScript } from "./i18n/boot-script";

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
    default: "Jasa Pembuatan Website & Software Development | Bitara Dev",
    template: "%s | Bitara Dev",
  },

  description:
    "Bitara Dev menyediakan jasa pembuatan website, web application, dan solusi software untuk bisnis, UMKM, serta kebutuhan personal. Melayani seluruh Indonesia secara online.",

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

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://bitaradev.web.id/",
    siteName: "Bitara Dev",
    title: "Bitara Dev - Jasa Pembuatan Website & Software Development",
    description:
      "Solusi digital untuk bisnis dan UMKM. Jasa pembuatan website, web application, dan software development dengan layanan online seluruh Indonesia.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bitara Dev - Website Development dan Digital Solutions",
        type: "image/png",
      },
    ],
  },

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              {
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "Organization",
                    "@id": "https://bitaradev.web.id/#organization",
                    "name": "Bitara Dev",
                    "url": "https://bitaradev.web.id/",
                    "description": "Bitara Dev adalah penyedia layanan website development, web application development, dan digital solutions untuk bisnis, UMKM, serta kebutuhan personal di seluruh Indonesia.",
                    "telephone": "+6283136863620",
                    "contactPoint": {
                      "@type": "ContactPoint",
                      "telephone": "+6283136863620",
                      "contactType": "customer service",
                      "availableLanguage": ["Indonesian"]
                    }
                  },
                  {
                    "@type": "WebSite",
                    "@id": "https://bitaradev.web.id/#website",
                    "url": "https://bitaradev.web.id/",
                    "name": "Bitara Dev",
                    "publisher": {
                      "@id": "https://bitaradev.web.id/#organization"
                    },
                    "inLanguage": "id-ID"
                  },
                  {
                    "@type": "Service",
                    "@id": "https://bitaradev.web.id/#service",
                    "name": "Website Development dan Software Solutions",
                    "serviceType": [
                      "Website Development",
                      "Web Application Development",
                      "Software Development"
                    ],
                    "provider": {
                      "@id": "https://bitaradev.web.id/#organization"
                    },
                    "areaServed": {
                      "@type": "Country",
                      "name": "Indonesia"
                    },
                    "availableChannel": {
                      "@type": "ServiceChannel",
                      "serviceUrl": "https://bitaradev.web.id/"
                    }
                  }
                ]
              }
            ),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
