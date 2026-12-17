import type { Metadata } from "next";
import { site } from "@/config/site";
import "@/styles/site.css";
import "@/styles/v2.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteDialog } from "@/components/QuoteDialog";
export const metadata: Metadata = {
  icons: { icon: "/art/nexuel.png" },
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: site.title,
    description: site.description,
    url: site.url,
    images: [
      {
        url: "/art/share.jpg",
        width: 1200,
        height: 630,
        alt: "Nexuel's champagne wire sculpture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/art/share.jpg"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <QuoteDialog />
      </body>
    </html>
  );
}
