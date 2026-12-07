
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ExternalLink } from "lucide-react";

import AnimatedBackground from "@/components/animated-background";
import SiteHeader from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";

import "./globals.css";
import "./github-repos.css";
import "./profile-photo.css";
import "./header.css";
import "./interactions.css";
import "./page-motion.css";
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
  title: {
    default: "Portfolio cá nhân",
    template: "%s | Portfolio",
  },
  description:
    "Website cá nhân giới thiệu bản thân, kỹ năng chuyên môn, quá trình học tập và các dự án thực tế.",
  keywords: [
    "Portfolio",
    "Next.js",
    "TypeScript",
    "PLC",
    "IoT",
    "Artificial Intelligence",
    "Deep Learning",
  ],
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
