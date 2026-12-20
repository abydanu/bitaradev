import { Geist, Geist_Mono } from "next/font/google";
import Providers from "@/app/components/providers/Providers";
import { bootScript } from "@/app/i18n/boot-script";
import JsonLd from "@/app/components/seo/JsonLd";
import { siteGraph } from "@/app/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Kerangka <html> website (font, GTM, skrip tema/bahasa, provider). Dipakai oleh
 * app/(frontend)/layout.tsx dan app/global-not-found.tsx supaya keduanya identik.
 */
export default function RootShell({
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