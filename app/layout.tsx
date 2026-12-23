import type React from "react"
import type { Metadata } from "next"
import { Atkinson_Hyperlegible, Outfit, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { BookingProvider } from "@/components/booking-provider"
import Navbar from "@/components/navbar"
import { Footer } from "@/components/site/footer"
import { DESCRIPTION, SITE, TITLE } from "@/lib/site"

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
})

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: "%s | Monterde Systems" },
  description: DESCRIPTION,
  authors: [{ name: "Rommel Vincent Monterde", url: SITE }],
  creator: "Rommel Vincent Monterde",
  openGraph: { type: "website", siteName: "Monterde Systems", locale: "en_US", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", creator: "@vinxx_mntrd" },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${atkinson.variable} ${outfit.variable} ${geistMono.variable} font-sans antialiased bg-surface text-ink`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <a href="#main" className="sr-only z-[60] bg-ink px-4 py-3 text-surface focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <BookingProvider />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
