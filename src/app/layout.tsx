import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { siteConfig } from "@/config/site"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FloatingButtons } from "@/components/layout/FloatingButtons"
import { AnimationProvider } from "@/components/layout/AnimationProvider"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  metadataBase: new URL(siteConfig.siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "PEARL 32 Dental Clinic & Orthodontic Centre",
  "image": "",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Plot No. 240, 132 Marg, Beside Navin Niwas, Nageswar Tangi, Aerodrome Area",
    "addressLocality": "Bhubaneswar",
    "addressRegion": "Odisha",
    "postalCode": "751020",
    "addressCountry": "IN"
  },
  "telephone": "+917008361479",
  "openingHours": "Mo-Sa 09:00-20:00",
  "url": "http://localhost:3000",
  "priceRange": "₹₹",
  "medicalSpecialty": "Dentistry"
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <AnimationProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingButtons />
        </AnimationProvider>
      </body>
    </html>
  )
}
