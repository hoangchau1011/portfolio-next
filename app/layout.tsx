
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ExternalLink } from "lucide-react";

import AnimatedBackground from "@/components/animated-background";
import SiteHeader from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { site, canIndex } from "@/lib/site";
import "./globals.css";
import "./github-repos.css";
import "./profile-photo.css";
import "./header.css";
import "./interactions.css";
import "./page-motion.css";
import "./project-detail.css";
import "./project-filter.css";
import "./project-quick-view.css";
import "./final-upgrade.css";
import "./contact-mail.css";
import PageEffects from "@/components/motion/page-effects";
import ScrollTools from "@/components/motion/scroll-tools";
const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL(site.url),

  title: {
    default: `${site.author} | Portfolio`,
    template: "%s | Portfolio",
  },

  description: site.description,

  applicationName: site.name,

  authors: [
    {
      name: site.author,
    },
  ],

  keywords: [
    "Portfolio",
    "Next.js",
    "React",
    "TypeScript",
    "PLC",
    "IoT",
    "ESP32",
    "Python",
    "U-Net",
    "Automation",
    "Digital Electronics",
  ],

  robots: {
    index: canIndex,
    follow: canIndex,
  },

  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: site.name,
    title: `${site.author} | Portfolio`,
    description: site.description,
    url: site.url,
  },

  twitter: {
    card: "summary",
    title: `${site.author} | Portfolio`,
    description: site.description,
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          portfolio-shell
          font-sans
          antialiased
        `}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <AnimatedBackground />

          <ScrollTools />

          <div className="flex min-h-screen flex-col">
            <SiteHeader />

            <PageEffects>
              {children}
            </PageEffects>

            <footer
              className="
                border-t
                border-[var(--portfolio-border)]
              "
            >
              <div
                className="
                  portfolio-container
                  flex flex-col gap-6 py-8
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <div>
                  <p className="portfolio-title text-sm font-semibold">
                    Portfolio cá nhân
                  </p>

                  <p className="portfolio-description mt-2 text-sm">
                    Xây dựng bằng Next.js và TypeScript.
                  </p>
                </div>

                <a
                  href="https://github.com/hoangchau1011"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex w-fit items-center gap-2
                    text-sm font-medium
                    text-[color:var(--portfolio-muted)]
                    transition-colors
                    hover:text-[color:var(--portfolio-accent)]
                  "
                >
                  <ExternalLink size={18} />
                  GitHub
                </a>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
