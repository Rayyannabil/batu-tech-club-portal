import { Figtree } from "next/font/google";
import Providers from "@/components/providers/Providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { PREFERENCES_SCRIPT } from "@/lib/preferences";
import { asset } from "@/lib/utils";

import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/layout.css";
import "@/styles/components.css";
import "@/styles/pages.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-latin", display: "swap" });

export const metadata = {
  title: {
    default: "BATU Tech Club",
    template: "%s · BATU Tech Club",
  },
  description:
    "The student technology club of the IT Department at Borg El Arab Technological University — events, workshops, news and members.",
  icons: { icon: asset("/logo.svg") },
};

export const viewport = {
  themeColor: "#118779",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={figtree.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Applies the saved theme before the page is painted. */}
        <script dangerouslySetInnerHTML={{ __html: PREFERENCES_SCRIPT }} />
      </head>
      <body>
        <Providers>
          <Header />
          <main id="main" className="site-main">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
