import type { Metadata } from "next";
import { Figtree, Newsreader } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SoundProvider } from "@/components/sound-provider";
import { SiteHeader } from "@/components/site-header";
import { ScrollProgress } from "@/components/scroll-progress";
import { SmoothScroll } from "@/components/smooth-scroll";
import { PointerClickEffect } from "@/components/pointer-click-effect";
import { projects } from "@/data/projects";
import { certificates } from "@/data/certificates";
import { experiments } from "@/data/experiments";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  weight: "400",
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Christian Jude Eraldo | Computer Engineer & Full-Stack Developer",
    template: "%s | Christian Jude Eraldo",
  },
  description:
    "Christian Jude Eraldo is a Computer Engineer and full-stack developer specializing in AI/ML, computer vision, and modern web systems with Next.js.",
  metadataBase: new URL("https://www.judeeraldo.tech"),
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Christian Jude Eraldo", url: "https://www.judeeraldo.tech" }],
  keywords: [
    "Christian Jude Eraldo",
    "Christian Jude",
    "Jude Eraldo",
    "Computer Engineering portfolio",
    "Full-stack developer Philippines",
    "Next.js developer",
    "Machine learning engineer",
    "Computer vision CNN",
    "TypeScript developer",
    "React developer Philippines",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: "Christian Jude Eraldo | Computer Engineer & Full-Stack Developer",
    description:
      "Portfolio of Christian Jude Eraldo — AI/ML systems, computer vision, and high-performance web platforms built with Next.js and React.",
    url: "https://www.judeeraldo.tech",
    siteName: "Christian Jude Eraldo Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Christian Jude Eraldo – Computer Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Christian Jude Eraldo | Computer Engineer & Full-Stack Developer",
    description:
      "AI/ML systems, computer vision, and high-performance web platforms built with Next.js and React.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.judeeraldo.tech/#website",
      url: "https://www.judeeraldo.tech",
      name: "Christian Jude Eraldo",
      alternateName: "Jude Eraldo",
      publisher: {
        "@id": "https://www.judeeraldo.tech/#person",
      },
    },
    {
      "@type": "Person",
      "@id": "https://www.judeeraldo.tech/#person",
      name: "Christian Jude Eraldo",
      alternateName: "Jude Eraldo",
      url: "https://www.judeeraldo.tech",
      jobTitle: "Computer Engineer & Full-Stack Developer",
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "Lyceum of the Philippines University - Cavite",
      },
      knowsAbout: [
        "Computer Engineering",
        "Full-Stack Development",
        "Next.js",
        "Machine Learning",
        "Computer Vision",
        "Convolutional Neural Networks (CNN)",
        "TypeScript",
        "React",
      ],
      sameAs: [
        "https://github.com/ChristianJudeEraldo",
        "https://www.linkedin.com/in/christian-jude-eraldo-012718251/",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${figtree.variable} ${newsreader.variable} antialiased bg-(--background) text-(--ink)`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <SoundProvider>
            <SmoothScroll />
            <ScrollProgress />
            <PointerClickEffect />
            <div className="flex min-h-screen flex-col lg:flex-row relative">
              <SiteHeader
                counts={{
                  skills: 14,
                  projects: projects.length,
                  certificates: certificates.length,
                  experiments: experiments.length,
                }}
              />
              <main className="flex-1 w-full min-w-0">
                <div className="mx-auto w-full max-w-3xl px-4 pt-6 pb-28 md:px-8 md:pt-10 lg:py-10">
                  {children}
                </div>
              </main>
            </div>
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

