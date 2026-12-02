import Script from "next/script";
import type { Metadata } from "next";
import { Header } from "@/components/wolf/header";
import { Footer } from "@/components/wolf/footer";
import { site } from "@/lib/data";
import "./globals.css";


export const metadata: Metadata = {
  title: { default: site.meta.title, template: `%s | ${site.name}` },
  description: site.meta.description,
  icons: { icon: "/images/favicon.webp" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className="antialiased">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200..800&display=swap" />
      </head>
      <body className="relative min-h-full">
        <script src="/demo-form.js" async />
        <Header />
        <main>{children}</main>
        <Footer />
        <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
